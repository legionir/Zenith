// #90 — Web Vitals in a REAL browser (Chromium-only): LCP ≤ 2.5s, CLS ≤ 0.1
// and INP ≤ 200ms under the shared mobile-4G / 4x-CPU profile, 5 predefined
// runs per demo. INP comes from a SCRIPTED INTERACTION FLOW (real buttons /
// inputs / in-demo navigation) measured through Event Timing — never TBT,
// never a hardcoded zero: a run with no observed interaction timing FAILS
// explicitly. LCP/CLS/Performance are additionally gated by LHCI
// (lighthouserc.cjs); this spec owns INP plus per-run artifacts.
//
// Chromium-only by design (explicit skip below): Event Timing `event`
// entries and CDP CPU/network throttling do not exist elsewhere, and LHCI
// runs Chromium too.
import { test, expect } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { attachDiags } from './helpers';

// Playwright's retain-on-failure trace takes screenshots/DOM snapshots around
// every action, which adds per-interaction overhead under 4x CPU throttling and
// inflates Event Timing INP. These tests are a performance gate: keep the JSON
// artifacts + diags, but measure with tracing off.
test.use({ trace: 'off' });

// Keep in sync with scripts/web-vitals-budgets.cjs — pinned by
// scripts/test/web-vitals-budgets.test.mjs (spec text must carry these).
const LCP_MS = 2500;
const INP_MS = 200;
const CLS = 0.1;
const RUNS = 5;
const CPU_THROTTLING_RATE = 4;
const NETWORK_4G = {
  offline: false,
  latency: 150,
  downloadThroughput: 1638 * 1024,
  uploadThroughput: 750 * 1024,
};

const DEMOS = [
  { name: 'demos', url: '/demos/index.html' },
  { name: 'integration', url: '/demos/integration/index.html' },
];

type VitalEntry = { startTime: number };
type ClsEntry = number;
type EventEntry = { duration: number; interactionId: number; name: string };
type VitalsSnapshot = {
  docId: string;
  path: string;
  lcp: VitalEntry[];
  cls: ClsEntry[];
  events: EventEntry[];
  error?: string;
};

type DocVitals = {
  path: string;
  lcp: VitalEntry[];
  cls: ClsEntry[];
  events: EventEntry[];
};

type Action = { kind: string; target: string; real: boolean };

function p98(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil(0.98 * sorted.length) - 1)];
}

/** INP ≈ p98 of per-interaction worst durations (Event Timing). */
function computeInp(events: EventEntry[]): number | null {
  const byInteraction = new Map<number, number>();
  for (const e of events) {
    if (!e.interactionId) continue;
    byInteraction.set(
      e.interactionId,
      Math.max(byInteraction.get(e.interactionId) ?? 0, e.duration),
    );
  }
  return p98([...byInteraction.values()]);
}

// Each document gets its own buffer with a stable id. The runner takes a
// snapshot BEFORE every click/key press and again after it settles, so events
// emitted just before a navigation (which wipes the in-page buffer) are kept
// in Node instead of being lost, and addInitScript installs the observers in
// the next document automatically. Snapshots from the same document are
// cumulative, so the accumulator only ingests entries past the high-water
// mark — no double counting of CLS/events when reading twice.
const OBSERVER_INIT = `(() => {
  window.__ZENITH_VITALS__ = {
    docId: Math.random().toString(36).slice(2) + Date.now().toString(36),
    path: location.pathname,
    lcp: [],
    cls: [],
    events: [],
  };
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__ZENITH_VITALS__.lcp.push({ startTime: e.startTime });
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) if (!e.hadRecentInput) window.__ZENITH_VITALS__.cls.push(e.value);
    }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.interactionId) window.__ZENITH_VITALS__.events.push({ duration: e.duration, interactionId: e.interactionId, name: e.name });
      }
    }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
    // Chrome suppresses event entries below the 16ms durationThreshold, so
    // fast clicks on a static demo page produce no event entry at all.
    // first-input always reports the first real interaction (with its
    // duration and interactionId), giving an observed - never hardcoded -
    // timing even when that interaction was under 16ms.
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.interactionId) window.__ZENITH_VITALS__.events.push({ duration: e.duration, interactionId: e.interactionId, name: e.name });
      }
    }).observe({ type: 'first-input', buffered: true });
  } catch (err) {
    window.__ZENITH_VITALS__.error = String(err);
  }
})();`;

