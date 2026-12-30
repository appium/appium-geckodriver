import {constants as fsConstants} from 'node:fs';
import {access as fsAccess} from 'node:fs/promises';
import path from 'node:path';
import {pipeline} from 'node:stream/promises';
import zlib from 'node:zlib';

import type {StringRecord} from '@appium/types';
import {STANDARD_CAPS} from 'appium/driver.js';
import {fs, net, system, zip, tempDir} from 'appium/support.js';
import tar from 'tar-stream';

const GECKO_CAP_PREFIXES = ['moz:'] as const;

/**
 * Format capabilities for Gecko server
 */
export function formatCapsForServer(caps: StringRecord): StringRecord {
  const result: StringRecord = {};
  for (const [name, value] of Object.entries(caps)) {
    if (GECKO_CAP_PREFIXES.some((prefix) => name.startsWith(prefix)) || STANDARD_CAPS.has(name as any)) {
      result[name] = value;
    }
  }
  if (caps.browserName) {
    result.browserName = 'firefox';
  }
  if (result.platformName) {
    // Geckodriver only supports lowercase platform names
    result.platformName = result.platformName.toLowerCase();
  }
  return result;
}

/**
 * Download a file from URL to local path
 */
export async function downloadToFile(srcUrl: string, dstPath: string): Promise<void> {
  await net.downloadFile(srcUrl, dstPath);
}

/**
 * Create directory recursively
 */
export async function mkdirp(p: string): Promise<void> {
  await fs.mkdirp(p);
}

/**
 * Extract a specific file from a tar.gz archive
 */
export async function extractFileFromTarGz(srcArchive: string, fileToExtract: string, dstPath: string): Promise<void> {
  const chunks: Buffer[] = [];
  let found = false;
  let mode: number | undefined;
  const extract = tar.extract();
  extract.on('entry', (header, stream, next) => {
    // Prevent uncaught entry errors when pipeline aborts mid-entry on older tar-stream versions
    stream.on('error', () => {});
    if (header.name === fileToExtract && (header.type === 'file' || header.type === 'contiguous-file')) {
      chunks.length = 0;
      found = true;
      mode = header.mode;
      stream.on('data', (chunk: unknown) => {
        chunks.push(chunk as Buffer);
      });
    }
    stream.on('end', () => {
      next();
    });
    stream.resume();
  });

  await pipeline(fs.createReadStream(srcArchive), zlib.createGunzip(), extract);

  if (!found) {
    throw new Error(`The file '${fileToExtract}' could not be found in the '${srcArchive}' archive`);
  }
  await fs.writeFile(dstPath, Buffer.concat(chunks));
  if (mode !== undefined && !system.isWindows()) {
    const targetMode = mode & 0o755;
    try {
      const currentMode = (await fs.stat(dstPath)).mode & 0o777;
      if (currentMode !== targetMode) {
        await fs.chmod(dstPath, targetMode);
      }
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'EPERM') {
        throw err;
      }
      if ((targetMode & 0o111) !== 0) {
        try {
          await fsAccess(dstPath, fsConstants.X_OK);
        } catch {
          throw err;
        }
      }
    }
  }
}

/**
 * Extract a specific file from a zip archive
 */
export async function extractFileFromZip(srcArchive: string, fileToExtract: string, dstPath: string): Promise<void> {
  let didFindEntry = false;
  await zip.readEntries(srcArchive, async ({entry, extractEntryTo}) => {
    if (didFindEntry || entry.fileName !== fileToExtract) {
      return;
    }
    didFindEntry = true;

    const tmpRoot = await tempDir.openDir();
    try {
      await extractEntryTo(tmpRoot);
      await fs.mv(path.resolve(tmpRoot, entry.fileName), dstPath);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });
  if (!didFindEntry) {
    throw new Error(`The file '${fileToExtract}' could not be found in the '${srcArchive}' archive`);
  }
}
