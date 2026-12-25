import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import pkg from '../../package.json';
import { UI_KIT_VERSION } from './version';

describe('Zenith UI Kit — Angular version', () => {
  it('uses package.json as the single version source', () => {
    const onDisk = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as {
      version: string;
    };
    expect(onDisk.version).toBe('0.1.0');
    expect(pkg.version).toBe(onDisk.version);
    expect(UI_KIT_VERSION).toBe(onDisk.version);
  });
});
