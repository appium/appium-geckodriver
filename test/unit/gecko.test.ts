import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {after, afterEach, before, beforeEach, describe, it} from 'node:test';

import type {AppiumLogger, StringRecord} from '@appium/types';

import {GeckoDriverServer} from '../../lib/gecko.js';
import {formatCapsForServer} from '../../lib/utils.js';

// Stands in for the geckodriver binary. Like the real one, it reports the port 9222 in the
// BiDi URL of a session unless --websocket-port is given. It also returns its own arguments.
const FAKE_GECKODRIVER = `#!${process.execPath}
const http = require('node:http');
const {randomUUID} = require('node:crypto');

const args = process.argv.slice(2);
const valueOf = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
const webSocketPort = valueOf('--websocket-port') ?? '9222';

http
  .createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      let value = null;
      if (req.method === 'GET' && req.url === '/status') {
        value = {ready: true, message: ''};
      } else if (req.method === 'POST' && req.url === '/session') {
        const requestedCaps = JSON.parse(Buffer.concat(chunks).toString()).capabilities.alwaysMatch;
        const sessionId = randomUUID();
        const capabilities = {browserName: 'firefox', 'test:args': args};
        if (requestedCaps.webSocketUrl) {
          capabilities.webSocketUrl = 'ws://127.0.0.1:' + webSocketPort + '/session/' + sessionId;
        }
        value = {sessionId, capabilities};
      }
      res.writeHead(200, {'content-type': 'application/json; charset=utf-8'});
      res.end(JSON.stringify({value}));
    });
  })
  .listen(Number(valueOf('-p')), '127.0.0.1');
process.on('SIGTERM', () => process.exit(0));
`;

const SILENT_LOG = {
  debug() {},
  info() {},
  warn() {},
  error() {},
} as unknown as AppiumLogger;

// The fake geckodriver is a script with a shebang line, which Windows cannot run
describe('GeckoDriverServer', {skip: process.platform === 'win32'}, () => {
  let tmpRoot: string;
  let geckodriverExecutable: string;
  let servers: GeckoDriverServer[];

  before(async () => {
    tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'fake-geckodriver-'));
    geckodriverExecutable = path.join(tmpRoot, 'geckodriver');
    await fs.writeFile(geckodriverExecutable, FAKE_GECKODRIVER, {mode: 0o755});
  });

  after(async () => {
    await fs.rm(tmpRoot, {recursive: true, force: true});
  });

  beforeEach(() => {
    servers = [];
  });

  afterEach(async () => {
    await Promise.all(servers.map((server) => server.stop()));
  });

  async function startSession(caps: StringRecord): Promise<StringRecord> {
    const server = new GeckoDriverServer(SILENT_LOG, {...caps, geckodriverExecutable});
    servers.push(server);
    const {capabilities} = await server.start(formatCapsForServer(caps));
    return capabilities;
  }

  function webSocketPortArg(capabilities: StringRecord): string | undefined {
    const args: string[] = capabilities['test:args'];
    return args.includes('--websocket-port') ? args[args.indexOf('--websocket-port') + 1] : undefined;
  }

  it('should give each of the parallel BiDi sessions its own WebSocket port', async () => {
    const caps = {browserName: 'firefox', webSocketUrl: true};
    const first = await startSession(caps);
    const second = await startSession(caps);

    const firstPort = new URL(first.webSocketUrl).port;
    const secondPort = new URL(second.webSocketUrl).port;
    assert.notEqual(firstPort, secondPort);
    assert.equal(webSocketPortArg(first), firstPort);
    assert.equal(webSocketPortArg(second), secondPort);
  });

  it('should not set the WebSocket port if BiDi is not requested', async () => {
    const capabilities = await startSession({browserName: 'firefox'});

    assert.equal(webSocketPortArg(capabilities), undefined);
  });

  it('should keep the WebSocket port of an existing browser instance', async () => {
    const capabilities = await startSession({browserName: 'firefox', webSocketUrl: true, noReset: true});

    assert.ok(capabilities['test:args'].includes('--connect-existing'));
    assert.equal(webSocketPortArg(capabilities), undefined);
  });
});
