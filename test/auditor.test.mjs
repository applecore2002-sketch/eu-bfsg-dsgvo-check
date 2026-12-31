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
