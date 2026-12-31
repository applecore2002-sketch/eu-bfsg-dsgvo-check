import fs from 'node:fs';
import path from 'node:path';
import { auditHtmlDocument } from './src/auditor.js';

function getInput(name, fallback = '') {
  const k1 = `INPUT_${name.replace(/ /g, '_').toUpperCase()}`;
  const k2 = `INPUT_${name.replace(/[-\s]/g, '_').toUpperCase()}`;
  return (process.env[k1] ?? process.env[k2] ?? fallback).trim();
}

function setOutput(name, value) {
  const outPath = process.env.GITHUB_OUTPUT;
  if (outPath) fs.appendFileSync(outPath, `${name}=${value}\n`, 'utf8');
}

function appendSummary(md) {
  const sumPath = process.env.GITHUB_STEP_SUMMARY;
  if (sumPath) fs.appendFileSync(sumPath, md + '\n', 'utf8');
}

function walkHtml(dirPath, limit, out = []) {
  if (!fs.existsSync(dirPath) || out.length >= limit) return out;
  const st = fs.statSync(dirPath);
  if (st.isFile()) {
    if (/\.html?$/i.test(dirPath)) out.push(dirPath);
    return out;
  }
  for (const ent of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (out.length >= limit) break;
    if (ent.name === 'node_modules' || ent.name === '.git') continue;
    const full = path.join(dirPath, ent.name);
    if (ent.isDirectory()) walkHtml(full, limit, out);
    else if (/\.html?$/i.test(ent.name)) out.push(full);
  }
  return out;
}

export function runAction() {
  const targetDir = path.resolve(getInput('dir', './dist'));
  const failOnError = getInput('fail-on-error', 'true').toLowerCase() !== 'false';
  const maxFiles = Math.max(1, Math.min(500, Number(getInput('max-files', '100')) || 100));

  const files = walkHtml(targetDir, maxFiles);
  if (!files.length) {
    setOutput('files-checked', 0);
    setOutput('fail-count', 0);
    setOutput('avg-score', 100);
    setOutput('status', 'pass');
    appendSummary(`### EU BFSG & DSGVO Check\nNo HTML files found under \`${targetDir}\`.`);
    console.log(`BFSG_ACTION_OK files=0`);
    return;
  }

  let failCount = 0;
  let scoreSum = 0;
  const rows = [];

  for (const f of files) {
    const rel = path.relative(process.cwd(), f).replace(/\\/g, '/');
    const res = auditHtmlDocument(fs.readFileSync(f, 'utf8'), { sourceName: rel });
    scoreSum += res.scores.overall;
    const failed = !res.ok || res.status === 'FAIL';
    if (failed) {
      failCount++;
      const topErrs = res.checks.filter((c) => !c.passed && c.severity === 'error').map((c) => c.id).join(', ');
      console.error(`::error file=${rel}::BFSG/DSGVO FAIL (${res.scores.overall}/100): ${topErrs || res.status}`);
    }
    rows.push(`| \`${rel}\` | **${res.status}** | ${res.scores.overall}/100 | ${res.scores.bfsg} | ${res.scores.dsgvo} |`);
  }

  const avgScore = Math.round(scoreSum / files.length);
  const overall = failCount > 0 ? 'fail' : 'pass';
  setOutput('files-checked', files.length);
  setOutput('fail-count', failCount);
  setOutput('avg-score', avgScore);
  setOutput('status', overall);

  appendSummary([
    '### EU BFSG & DSGVO Static HTML Audit',
    '',
    `- **Files Checked**: \`${files.length}\` | **Failed**: \`${failCount}\` | **Average Score**: \`${avgScore}/100\``,
    '',
    '| File | Status | Overall | BFSG | DSGVO |',
    '| :--- | :---: | ---: | ---: | ---: |',
    ...rows.slice(0, 30),
    '',
    'Browser-local scanner (`connect-src none`): https://eu-bfsg-dsgvo-guard.applecore-mcp.workers.dev/',
  ].join('\n'));

  console.log(`BFSG_ACTION_DONE files=${files.length} fails=${failCount} avg=${avgScore}`);
  if (failOnError && failCount > 0) process.exitCode = 1;
}

if (process.argv[1]?.endsWith('action-entry.mjs')) {
  runAction();
}