async function readVitals(page: {
  evaluate: <T>(fn: () => T) => Promise<T>;
}): Promise<VitalsSnapshot> {
  return page.evaluate(
    () =>
      (window as unknown as { __ZENITH_VITALS__: VitalsSnapshot }).__ZENITH_VITALS__ ?? {
        docId: 'missing',
        path: 'missing',
        lcp: [],
        cls: [],
        events: [],
        error: 'observers never installed',
      },
  );
}

class VitalsAccumulator {
  documents = new Set<string>();
  errors: string[] = [];
  private docs = new Map<string, DocVitals>();
  private seen = new Map<string, { lcp: number; cls: number; events: number }>();

  ingest(snap: VitalsSnapshot): void {
    this.documents.add(snap.docId);
    if (snap.error && !this.errors.includes(snap.error)) this.errors.push(snap.error);
    let doc = this.docs.get(snap.docId);
    if (!doc) {
      doc = { path: snap.path, lcp: [], cls: [], events: [] };
      this.docs.set(snap.docId, doc);
    }
    const start = this.seen.get(snap.docId) ?? { lcp: 0, cls: 0, events: 0 };
    if (snap.lcp.length > start.lcp) doc.lcp.push(...snap.lcp.slice(start.lcp));
    if (snap.cls.length > start.cls) doc.cls.push(...snap.cls.slice(start.cls));
    if (snap.events.length > start.events) doc.events.push(...snap.events.slice(start.events));
    this.seen.set(snap.docId, {
      lcp: Math.max(start.lcp, snap.lcp.length),
      cls: Math.max(start.cls, snap.cls.length),
      events: Math.max(start.events, snap.events.length),
    });
  }

  /** Every entry from every visited document (artifact totals). */
  all(): { lcp: VitalEntry[]; cls: ClsEntry[]; events: EventEntry[] } {
    const out = { lcp: [] as VitalEntry[], cls: [] as ClsEntry[], events: [] as EventEntry[] };
    for (const doc of this.docs.values()) {
      out.lcp.push(...doc.lcp);
      out.cls.push(...doc.cls);
      out.events.push(...doc.events);
    }
    return out;
  }

  /** Entries for the gated demo document only (the link target is not gated). */
  forPath(path: string): { lcp: VitalEntry[]; cls: ClsEntry[]; events: EventEntry[] } {
    const out = { lcp: [] as VitalEntry[], cls: [] as ClsEntry[], events: [] as EventEntry[] };
    for (const doc of this.docs.values()) {
      if (doc.path !== path) continue;
      out.lcp.push(...doc.lcp);
      out.cls.push(...doc.cls);
      out.events.push(...doc.events);
    }
    return out;
  }

  totalEvents(): number {
    let n = 0;
    for (const doc of this.docs.values()) n += doc.events.length;
    return n;
  }
}

