import {execSync} from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

import type {AppiumLogger, StringRecord, HTTPMethod, HTTPBody} from '@appium/types';
import {WebDriverProxy, errors} from 'appium/driver.js';
import {fs, util, system, net} from 'appium/support.js';
import {ConditionUnmetError, waitForCondition} from 'asyncbox';
import {SubProcess} from 'teen_process';

import {VERBOSITY} from './constants.js';

const GD_BINARY = `geckodriver${system.isWindows() ? '.exe' : ''}`;
const STARTUP_TIMEOUT_MS = 10000; // 10 seconds
const STARTUP_STATUS_TIMEOUT_MS = 1000;
const GECKO_PORT_RANGE: [number, number] = [5200, 5300];
const GECKO_SERVER_GUARD = util.getLockFileGuard(path.resolve(os.tmpdir(), 'gecko_server_guard.lock'), {
  // Cover several sequential startups (each bounded by STARTUP_TIMEOUT_MS). Note that
  // util.getLockFileGuard limits how long each waiter waits in total rather than how long
  // the current holder has held the lock, so tryRecovery can still break an active lock
  // if enough processes queue up past this timeout.
  timeout: Math.ceil(STARTUP_TIMEOUT_MS / 1000) * 3 + 5,
  tryRecovery: true,
});
let dynamicPortQueue: Promise<void> = Promise.resolve();

async function withDynamicPortLock<T>(behavior: () => Promise<T>): Promise<T> {
  let release: () => void = () => {};
  const previous = dynamicPortQueue;
  dynamicPortQueue = new Promise<void>((resolve) => {
    release = resolve;
  });
  await previous;
  try {
    return (await GECKO_SERVER_GUARD(behavior)) as T;
  } finally {
    release();
  }
}
const DEFAULT_MARIONETTE_PORT = 2828;
export const GECKO_SERVER_HOSTNAME = '127.0.0.1';

export interface SessionOptions {
  reqBasePath?: string;
}

class GeckoDriverProcess {
  private readonly noReset?: boolean;
  private readonly verbosity?: string;
  private readonly androidStorage?: string;
  private readonly marionettePort?: number;
  private readonly webSocketUrl?: boolean;
  private readonly geckodriverExecutable?: string;
  private readonly hasExplicitPort: boolean;
  private _port?: number;
  private readonly log: AppiumLogger;
  private _proc: SubProcess | null = null;

  constructor(log: AppiumLogger, opts: StringRecord = {}) {
    this.noReset = opts.noReset;
    this.verbosity = opts.verbosity;
    this.androidStorage = opts.androidStorage;
    this.marionettePort = opts.marionettePort;
    this.webSocketUrl = opts.webSocketUrl;
    this.geckodriverExecutable = opts.geckodriverExecutable;
    this.hasExplicitPort = Boolean(opts.systemPort);
    this._port = opts.systemPort;
    this.log = log;
  }

  get isRunning(): boolean {
    return !!this._proc?.isRunning;
  }

  get port(): number | undefined {
    return this._port;
  }

  get proc(): SubProcess | null {
    return this._proc;
  }

  /** Clears any dynamically chosen port so the next startup picks a fresh one. */
  resetDynamicPort(): void {
    if (!this.hasExplicitPort) {
      this._port = undefined;
    }
  }

  /** Resolves the binary and port, builds CLI flags, and starts the geckodriver subprocess. */
  async init(): Promise<void> {
    if (this.isRunning) {
      return;
    }

    await this.resolvePort();
    const driverBin = await this.resolveGeckodriverBinary();
    const args = await this.buildArgs();
    this._proc = new SubProcess(driverBin, args);
    this._proc.on('output', (stdout, stderr) => {
      const line = (stdout || stderr).trim();
      if (line) {
        this.log.debug(`[${GD_BINARY}] ${line}`);
      }
    });
    this._proc.on('exit', (code, signal) => {
      this.log.info(`${GD_BINARY} has exited with code ${code}, signal ${signal}`);
    });
    this.log.info(`Starting '${driverBin}' with args ${JSON.stringify(args)}`);
    await this._proc.start(0);
    const pid = this._proc.pid;
    if (pid) {
      RUNNING_PROCESS_IDS.push(pid);
      this._proc.once('exit', () => removeRunningProcessId(pid));
    }
  }

