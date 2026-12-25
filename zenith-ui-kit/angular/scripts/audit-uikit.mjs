#!/usr/bin/env node
// Read-only static audit CLI for the Zenith UI Kit.
// Usage: node scripts/audit-uikit.mjs  (or: npm run audit)
// Writes ../docs/reports/ui-kit/uikit-audit.{json,md} relative to the angular package.
import fs from 'node:fs';
import path from 'node:path';
import { auditRepo, renderAuditMarkdown } from './lib/audit-core.mjs';

const ROOT = process.cwd();
const OUT_DIR = path.resolve(ROOT, '..', 'docs', 'reports', 'ui-kit');

const summary = auditRepo(ROOT);

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'uikit-audit.json'), JSON.stringify(summary, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'uikit-audit.md'), renderAuditMarkdown(summary));

console.log(JSON.stringify(summary.counts, null, 2));
if (summary.routesMissingInSidebar.length) console.log('Routes missing in sidebar:', summary.routesMissingInSidebar);
if (summary.sidebarMissingInRoutes.length) console.log('Sidebar missing in routes:', summary.sidebarMissingInRoutes);
if (summary.tagsWithoutRoute.length) console.log('Tags without route:', summary.tagsWithoutRoute);
