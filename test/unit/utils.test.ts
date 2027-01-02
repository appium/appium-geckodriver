import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {describe, it} from 'node:test';

import {formatCapsForServer, mkdirp} from '../../lib/utils.js';

describe('formatCapsForServer', () => {
  it('should format empty caps', () => {
    const result = formatCapsForServer({});
    assert.deepEqual(result, {});
  });

  it('should assign default caps', () => {
    const result = formatCapsForServer({
      browserName: 'yolo',
      browserVersion: '52',
      platformName: 'Mac',
    });
    assert.deepEqual(result, {
      browserName: 'firefox',
      browserVersion: '52',
      platformName: 'mac',
    });
  });

  it('should only pass caps with supported prefixes', () => {
    const result = formatCapsForServer({
      browserVersion: '52',
      bar: '67',
      'moz:foo': '1234',
      'webkit:yolo': '567',
      'appium:bar': '789',
    });
    assert.deepEqual(result, {
      browserVersion: '52',
      'moz:foo': '1234',
    });
  });

  it('should preserve standard W3C caps and moz:firefoxOptions', () => {
    const firefoxOptions = {args: ['-headless']};
    const result = formatCapsForServer({
      acceptInsecureCerts: true,
      webSocketUrl: true,
      platformName: 'LiNuX',
      'moz:firefoxOptions': firefoxOptions,
      unknownVendor: 'ignored',
    });
    assert.deepEqual(result, {
      acceptInsecureCerts: true,
      webSocketUrl: true,
      platformName: 'linux',
      'moz:firefoxOptions': firefoxOptions,
    });
  });
});

describe('mkdirp', () => {
  it('should create nested directories recursively', async () => {
    const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'appium-gecko-utils-'));
    try {
      const nested = path.join(tmpRoot, 'a', 'b', 'c');
      await mkdirp(nested);
      const stat = await fs.stat(nested);
      assert.equal(stat.isDirectory(), true);
    } finally {
      await fs.rm(tmpRoot, {recursive: true, force: true});
    }
  });
});