  private async resolvePort(): Promise<void> {
    if (this._port) {
      return;
    }
    const [startPort, endPort] = GECKO_PORT_RANGE;
    try {
      this._port = await net.getFreePort({
        port: [startPort, endPort],
        host: GECKO_SERVER_HOSTNAME,
      });
    } catch {
      throw new Error(
        `Cannot find any free port in range ${startPort}..${endPort}. ` +
          `Double check the processes that are locking ports within this range and terminate ` +
          `these which are not needed anymore or set any free port number to the 'systemPort' capability`,
      );
    }
  }

  private async buildArgs(): Promise<string[]> {
    const args: string[] = [];
    /* #region Options */
    switch (this.verbosity?.toLowerCase()) {
      case VERBOSITY.DEBUG:
        args.push('-v');
        break;
      case VERBOSITY.TRACE:
        args.push('-vv');
        break;
    }
    if (this.noReset) {
      args.push('--connect-existing');
      // https://firefox-source-docs.mozilla.org/testing/geckodriver/Flags.html#code-connect-existing-code
      if (this.marionettePort == null) {
        this.log.info(`'marionettePort' capability value is not provided while 'noReset' is enabled`);
        this.log.info(`Assigning 'marionettePort' to the default value (${DEFAULT_MARIONETTE_PORT})`);
      }
      args.push('--marionette-port', `${this.marionettePort ?? DEFAULT_MARIONETTE_PORT}`);
    } else if (this.marionettePort != null) {
      args.push('--marionette-port', `${this.marionettePort}`);
    }
    if (this.webSocketUrl && !this.noReset) {
      // geckodriver serves WebDriver BiDi on the port 9222 unless it is told otherwise. Parallel
      // sessions would then all return the BiDi URL of the browser that got this port first.
      // An existing browser instance keeps the port it has been started with.
      const webSocketPort = await net.getFreePort({host: GECKO_SERVER_HOSTNAME});
      args.push('--websocket-port', `${webSocketPort}`);
    }
    /* #endregion */

    args.push('-p', `${this._port}`);
    if (this.androidStorage) {
      args.push('--android-storage', this.androidStorage);
    }
    return args;
  }

  async stop(): Promise<void> {
    if (this.isRunning) {
      await this._proc?.stop('SIGTERM');
    }
  }

  async kill(): Promise<void> {
    if (this.isRunning) {
      try {
        await this._proc?.stop('SIGKILL');
      } catch {}
    }
  }

  private async resolveGeckodriverBinary(): Promise<string> {
    if (this.geckodriverExecutable) {
      if (!(await fs.exists(this.geckodriverExecutable))) {
        throw new Error(
          `The custom geckodriver binary at '${this.geckodriverExecutable}' cannot be found. ` +
            `Make sure the path is correct and accessible to the Appium server process`,
        );
      }
      return this.geckodriverExecutable;
    }

    try {
      return await fs.which(GD_BINARY);
    } catch {
      throw new Error(`${GD_BINARY} binary cannot be found in PATH. Please make sure it is present on your system`);
    }
  }
}

export class GeckoProxy extends WebDriverProxy {
  didProcessExit?: boolean;

  override async proxyCommand(url: string, method: HTTPMethod, body: HTTPBody = null) {
    if (this.didProcessExit) {
      throw new errors.InvalidContextError(
        `'${method} ${url}' cannot be proxied to Gecko Driver server because ` +
          'its process is not running (probably crashed). Check the Appium log for more details',
      );
    }
    return await super.proxyCommand(url, method, body);
  }
}

const RUNNING_PROCESS_IDS: (number | undefined)[] = [];
const removeRunningProcessId = (pid: number): void => {
  let idx = RUNNING_PROCESS_IDS.indexOf(pid);
  while (idx >= 0) {
    RUNNING_PROCESS_IDS.splice(idx, 1);
    idx = RUNNING_PROCESS_IDS.indexOf(pid);
  }
};

process.once('exit', () => {
  if (RUNNING_PROCESS_IDS.length === 0) {
    return;
  }

  const command = system.isWindows()
    ? 'taskkill.exe ' +
      RUNNING_PROCESS_IDS.filter((pid): pid is number => pid !== undefined)
        .map((pid) => `/PID ${pid}`)
        .join(' ')
    : `kill ${RUNNING_PROCESS_IDS.filter((pid): pid is number => pid !== undefined).join(' ')}`;
  try {
    execSync(command);
  } catch {}
});

export class GeckoDriverServer {
  private _proxy: GeckoProxy | null = null;
  private readonly _process: GeckoDriverProcess;
  private readonly log: AppiumLogger;

  constructor(log: AppiumLogger, caps: StringRecord) {
    this._process = new GeckoDriverProcess(log, caps);
    this.log = log;
    this._proxy = null;
  }

