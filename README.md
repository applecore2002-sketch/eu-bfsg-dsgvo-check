# eu-bfsg-dsgvo-check (MIT · Zero Dependencies)

Zero-dependency JavaScript/Node.js static pre-auditor checking 18 German & European website compliance rules offline:
- **BFSG / EN 301 549 / WCAG 2.2 AA**: language tag, document title, viewport zoom lock, image `alt`, form labels, empty buttons/links, heading hierarchy, `<main>` landmark + skip-link, exact WCAG relative-luminance color contrast ratio (`>= 4.5:1`).
- **DSGVO / § 25 TDDDG**: remote Google Fonts (`fonts.googleapis.com` / `gstatic.com`) family extraction, un-gated analytics/pixels (GA4, Meta Pixel, TikTok, Clarity, Hotjar), external YouTube/Maps/CDN leaks, cookie dark-pattern clues.
- **§ 5 DDG & § 14 BFSG**: Impressum / Mentions légales link, Accessibility Statement link, EN 301 549 / MLBF authority check.

## Usage
```bash
node bin/eu-bfsg-dsgvo-check.mjs ./index.html
node bin/eu-bfsg-dsgvo-check.mjs ./index.html --json
```

## Browser Tool, § 14 Statement Generator & Agency Pack
- **Free 0-Upload Browser Auditor & § 14 BFSG Statement Generator (DE / FR / EN)**: https://eu-bfsg-dsgvo-guard.applecore-mcp.workers.dev
- Need whole-folder batch auditing, **white-label A4 client PDF reports**, **automated Google Fonts `@font-face` fix plans**, and a **CI/CD `--fail-on-high` exit gate**? See the offline Pro Pack at https://eu-bfsg-dsgvo-guard.applecore-mcp.workers.dev/#proSection.

## Scope Notice
Automated static pre-check only — does not replace manual screen-reader/keyboard audits or formal legal counsel.

## GitHub Action & Homebrew Install (v1.1.0)

```yaml
- uses: applecore2002-sketch/eu-bfsg-dsgvo-check@v1.1.0
  with:
    dir: './dist'
    fail-on-error: 'true'
```

```bash
brew tap applecore2002-sketch/tools
brew install applecore2002-sketch/tools/eu-bfsg-dsgvo-check
```
