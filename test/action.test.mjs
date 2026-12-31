import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test('GitHub Action scans static HTML directory and writes step summary + outputs', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bfsg-act-'));
  const distDir = path.join(tmp, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  fs.writeFileSync(
    path.join(distDir, 'index.html'),
    '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Test</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter"></head><body><main><h1>Hallo</h1></main></body></html>',
    'utf8',
  );
  const sumP = path.join(tmp, 'summary.md');
  const outP = path.join(tmp, 'output.txt');
  execFileSync(process.execPath, [path.join(ROOT, 'action-entry.mjs')], {
    env: { ...process.env, INPUT_DIR: distDir, INPUT_FAIL_ON_ERROR: 'false', GITHUB_STEP_SUMMARY: sumP, GITHUB_OUTPUT: outP },
    stdio: 'pipe',
  });
  const sum = fs.readFileSync(sumP, 'utf8');
  const out = fs.readFileSync(outP, 'utf8');
  assert.ok(sum.includes('EU BFSG & DSGVO Static HTML Audit'));
  assert.ok(out.includes('files-checked=1'));
  fs.rmSync(tmp, { recursive: true, force: true });
});