  get proxy(): GeckoProxy {
    if (!this._proxy) {
      throw new Error('Gecko proxy is not initialized');
    }
    return this._proxy;
  }

  get isRunning(): boolean {
    return !!this._process?.isRunning;
  }

  /**
   * Starts geckodriver, waits for `/status`, and creates a WebDriver session.
   * If `POST /session` fails, the started process is stopped and cleaned up.
   */
  async start(geckoCaps: StringRecord, opts: SessionOptions = {}): Promise<StringRecord> {
    const startProcess = () => this.startProcessAndWaitForStatus(opts);
    // Serialize dynamic startups in-process first (so N parallel calls do not race the lockfile
    // timeout) and hold the lockfile until geckodriver answers /status so another process cannot
    // pick the same port before the previous process binds it.
    const proxy = this._process.port ? await startProcess() : await withDynamicPortLock(startProcess);

    try {
      return (await proxy.command('/session', 'POST', {
        capabilities: {
          firstMatch: [{}],
          alwaysMatch: geckoCaps,
        },
      })) as StringRecord;
    } catch (e) {
      await this.stop();
      throw e;
    }
  }

  /**
   * Deletes the active session (if any), stops the geckodriver process,
   * clears the cached proxy, and resets any dynamically selected port.
   */
  async stop(): Promise<void> {
    if (!this.isRunning) {
      this.log.info(`Gecko Driver session cannot be stopped, because the server is not running`);
      this._proxy = null;
      this._process.resetDynamicPort();
      return;
    }

    if (this._proxy?.sessionId) {
      try {
        await this._proxy.command(`/session/${this._proxy.sessionId}`, 'DELETE');
      } catch (e: any) {
        this.log.info(`Gecko Driver session cannot be deleted. Original error: ${e.message}`);
      }
    }

    try {
      await this._process.stop();
    } catch (e: any) {
      this.log.warn(`Gecko Driver process cannot be stopped (${e.message}). Killing it forcefully`);
      await this._process.kill();
    } finally {
      this._proxy = null;
      this._process.resetDynamicPort();
    }
  }

  private async startProcessAndWaitForStatus(opts: SessionOptions): Promise<GeckoProxy> {
    try {
      await this._process.init();
      const proc = this._process.proc;
      if (!this._process.isRunning || !proc) {
        throw new Error(`${GD_BINARY} exited before becoming ready`);
      }

      const proxy = this.createProxy(opts, proc);
      this._proxy = proxy;
      await this.waitUntilReady(proxy);
      return proxy;
    } catch (e: any) {
      await this.cleanupFailedStart();
      if (e instanceof ConditionUnmetError) {
        throw new Error(
          `Gecko Driver server is not listening within ${STARTUP_TIMEOUT_MS}ms timeout. ` +
            `Make sure it could be started manually from a terminal`,
          {cause: e},
        );
      }
      throw e;
    }
  }

  private createProxy(opts: SessionOptions, proc: SubProcess): GeckoProxy {
    const proxyOpts: any = {
      server: GECKO_SERVER_HOSTNAME,
      port: this._process.port,
      log: this.log,
      base: '',
      keepAlive: true,
    };
    if (opts.reqBasePath) {
      proxyOpts.reqBasePath = opts.reqBasePath;
    }
    const proxy = new GeckoProxy(proxyOpts);
    proxy.didProcessExit = false;
    proc.once('exit', () => {
      proxy.didProcessExit = true;
    });
    return proxy;
  }

  private async waitUntilReady(proxy: GeckoProxy): Promise<void> {
    const defaultTimeout = proxy.timeout;
    const deadline = Date.now() + STARTUP_TIMEOUT_MS;
    await waitForCondition(
      async () => {
        const remainingMs = deadline - Date.now();
        if (remainingMs <= 0) {
          return false;
        }
        proxy.timeout = Math.min(STARTUP_STATUS_TIMEOUT_MS, remainingMs);
        try {
          await proxy.command('/status', 'GET');
          return true;
        } catch (err: any) {
          if (proxy.didProcessExit) {
            throw new Error(err.message, {cause: err});
          }
          return false;
        }
      },
      {
        waitMs: STARTUP_TIMEOUT_MS,
        intervalMs: 100,
      },
    );
    proxy.timeout = defaultTimeout;
  }

  private async cleanupFailedStart(): Promise<void> {
    const pid = this._process.proc?.pid;
    if (this._process.isRunning) {
      // avoid "frozen" processes
      await this._process.kill();
    }
    if (pid && !this._process.isRunning) {
      removeRunningProcessId(pid);
    }
    this._proxy = null;
    this._process.resetDynamicPort();
  }
}
