import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {describe, it} from 'node:test';

import type {AppiumLogger} from '@appium/types';
import {system} from 'appium/support.js';

import {androidHomeCheck, androidSdkCheck} from '../../lib/doctor/optional-checks.js';
import {geckodriverCheck} from '../../lib/doctor/required-checks.js';
import {resolveExecutablePath} from '../../lib/doctor/utils.js';

const GD_BINARY = `geckodriver${system.isWindows() ? '.exe' : ''}`;

function createSilentLogger(): AppiumLogger {
  return {
    debug() {},
    info() {},
    warn() {},
    error() {},
  } as unknown as AppiumLogger;
}

async function withTempDir(fn: (dir: string) => Promise<void>): Promise<void> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'appium-gecko-doctor-'));
  try {
    await fn(dir);
  } finally {
    await fs.rm(dir, {recursive: true, force: true});
  }
}

async function withEnv(overrides: Record<string, string | undefined>, fn: () => Promise<void>): Promise<void> {
  const saved: Record<string, string | undefined> = {};
  for (const key of Object.keys(overrides)) {
    saved[key] = process.env[key];
    const value = overrides[key];
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }
  try {
    await fn();
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  }
}

async function createFakeBinary(dir: string, name: string): Promise<string> {
  const filePath = path.join(dir, name);
  await fs.writeFile(filePath, '#!/bin/sh\n', {mode: 0o755});
  return filePath;
}

describe('resolveExecutablePath', () => {
  it('should return executable path when found on PATH', async () => {
    await withTempDir(async (dir) => {
      const binName = system.isWindows() ? 'fake-gecko-check.exe' : 'fake-gecko-check';
      const expected = await createFakeBinary(dir, binName);
      await withEnv({PATH: dir}, async () => {
        const resolved = await resolveExecutablePath(binName);
        assert.equal(resolved?.toLowerCase(), expected.toLowerCase());
      });
    });
  });

  it('should return null when executable is not found on PATH', async () => {
    await withTempDir(async (dir) => {
      await withEnv({PATH: dir}, async () => {
        const resolved = await resolveExecutablePath('nonexistent-gecko-binary-xyz');
        assert.equal(resolved, null);
      });
    });
  });
});

describe('geckodriverCheck', () => {
  it('should report required non-autofix metadata and download link', async () => {
    assert.equal(geckodriverCheck.hasAutofix(), false);
    assert.equal(geckodriverCheck.isOptional(), false);
    const fixMessage = await geckodriverCheck.fix();
    assert.match(fixMessage, /github\.com\/mozilla\/geckodriver\/releases/);
  });

  it('should return ok when geckodriver is found on PATH', async () => {
    await withTempDir(async (dir) => {
      await createFakeBinary(dir, GD_BINARY);
      await withEnv({PATH: dir}, async () => {
        const result = await geckodriverCheck.diagnose();
        assert.equal(result.ok, true);
        assert.equal(result.optional, false);
      });
    });
  });

  it('should return nok when geckodriver is missing from PATH', async () => {
    await withTempDir(async (dir) => {
      await withEnv({PATH: dir}, async () => {
        const result = await geckodriverCheck.diagnose();
        assert.equal(result.ok, false);
        assert.equal(result.optional, false);
      });
    });
  });
});

describe('androidHomeCheck', () => {
  it('should report optional non-autofix metadata and guidance', async () => {
    assert.equal(androidHomeCheck.hasAutofix(), false);
    assert.equal(androidHomeCheck.isOptional(), true);
    const fixMessage = await androidHomeCheck.fix();
    assert.match(fixMessage, /ANDROID_HOME/);
  });

  it('should return optional nok when ANDROID_HOME is not set', async () => {
    await withEnv({ANDROID_HOME: undefined}, async () => {
      const result = await androidHomeCheck.diagnose();
      assert.equal(result.ok, false);
      assert.equal(result.optional, true);
    });
  });

  it('should return optional nok when ANDROID_HOME does not exist', async () => {
    await withTempDir(async (dir) => {
      const missing = path.join(dir, 'missing-sdk');
      await withEnv({ANDROID_HOME: missing}, async () => {
        const result = await androidHomeCheck.diagnose();
        assert.equal(result.ok, false);
        assert.equal(result.optional, true);
        assert.match(result.message, /does not exist/);
      });
    });
  });

  it('should return optional nok when ANDROID_HOME points to a file instead of a directory', async () => {
    await withTempDir(async (dir) => {
      const filePath = path.join(dir, 'not-a-dir');
      await fs.writeFile(filePath, 'content');
      await withEnv({ANDROID_HOME: filePath}, async () => {
        const result = await androidHomeCheck.diagnose();
        assert.equal(result.ok, false);
        assert.equal(result.optional, true);
        assert.match(result.message, /expected to be a valid folder/);
      });
    });
  });

  it('should return optional ok when ANDROID_HOME points to an existing directory', async () => {
    await withTempDir(async (dir) => {
      await withEnv({ANDROID_HOME: dir}, async () => {
        const result = await androidHomeCheck.diagnose();
        assert.equal(result.ok, true);
        assert.equal(result.optional, true);
      });
    });
  });
});

describe('androidSdkCheck', () => {
  it('should report optional non-autofix metadata and guidance', async () => {
    assert.equal(androidSdkCheck.hasAutofix(), false);
    assert.equal(androidSdkCheck.isOptional(), true);
    const fixMessage = await androidSdkCheck.fix();
    assert.match(fixMessage, /ANDROID_HOME/);
  });

  it('should return optional nok when neither ANDROID_HOME nor ANDROID_SDK_ROOT is set', async () => {
    await withEnv({ANDROID_HOME: undefined, ANDROID_SDK_ROOT: undefined}, async () => {
      const result = await androidSdkCheck.diagnose();
      assert.equal(result.ok, false);
      assert.equal(result.optional, true);
    });
  });

  it('should return optional nok when ANDROID_HOME is set but adb and emulator are missing', async () => {
    androidSdkCheck.log = createSilentLogger();
    await withTempDir(async (dir) => {
      await withEnv({ANDROID_HOME: dir, ANDROID_SDK_ROOT: undefined}, async () => {
        const result = await androidSdkCheck.diagnose();
        assert.equal(result.ok, false);
        assert.equal(result.optional, true);
        assert.match(result.message, /adb, emulator could NOT be found/);
      });
    });
  });
});
