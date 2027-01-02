import assert from 'node:assert/strict';
import {afterEach, describe, it, mock} from 'node:test';

import {errors} from 'appium/driver.js';

import {INSECURE_FEAT_CUSTOM_GECKODRIVER_EXECUTABLE} from '../../lib/constants.js';
import {GeckoDriver} from '../../lib/driver.js';
import {GeckoDriverServer} from '../../lib/gecko.js';

function matchesAvoidList(driver: GeckoDriver, method: string, route: string): boolean {
  return driver.getProxyAvoidList().some(([m, pattern]) => m === method && pattern.test(route));
}

describe('GeckoDriver', () => {
  afterEach(() => {
    mock.restoreAll();
  });

  it('should exist', () => {
    assert.ok(GeckoDriver);
  });

  it('should expose default proxy state before session creation', () => {
    const driver = new GeckoDriver();

    assert.equal(driver.canProxy(), true);
    assert.equal(driver.proxyActive(), false);
    assert.equal(driver.bidiProxyUrl, null);
    assert.throws(() => driver.gecko, /not initialized/i);
  });

  it('should avoid proxying appium and element lookup routes', () => {
    const driver = new GeckoDriver();

    assert.equal(matchesAvoidList(driver, 'GET', '/session/abc/appium/settings'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/appium/settings'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/element'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/elements'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/element/el1/element'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/element/el1/elements'), true);
    assert.equal(matchesAvoidList(driver, 'GET', '/session/abc/title'), false);
  });

  it('should validate geckodriverExecutable against insecure feature flag', () => {
    const restrictedDriver = new GeckoDriver();
    assert.equal(restrictedDriver.validateDesiredCaps({platformName: 'Linux', browserName: 'firefox'}), true);
    assert.throws(
      () =>
        restrictedDriver.validateDesiredCaps({
          platformName: 'Linux',
          browserName: 'firefox',
          geckodriverExecutable: '/usr/bin/gd',
        }),
      errors.SessionNotCreatedError,
    );

    const allowedDriver = new GeckoDriver({automationName: 'Gecko'} as any);
    allowedDriver.allowInsecure = [`gecko:${INSECURE_FEAT_CUSTOM_GECKODRIVER_EXECUTABLE}`];
    assert.equal(
      allowedDriver.validateDesiredCaps({
        platformName: 'Linux',
        browserName: 'firefox',
        geckodriverExecutable: '/usr/bin/gd',
      }),
      true,
    );
  });

  it('should preserve port when normalizing BiDi webSocketUrl hostname to 127.0.0.1', () => {
    const driver = new GeckoDriver();
    const extract = (driver as any)._extractWebSocketUrl.bind(driver);

    assert.equal(
      extract({capabilities: {webSocketUrl: 'ws://localhost:9222/session/abc'}}),
      'ws://127.0.0.1:9222/session/abc',
    );
    assert.equal(
      extract({capabilities: {webSocketUrl: 'ws://LOCALHOST:9222/session/abc'}}),
      'ws://127.0.0.1:9222/session/abc',
    );
    assert.equal(
      extract({capabilities: {webSocketUrl: 'ws://ws:9222/session/abc'}}),
      'ws://127.0.0.1:9222/session/abc',
    );
    assert.equal(
      extract({capabilities: {webSocketUrl: 'ws://user:pw@user:9222/session/abc'}}),
      'ws://user:pw@127.0.0.1:9222/session/abc',
    );
    assert.equal(
      extract({capabilities: {webSocketUrl: 'ws://[::1]:9222/session/abc'}}),
      'ws://127.0.0.1:9222/session/abc',
    );
    assert.equal(
      extract({capabilities: {webSocketUrl: 'ws://127.0.0.1:9222/session/abc'}}),
      'ws://127.0.0.1:9222/session/abc',
    );
    assert.equal(extract({capabilities: {}}), null);
    assert.equal(extract({capabilities: {webSocketUrl: ''}}), null);
    assert.equal(extract({capabilities: {webSocketUrl: 'not-a-valid-url'}}), null);
  });

  it('should activate proxy on createSession and reset state on deleteSession', async () => {
    const driver = new GeckoDriver();
    const fakeProxyReqRes = () => {};
    const startMock = mock.method(GeckoDriverServer.prototype, 'start', async function (this: GeckoDriverServer) {
      (this as any)._proxy = {proxyReqRes: fakeProxyReqRes};
      return {capabilities: {webSocketUrl: 'ws://localhost:9333/session/xyz'}};
    });
    const stopMock = mock.method(GeckoDriverServer.prototype, 'stop', async () => {});

    const [sessionId, caps] = await driver.createSession({
      alwaysMatch: {platformName: 'Linux', browserName: 'firefox'},
      firstMatch: [{}],
    });

    assert.ok(sessionId);
    assert.equal(caps.browserName, 'firefox');
    assert.equal(startMock.mock.callCount(), 1);
    assert.deepEqual(startMock.mock.calls[0].arguments, [
      {platformName: 'linux', browserName: 'firefox'},
      {reqBasePath: driver.basePath},
    ]);
    assert.equal(driver.proxyActive(), true);
    assert.equal(driver.bidiProxyUrl, 'ws://127.0.0.1:9333/session/xyz');
    assert.equal(typeof driver.proxyReqRes, 'function');

    await driver.deleteSession();

    assert.equal(stopMock.mock.callCount(), 1);
    assert.equal(driver.sessionId, null);
    assert.equal(driver.proxyActive(), false);
    assert.equal(driver.bidiProxyUrl, null);
    assert.throws(() => driver.gecko, /not initialized/i);
  });

  it('should clean up and rethrow when GeckoDriverServer.start fails', async () => {
    const driver = new GeckoDriver();
    const startError = new Error('failed to launch geckodriver');
    mock.method(GeckoDriverServer.prototype, 'start', async () => {
      throw startError;
    });
    const stopMock = mock.method(GeckoDriverServer.prototype, 'stop', async () => {});

    await assert.rejects(
      () =>
        driver.createSession({
          alwaysMatch: {platformName: 'Linux', browserName: 'firefox'},
          firstMatch: [{}],
        }),
      startError,
    );

    assert.equal(stopMock.mock.callCount(), 1);
    assert.equal(driver.sessionId, null);
    assert.equal(driver.proxyActive(), false);
    assert.equal(driver.bidiProxyUrl, null);
    assert.throws(() => driver.gecko, /not initialized/i);
  });

  it('should allow deleteSession when no session has been created', async () => {
    const driver = new GeckoDriver();
    await driver.deleteSession();
    assert.equal(driver.proxyActive(), false);
  });
});
