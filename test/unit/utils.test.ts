import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import path from 'node:path';
import {describe, it} from 'node:test';
import zlib from 'node:zlib';

import {fs, system, tempDir} from 'appium/support.js';
import tar from 'tar-stream';

import {extractFileFromTarGz, formatCapsForServer} from '../../lib/utils.js';

async function createTarGz(archivePath: string, entries: Array<{name: string; content: string; mode?: number}>) {
  const pack = tar.pack();
  for (const entry of entries) {
    pack.entry({name: entry.name, mode: entry.mode}, entry.content);
  }
  pack.finalize();
  const chunks: Buffer[] = [];
  for await (const chunk of pack) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as Uint8Array));
  }
  await fs.writeFile(archivePath, zlib.gzipSync(Buffer.concat(chunks)));
}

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
});

describe('extractFileFromTarGz', () => {
  it('should extract a file and preserve executable mode on POSIX', async () => {
    const tmpRoot = await tempDir.openDir();
    try {
      const archivePath = path.join(tmpRoot, 'geckodriver.tar.gz');
      const dstPath = path.join(tmpRoot, 'geckodriver');
      await createTarGz(archivePath, [{name: 'geckodriver', content: '#!/bin/sh\necho ok\n', mode: 0o755}]);

      await extractFileFromTarGz(archivePath, 'geckodriver', dstPath);

      assert.equal(await fs.readFile(dstPath, 'utf8'), '#!/bin/sh\necho ok\n');
      if (!system.isWindows()) {
        const stats = await fs.stat(dstPath);
        assert.equal(stats.mode & 0o777, 0o755);
      }
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should extract an empty file without failing', async () => {
    const tmpRoot = await tempDir.openDir();
    try {
      const archivePath = path.join(tmpRoot, 'empty.tar.gz');
      const dstPath = path.join(tmpRoot, 'empty');
      await createTarGz(archivePath, [{name: 'empty', content: ''}]);

      await extractFileFromTarGz(archivePath, 'empty', dstPath);

      assert.equal(await fs.readFile(dstPath, 'utf8'), '');
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should ignore symlink entries with the target name', async () => {
    const tmpRoot = await tempDir.openDir();
    try {
      const archivePath = path.join(tmpRoot, 'symlink.tar.gz');
      const dstPath = path.join(tmpRoot, 'geckodriver');
      const pack = tar.pack();
      pack.entry({name: 'geckodriver', type: 'symlink', linkname: '/etc/passwd'});
      pack.finalize();
      const chunks: Buffer[] = [];
      for await (const chunk of pack) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as Uint8Array));
      }
      await fs.writeFile(archivePath, zlib.gzipSync(Buffer.concat(chunks)));

      await assert.rejects(extractFileFromTarGz(archivePath, 'geckodriver', dstPath), /could not be found/);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should reject cleanly when the archive is missing, corrupt, or truncated mid-entry', async () => {
    const tmpRoot = await tempDir.openDir();
    try {
      const missingArchive = path.join(tmpRoot, 'missing.tar.gz');
      const corruptArchive = path.join(tmpRoot, 'corrupt.tar.gz');
      const validArchive = path.join(tmpRoot, 'valid.tar.gz');
      const truncatedArchive = path.join(tmpRoot, 'truncated.tar.gz');
      const dstPath = path.join(tmpRoot, 'geckodriver');
      await fs.writeFile(corruptArchive, 'not a gzip archive');
      await createTarGz(validArchive, [
        {name: 'geckodriver', content: randomBytes(16384).toString('hex'), mode: 0o755},
      ]);
      const fullBytes = await fs.readFile(validArchive);
      await fs.writeFile(truncatedArchive, fullBytes.subarray(0, Math.floor(fullBytes.length / 2)));

      await assert.rejects(extractFileFromTarGz(missingArchive, 'geckodriver', dstPath), /ENOENT/);
      await assert.rejects(extractFileFromTarGz(corruptArchive, 'geckodriver', dstPath));
      await assert.rejects(extractFileFromTarGz(truncatedArchive, 'geckodriver', dstPath));
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });
});
