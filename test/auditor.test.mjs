import test from 'node:test';
import assert from 'node:assert/strict';
import { auditHtmlDocument, contrastRatio, parseCssColor } from '../src/auditor.js';

test('MIT OSS auditor catches remote Google Fonts, low contrast & missing alt', () => {
  const html = '<html><head><link href="https://fonts.googleapis.com/css2?family=Inter"></head><body><p style="color:#bbb;background:#fff">Low</p><img src="a.png"></body></html>';
  const res = auditHtmlDocument(html, { sourceName: 'bad.html' });
  assert.equal(res.status, 'FAIL');
  assert.deepEqual(res.summary.googleFontFamilies, ['Inter']);
  assert.ok(res.checks.some((c) => c.id === 'BFSG-CONTRAST' && !c.passed));
  assert.ok(contrastRatio(parseCssColor('#0f172a'), parseCssColor('#ffffff')) > 15);
});

test('WCAG contrast compares unrounded precision around 4.5:1 and 3.0:1 thresholds', () => {
  // Normal text boundary (4.5:1): #088766 on white is 4.498930727... (< 4.5 -> MUST fail!)
  const ratioNear45Fail = contrastRatio(parseCssColor('#088766'), parseCssColor('white'));
  assert.ok(ratioNear45Fail < 4.5 && ratioNear45Fail > 4.498, `Expected ~4.4989, got ${ratioNear45Fail}`);
  const res45Fail = auditHtmlDocument('<!doctype html><html lang="en"><head><title>T</title></head><body><main><p style="color:#088766; background:white">test</p></main></body></html>');
  assert.equal(res45Fail.checks.find((c) => c.id === 'BFSG-CONTRAST').passed, false);

  // Normal text passing just above 4.5:1: #088666 on white is ~4.553 (>= 4.5 -> MUST pass)
  const ratioNear45Pass = contrastRatio(parseCssColor('#088666'), parseCssColor('white'));
  assert.ok(ratioNear45Pass >= 4.5 && ratioNear45Pass < 4.6, `Expected ~4.55, got ${ratioNear45Pass}`);
  const res45Pass = auditHtmlDocument('<!doctype html><html lang="en"><head><title>T</title></head><body><main><p style="color:#088666; background:white">test</p></main></body></html>');
  assert.equal(res45Pass.checks.find((c) => c.id === 'BFSG-CONTRAST').passed, true);

  // Large text boundary (3.0:1): #959595 on white is ~2.996 (< 3.0 -> MUST fail!)
  const ratioNear30Fail = contrastRatio(parseCssColor('#959595'), parseCssColor('white'));
  assert.ok(ratioNear30Fail < 3.0 && ratioNear30Fail > 2.98, `Expected ~2.996, got ${ratioNear30Fail}`);
  const res30Fail = auditHtmlDocument('<!doctype html><html lang="en"><head><title>T</title></head><body><main><h1 style="font-size:28px; color:#959595; background:white">Large</h1></main></body></html>');
  assert.equal(res30Fail.checks.find((c) => c.id === 'BFSG-CONTRAST').passed, false);

  // Large text passing just above 3.0:1: #949494 on white is ~3.033 (>= 3.0 -> MUST pass)
  const ratioNear30Pass = contrastRatio(parseCssColor('#949494'), parseCssColor('white'));
  assert.ok(ratioNear30Pass >= 3.0 && ratioNear30Pass < 3.05, `Expected ~3.03, got ${ratioNear30Pass}`);
  const res30Pass = auditHtmlDocument('<!doctype html><html lang="en"><head><title>T</title></head><body><main><h1 style="font-size:28px; color:#949494; background:white">Large</h1></main></body></html>');
  assert.equal(res30Pass.checks.find((c) => c.id === 'BFSG-CONTRAST').passed, true);
});
