#!/usr/bin/env node
/**
 * eu-bfsg-dsgvo-check (MIT Free CLI) — Inspect a single local HTML file against 18 BFSG / DSGVO / DDG rules.
 * Usage: node bin/eu-bfsg-dsgvo-check.mjs <page.html> [--json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { auditHtmlDocument } from '../src/auditor.js';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: eu-bfsg-dsgvo-check <page.html> [--json]');
  process.exit(0);
}
const asJson = args.includes('--json');
const fileArg = args.find((a) => !a.startsWith('--'));
if (!fileArg) {
  console.error('Usage: eu-bfsg-dsgvo-check <page.html> [--json]');
  process.exit(2);
}

const html = fs.readFileSync(fileArg, 'utf8');
const res = auditHtmlDocument(html, { sourceName: path.basename(fileArg) });
if (asJson) {
  console.log(JSON.stringify(res, null, 2));
} else {
  console.log(`File:   ${res.sourceName} -> ${res.status} (${res.scores.overall}/100)`);
  console.log(`Scores: BFSG ${res.scores.bfsg} | DSGVO ${res.scores.dsgvo} | Legal ${res.scores.legal}`);
  for (const ch of res.checks.filter((c) => !c.passed)) {
    console.log(`  - [${ch.severity.toUpperCase()}] ${ch.id} (${ch.law}): ${ch.detail}`);
  }
}
process.exit(res.ok && res.status !== 'FAIL' ? 0 : 1);
