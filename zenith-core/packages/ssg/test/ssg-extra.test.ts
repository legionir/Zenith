// packages/ssg/test/ssg-extra.test.ts
import { mkdtempSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { prerender, writePrerenderOutput, type PrerenderArtifacts } from '../src';

const TEMPLATE =
  '<!doctype html><html><head><title>SSG</title></head><body><main id="app"></main></body></html>';

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

const artifacts = (files: Record<string, string>): PrerenderArtifacts => ({
  files: new Map(Object.entries(files)),
  report: { rendered: Object.keys(files).length, failed: [], durationMs: 1, routes: [] },
});

describe('@zenith/ssg invalid inputs and crawl normalization', () => {
  it('rejects absolute paths outside outDir with ZEN-1821', async () => {
    const outDir = mkdtempSync(join(tmpdir(), 'zenith-ssg-'));
    dirs.push(outDir);
    await expect(
      writePrerenderOutput(artifacts({ '/tmp/zenith-outside.html': 'nope' }), outDir),
    ).rejects.toMatchObject({ code: 'ZEN-1821' });
    expect(existsSync(join(outDir, 'tmp'))).toBe(false);
  });

  it('writes nothing for an empty artifact map', async () => {
    const outDir = mkdtempSync(join(tmpdir(), 'zenith-ssg-'));
    dirs.push(outDir);
    const written = await writePrerenderOutput(artifacts({}), outDir);
    expect(written).toEqual([]);
    expect(existsSync(join(outDir, 'index.html'))).toBe(false);
  });

  it('normalizes trailing slashes and relative internal links during crawl', async () => {
    const renderPage = async (_route: unknown, url: string) => {
      if (url === '/') return '<a href="/about/">about</a>';
      if (url === '/about') return '<a href="team/">team</a>';
      if (url === '/about/team') return '<a href="/">home</a>';
      return '<h1>ok</h1>';
    };
    const result = await prerender({
      routes: ['/'],
      template: TEMPLATE,
      renderPage,
      crawl: true,
      maxCrawlPasses: 5,
    });
    expect([...result.files.keys()].sort()).toEqual([
      'about.html',
      'about/team.html',
      'index.html',
    ]);
    expect(result.report.failed).toEqual([]);
  });

  it('records broken routes in the report without throwing when failOnError is unset', async () => {
    const result = await prerender({
      routes: ['/', '/broken'],
      template: TEMPLATE,
      failOnError: false,
      renderPage: async (_route: unknown, url: string) => {
        if (url === '/broken') throw new Error('boom');
        return '<h1>ok</h1>';
      },
    });
    expect(result.files.has('index.html')).toBe(true);
    expect(result.report.failed.length).toBe(1);
    expect(result.report.failed[0]?.route).toBe('/broken');
  });
});