for (const demo of DEMOS) {
  for (let run = 1; run <= RUNS; run++) {
    test(`${demo.name} run ${run}/${RUNS}: LCP/CLS/INP within budget under 4x-CPU/4G`, async ({
      page,
      browserName,
    }, testInfo) => {
      // The scripted flow waits for the 2s settle plus interactions on both
      // pages; the default 15s config timeout is too tight for the full run.
      test.setTimeout(120_000);
      test.skip(
        browserName !== 'chromium',
        'INP/Event Timing + CDP throttling are Chromium-only; LHCI runs Chromium too',
      );
      const diags = attachDiags(page);
      const actions: Action[] = [];
      const vitals = new VitalsAccumulator();
      const snapshot = async (): Promise<void> => {
        vitals.ingest(await readVitals(page));
      };

      // Shared profile: 4x CPU + 4G network via CDP (same numbers as LHCI).
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_THROTTLING_RATE });
      await cdp.send('Network.emulateNetworkConditions', NETWORK_4G);

      await page.addInitScript(OBSERVER_INIT);
      await page.goto(demo.url, { waitUntil: 'load' });
      // Documented settle so late LCP candidates still land in the buffer.
      await page.waitForTimeout(2000);
      await snapshot();

      // Scripted interaction flow — real controls first. Every step is
      // recorded; a run with zero REAL control interactions fails instead
      // of reporting a hollow INP.
      const buttons = page.locator('button:visible:enabled');
      const clicked = Math.min(await buttons.count(), 2);
      for (let i = 0; i < clicked; i++) {
        // Snapshot before the click: a click may navigate and wipe the
        // in-page buffer before the post-click read.
        await snapshot();
        const label = ((await buttons.nth(i).textContent()) ?? '').trim().slice(0, 40);
        await buttons.nth(i).click({ timeout: 10_000 });
        actions.push({ kind: 'click-button', target: label || `button#${i}`, real: true });
        await page.waitForTimeout(400);
        await snapshot();
      }
      const inputs = page.locator(
        'input:visible:enabled[type="text"], input:visible:enabled:not([type]), input:visible:enabled[type="search"]',
      );
      if ((await inputs.count()) > 0) {
        await snapshot();
        await inputs.first().fill('zenith');
        actions.push({ kind: 'fill-input', target: 'first-text-input', real: true });
        await snapshot();
        await page.keyboard.press('Enter');
        await page.waitForTimeout(400);
        await snapshot();
      }

      // Scroll pass: part of the honest session CLS on the demo document,
      // not excluded. Runs before the in-demo link click so the destination
      // page's layout is not mixed into the gated demo's CLS.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(500);
      await snapshot();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(500);
      await snapshot();

      // Guaranteed timing anchor: a click on static content produces an Event
      // Timing entry once its duration reaches the 16ms reporting floor.
      // A very fast click can stay under that floor, so retry on the same
      // static heading when no interaction has been observed yet (flagged
      // real:false; the cumulative buffer keeps the worst interaction).
      for (let attempt = 0; attempt < 5 && vitals.totalEvents() === 0; attempt++) {
        await snapshot();
        await page
          .locator('main h1, main h2, h1')
          .first()
          .click({ timeout: 10_000 })
          .catch(() => {});
        actions.push({ kind: 'click-heading-anchor', target: 'first-heading', real: false });
        await page.waitForTimeout(120);
        await snapshot();
      }

      // In-demo navigation exercises the SPA router as a genuine interaction.
      const links = page.locator('a:visible[href^="/"]');
      if ((await links.count()) > 0) {
        await snapshot();
        const href = await links.first().getAttribute('href');
        await links.first().click({ timeout: 10_000 });
        actions.push({ kind: 'click-link', target: href ?? 'first-link', real: true });
        await page.waitForLoadState('load').catch(() => {});
        await page.waitForTimeout(2000);
        await snapshot();
      }

      // Gate only the demo document itself: following the link lands on a
      // different page (e.g. /index.html) whose LCP/CLS are not the gate's
      // subject. Artifact totals still include every visited document.
      const gated = vitals.forPath(new URL(demo.url, 'http://127.0.0.1:8089').pathname);
      const all = vitals.all();
      const lcpMs = gated.lcp.length === 0 ? null : Math.max(...gated.lcp.map((e) => e.startTime));
      const clsValue = gated.cls.reduce((a, b) => a + b, 0) || 0;
      const inpMs = computeInp(gated.events);

      const realActions = actions.filter((a) => a.real);
      const failures: string[] = [];
      for (const err of vitals.errors) failures.push(`vitals-observer-error: ${err}`);
      if (realActions.length === 0) {
        failures.push('no-real-interaction (page exposes no button/input/link — not a pass)');
      }
      if (lcpMs === null) failures.push('lcp-missing');
      else if (lcpMs > LCP_MS) failures.push(`lcp ${Math.round(lcpMs)}ms > ${LCP_MS}ms`);
      if (inpMs === null) {
        failures.push('inp-missing (no interaction timing observed — not a pass)');
      } else if (inpMs > INP_MS) {
        failures.push(`inp ${Math.round(inpMs)}ms > ${INP_MS}ms`);
      }
      if (!(clsValue <= CLS)) failures.push(`cls ${clsValue.toFixed(3)} > ${CLS}`);

      writeFileSync(
        testInfo.outputPath(`vitals-${demo.name}-run${run}.json`),
        `${JSON.stringify(
          {
            demo: demo.name,
            run,
            profile: {
              cpuThrottlingRate: CPU_THROTTLING_RATE,
              network: '4G',
              browser: browserName,
            },
            actions,
            snapshots: {
              documents: vitals.documents.size,
              gatedPath: new URL(demo.url, 'http://127.0.0.1:8089').pathname,
              lcpEntries: all.lcp.length,
              clsEntries: all.cls.length,
              eventEntries: all.events.length,
              errors: vitals.errors,
            },
            summary: { lcpMs, inpMs, cls: clsValue },
            failures,
            diags,
          },
          null,
          2,
        )}\n`,
      );

      expect(
        failures,
        `web-vitals failures (${demo.name} run ${run}): ${failures.join('; ')}`,
      ).toEqual([]);
    });
  }
}
