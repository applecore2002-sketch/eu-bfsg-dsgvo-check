/**
 * G-03 EU BFSG / EN 301 549 / WCAG 2.2 AA + DSGVO (§25 TDDDG) + §5 DDG Compliance Pre-Audit Engine
 * 100% Zero-Dependency, Isomorphic (Browser RAM + Node 20+), 0 Bytes Uploaded.
 *
 * Implements 18 deterministic technical compliance checks across 3 European legal risk pillars:
 * - BFSG / WCAG 2.2 AA (9 rules): lang, title, viewport zoom, img alt, form labels, empty links/buttons,
 *   headings hierarchy, landmarks/skip-link, static CSS color contrast (exact WCAG relative luminance).
 * - DSGVO / TDDDG Third-Party Leaks (5 rules): Google Fonts remote CDN, un-gated analytics/pixels,
 *   non-privacy third-party embeds/CDNs, privacy policy link, cookie banner dark-pattern clues.
 * - German §5 DDG & §14 BFSG Legal Disclosures (4 rules): Impressum link, Accessibility statement link,
 *   Impressum entity/contact completeness, BFSG statement EN 301 549 / MLBF authority references.
 */

export const RULE_CATALOG = [
  {
    id: 'DSGVO-GFONTS',
    pillar: 'DSGVO',
    severity: 'high',
    law: 'Art. 6 DSGVO · LG München I (3 O 17493/20)',
    deTitle: 'Externe Google Fonts ohne Einwilligung eingebunden',
    frTitle: 'Polices Google Fonts chargées à distance sans consentement',
    enTitle: 'Remote Google Fonts loaded without prior consent',
    fixDe: 'WOFF2-Dateien lokal hosten und per @font-face vom eigenen Server einbinden; alle Links zu fonts.googleapis.com / fonts.gstatic.com entfernen.',
    fixFr: 'Hébergez les fichiers WOFF2 localement via @font-face et supprimez les appels vers fonts.googleapis.com / fonts.gstatic.com.',
    fixEn: 'Self-host WOFF2 font files via local @font-face CSS and remove all links/@imports to fonts.googleapis.com and fonts.gstatic.com.',
  },
  {
    id: 'DSGVO-ANALYTICS',
    pillar: 'DSGVO',
    severity: 'high',
    law: '§ 25 TDDDG · Art. 6 Abs. 1 lit. a DSGVO',
    deTitle: 'Tracking-Skripte (GA4 / Meta Pixel / TikTok / Hotjar) ohne Consent-Blockade',
    frTitle: 'Scripts de suivi (GA4 / Meta Pixel / TikTok) chargés sans blocage CMP',
    enTitle: 'Un-gated tracking scripts (GA4 / Meta Pixel / TikTok / Clarity) fire before consent',
    fixDe: 'Skripte erst nach aktiver Einwilligung laden (z. B. type="text/plain" + data-consent-category="analytics" über CMP).',
    fixFr: 'Bloquez les scripts jusqu\'au consentement explicite (ex. type="text/plain" activé par votre CMP).',
    fixEn: 'Gate analytics and marketing pixels behind explicit opt-in consent (e.g. type="text/plain" activated only after CMP opt-in).',
  },
  {
    id: 'DSGVO-EMBEDS',
    pillar: 'DSGVO',
    severity: 'medium',
    law: 'Art. 6 DSGVO · § 25 TDDDG',
    deTitle: 'Drittanbieter-Embeds / US-CDNs (YouTube, Google Maps, Adobe Fonts, jsDelivr)',
    frTitle: 'Intégrations tierces / CDN externes (YouTube, Google Maps, Adobe Fonts)',
    enTitle: 'Third-party embeds or external CDNs leaking visitor IP addresses',
    fixDe: 'Zwei-Klick-Lösung nutzen, YouTube mindestens auf youtube-nocookie.com umstellen und CSS/JS-Bibliotheken lokal ausliefern.',
    fixFr: 'Utilisez une façade 2-clics (ou youtube-nocookie.com) et hébergez les bibliothèques CSS/JS sur votre propre domaine.',
    fixEn: 'Use a 2-click facade for YouTube/Maps (or youtube-nocookie.com) and self-host external JS/CSS libraries.',
  },
  {
    id: 'DSGVO-PRIVACY-LINK',
    pillar: 'DSGVO',
    severity: 'high',
    law: 'Art. 13 DSGVO',
    deTitle: 'Kein sichtbarer Link zur Datenschutzerklärung gefunden',
    frTitle: 'Aucun lien visible vers la politique de confidentialité',
    enTitle: 'No visible Privacy Policy / Datenschutzerklärung link detected',
    fixDe: 'Im Footer jeder Seite einen dauerhaft erreichbaren Link „Datenschutz“ / „Datenschutzerklärung“ ergänzen.',
    fixFr: 'Ajoutez un lien permanent « Politique de confidentialité » dans le pied de page de chaque page.',
    fixEn: 'Add a persistent Privacy Policy / Datenschutzerklärung link in the global footer.',
  },
  {
    id: 'DSGVO-COOKIE-DARK',
    pillar: 'DSGVO',
    severity: 'medium',
    law: '§ 25 TDDDG · EDPB Dark Patterns Guidelines',
    deTitle: 'Hinweis auf asymmetrisches Cookie-Banner (Akzeptieren ohne gleichwertiges Ablehnen)',
    frTitle: 'Indice de bannière cookies asymétrique (Accepter sans Refuser équivalent)',
    enTitle: 'Asymmetric cookie banner clue (Accept button without visible Reject option)',
    fixDe: 'Auf erster Ebene eine gleichwertige Schaltfläche „Alle ablehnen“ / „Nur notwendige“ neben „Alle akzeptieren“ anbieten.',
    fixFr: 'Ajoutez un bouton « Tout refuser » au même niveau visuel que « Tout accepter ».',
    fixEn: 'Provide an equally prominent "Reject all / Essential only" button on the first cookie banner layer.',
  },
  {
    id: 'BFSG-LANG',
    pillar: 'BFSG',
    severity: 'high',
    law: 'BFSG · EN 301 549 · WCAG 3.1.1 (A)',
    deTitle: 'Fehlendes oder ungültiges Sprachattribut <html lang="...">',
    frTitle: 'Attribut de langue <html lang="..."> manquant ou invalide',
    enTitle: 'Missing or invalid <html lang="..."> language attribute',
    fixDe: 'Hauptsprache im Root-Tag setzen, z. B. <html lang="de"> oder <html lang="fr">, damit Screenreader korrekt vorlesen.',
    fixFr: 'Ajoutez l\'attribut de langue principale sur la balise racine, ex. <html lang="fr">.',
    fixEn: 'Set a valid BCP-47 language tag on the root element, e.g. <html lang="de"> or <html lang="en">.',
  },
  {
    id: 'BFSG-TITLE',
    pillar: 'BFSG',
    severity: 'high',
    law: 'BFSG · EN 301 549 · WCAG 2.4.2 (A)',
    deTitle: 'Fehlender oder leerer Seitentitel (<title>)',
    frTitle: 'Balise <title> manquante ou vide',
    enTitle: 'Missing or empty document <title>',
    fixDe: 'Jeder Seite einen eindeutigen, beschreibenden <title> im <head> zuweisen.',
    fixFr: 'Définissez une balise <title> unique et descriptive dans <head>.',
    fixEn: 'Provide a unique, descriptive <title> inside <head>.',
  },
  {
    id: 'BFSG-VIEWPORT',
    pillar: 'BFSG',
    severity: 'high',
    law: 'BFSG · EN 301 549 · WCAG 1.4.4 (AA)',
    deTitle: 'Zoom per Viewport-Meta blockiert (user-scalable=no oder maximum-scale < 2)',
    frTitle: 'Zoom bloqué par la balise meta viewport (user-scalable=no / maximum-scale < 2)',
    enTitle: 'Pinch-to-zoom blocked in viewport meta tag (user-scalable=no or maximum-scale < 2)',
    fixDe: 'Viewport auf <meta name="viewport" content="width=device-width, initial-scale=1.0"> setzen, damit 200 % Textvergrößerung möglich bleibt.',
    fixFr: 'Utilisez <meta name="viewport" content="width=device-width, initial-scale=1.0"> sans bloquer le zoom.',
    fixEn: 'Use <meta name="viewport" content="width=device-width, initial-scale=1.0"> so users can zoom up to at least 200%.',
  },
  {
    id: 'BFSG-ALT',
    pillar: 'BFSG',
    severity: 'high',
    law: 'BFSG · EN 301 549 · WCAG 1.1.1 (A)',
    deTitle: 'Bilder (<img>) ohne alt-Attribut',
    frTitle: 'Images (<img>) dépourvues d\'attribut alt',
    enTitle: 'Images (<img>) missing alt text attributes',
    fixDe: 'Inhaltlichen Bildern einen präzisen alt-Text geben; rein dekorative Bilder explizit mit alt="" markieren.',
    fixFr: 'Ajoutez un texte alternatif pertinent aux images informatives et alt="" aux images purement décoratives.',
    fixEn: 'Add concise descriptive alt text for informative images, or explicit alt="" for purely decorative graphics.',
  },
  {
    id: 'BFSG-FORM-LABEL',
    pillar: 'BFSG',
    severity: 'high',
    law: 'BFSG · EN 301 549 · WCAG 1.3.1 & 3.3.2 (A)',
    deTitle: 'Formularfelder ohne verknüpftes <label> oder aria-label',
    frTitle: 'Champs de formulaire sans <label> associé ni aria-label',
    enTitle: 'Form controls missing associated <label> or aria-label',
    fixDe: 'Jedes <input>, <select> und <textarea> über <label for="id"> oder aria-label beschriften (placeholder allein reicht nicht).',
    fixFr: 'Associez chaque champ à un <label for="id"> ou un aria-label (placeholder seul est insuffisant).',
    fixEn: 'Associate every form input/select/textarea with <label for="id"> or aria-label (placeholder alone fails WCAG).',
  },
  {
    id: 'BFSG-LINK-BTN',
    pillar: 'BFSG',
    severity: 'high',
    law: 'BFSG · EN 301 549 · WCAG 2.4.4 & 4.1.2 (A)',
    deTitle: 'Leere Buttons/Links oder unklare Linktexte („hier klicken“)',
    frTitle: 'Boutons/liens vides ou intitulés génériques (« cliquez ici »)',
    enTitle: 'Empty interactive buttons/links or non-descriptive link labels',
    fixDe: 'Icon-Buttons mit aria-label versehen (z. B. aria-label="Menü schließen") und aussagekräftige Linktexte verwenden.',
    fixFr: 'Ajoutez un aria-label sur chaque bouton icône et remplacez « cliquez ici » par un libellé explicite.',
    fixEn: 'Add aria-label to icon-only buttons/links and replace generic "click here" text with meaningful link descriptions.',
  },
  {
    id: 'BFSG-HEADINGS',
    pillar: 'BFSG',
    severity: 'medium',
    law: 'BFSG · EN 301 549 · WCAG 1.3.1 & 2.4.6 (AA)',
    deTitle: 'Fehlerhafte Überschriften-Hierarchie (fehlende H1 oder übersprungene Ebenen)',
    frTitle: 'Hiérarchie des titres incorrecte (H1 absente ou saut de niveau)',
    enTitle: 'Broken heading hierarchy (missing H1 or skipped heading levels)',
    fixDe: 'Genau eine Hauptüberschrift <h1> nutzen und Ebenen logisch gliedern (H1 → H2 → H3 ohne Sprünge).',
    fixFr: 'Placez un titre principal <h1> unique et respectez l\'ordre séquentiel H1 → H2 → H3.',
    fixEn: 'Use one primary <h1> and avoid skipping heading levels (H1 -> H2 -> H3).',
  },
  {
    id: 'BFSG-LANDMARKS',
    pillar: 'BFSG',
    severity: 'medium',
    law: 'BFSG · EN 301 549 · WCAG 2.4.1 (A)',
    deTitle: 'Fehlende <main>-Region oder Sprunglink „Zum Hauptinhalt“',
    frTitle: 'Zone <main> ou lien d\'évitement « Aller au contenu » manquant',
    enTitle: 'Missing <main> landmark or Skip-to-Content link',
    fixDe: 'Hauptinhalt in <main id="main"> kapseln und am Seitenanfang einen Tastatur-Sprunglink ergänzen.',
    fixFr: 'Encapsulez le contenu principal dans <main id="main"> et ajoutez un lien d\'évitement clavier.',
    fixEn: 'Wrap primary content in <main id="main"> and include a keyboard-accessible skip-to-content link.',
  },
  {
    id: 'BFSG-CONTRAST',
    pillar: 'BFSG',
    severity: 'high',
    law: 'BFSG · EN 301 549 · WCAG 1.4.3 (AA ≥ 4.5:1)',
    deTitle: 'Unzureichender Farbkontrast im CSS/Inline-Style (< 4,5:1)',
    frTitle: 'Contraste de couleur insuffisant détecté (< 4,5:1 WCAG AA)',
    enTitle: 'Insufficient text color contrast detected (< 4.5:1 WCAG AA)',
    fixDe: 'Text- oder Hintergrundfarbe so anpassen, dass normaler Text mindestens 4,5:1 (großer Text ≥ 3,0:1) erreicht.',
    fixFr: 'Ajustez les couleurs texte/fond pour atteindre au minimum 4,5:1 (texte normal) ou 3,0:1 (grand texte).',
    fixEn: 'Darken foreground or lighten background to meet WCAG AA contrast ratio >= 4.5:1 (>= 3.0:1 for large text).',
  },
  {
    id: 'DDG-IMPRESSUM-LINK',
    pillar: 'LEGAL',
    severity: 'high',
    law: '§ 5 DDG (ehem. § 5 TMG) · Art. 6 LCEN (FR)',
    deTitle: 'Kein sichtbarer Link zum Impressum / Mentions légales gefunden',
    frTitle: 'Aucun lien visible vers les Mentions légales / Impressum',
    enTitle: 'No visible Impressum / Legal Notice link detected',
    fixDe: 'Im globalen Footer einen maximal zwei Klicks entfernten Link „Impressum“ (DE) bzw. „Mentions légales“ (FR) verlinken.',
    fixFr: 'Ajoutez un lien « Mentions légales » accessible depuis toutes les pages en pied de page.',
    fixEn: 'Add a clearly labeled Impressum (DE) or Mentions légales (FR) link in the footer of every page.',
  },
  {
    id: 'BFSG-STATEMENT-LINK',
    pillar: 'LEGAL',
    severity: 'high',
    law: '§ 14 BFSG · Anlage 3 BFSG · EAA Art. 13',
    deTitle: 'Kein Link zur Erklärung zur Barrierefreiheit (§ 14 BFSG) gefunden',
    frTitle: 'Aucun lien vers la déclaration d\'accessibilité (EAA / RGAA)',
    enTitle: 'No link to Accessibility Statement (§ 14 BFSG / EAA) detected',
    fixDe: 'Erklärung zur Barrierefreiheit erstellen (mit unserem Generator unten) und dauerhaft im Footer verlinken.',
    fixFr: 'Publiez votre déclaration d\'accessibilité et placez le lien dans le pied de page global.',
    fixEn: 'Publish a § 14 BFSG / EAA Accessibility Statement (use the generator below) and link it in your global footer.',
  },
  {
    id: 'DDG-CONTACT-SIGNALS',
    pillar: 'LEGAL',
    severity: 'medium',
    law: '§ 5 Abs. 1 Nr. 1–2 DDG',
    deTitle: 'Impressums-/Kontaktangaben wirken unvollständig (E-Mail / Telefon / Anschrift)',
    frTitle: 'Mentions de contact légales incomplètes (e-mail / téléphone / adresse)',
    enTitle: 'Legal contact signals appear incomplete (missing email/address clues on page)',
    fixDe: 'Im Impressum vollständige Firmenbezeichnung, ladungsfähige Anschrift, E-Mail-Adresse sowie einen zweiten schnellen Kontaktweg (z. B. Telefon) angeben.',
    fixFr: 'Renseignez raison sociale, adresse postale, e-mail, téléphone et SIRET/RCS dans les mentions légales.',
    fixEn: 'Ensure your Impressum / Legal Notice includes legal entity name, street address, email, and second fast contact channel.',
  },
  {
    id: 'BFSG-MLBF-CHECK',
    pillar: 'LEGAL',
    severity: 'medium',
    law: '§ 14 & Anlage 3 BFSG (Marktüberwachungsbehörde MLBF)',
    deTitle: 'Barrierefreiheitserklärung nennt EN 301 549 / Marktüberwachung (MLBF) nicht explizit',
    frTitle: 'Déclaration d\'accessibilité sans mention EN 301 549 / autorité de recours',
    enTitle: 'Accessibility statement page does not explicitly reference EN 301 549 / MLBF authority',
    fixDe: 'In der Erklärung explizit EN 301 549 / WCAG 2.2 AA, Feedback-Kontakt und die Marktüberwachungsstelle MLBF (Magdeburg) nennen.',
    fixFr: 'Mentionnez explicitement EN 301 549 / WCAG 2.2 AA, le contact de retour et la voie de recours (Défenseur des droits / MLBF).',
    fixEn: 'Explicitly include EN 301 549 / WCAG 2.2 AA conformance level, feedback contact, and competent market surveillance authority (MLBF).',
  },
];

// ---------- WCAG 2.1/2.2 Color Contrast Math ----------

const NAMED_COLORS = {
  white: [255, 255, 255],
  black: [0, 0, 0],
  red: [255, 0, 0],
  green: [0, 128, 0],
  blue: [0, 0, 255],
  gray: [128, 128, 128],
  grey: [128, 128, 128],
  lightgray: [211, 211, 211],
  lightgrey: [211, 211, 211],
  silver: [192, 192, 192],
  yellow: [255, 255, 0],
  orange: [255, 165, 0],
  navy: [0, 0, 128],
  transparent: null,
};

export function parseCssColor(raw) {
  const s = String(raw || '').trim().toLowerCase().replace(/!important/g, '').trim();
  if (!s) return null;
  if (Object.prototype.hasOwnProperty.call(NAMED_COLORS, s)) return NAMED_COLORS[s];

  const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const h = hex[1];
    if (h.length === 3) {
      return [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16)];
    }
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  const rgb = s.match(/^rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/);
  if (rgb) {
    const alpha = rgb[4] !== undefined ? (rgb[4].endsWith('%') ? parseFloat(rgb[4]) / 100 : parseFloat(rgb[4])) : 1;
    if (alpha < 0.9) return null; // skip semi-transparent composites in static check
    return [Math.min(255, Number(rgb[1])), Math.min(255, Number(rgb[2])), Math.min(255, Number(rgb[3]))];
  }
  return null;
}

export function relativeLuminance([r, g, b]) {
  const toLin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

export function contrastRatio(rgb1, rgb2) {
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function formatContrastRatio(ratio) {
  return (Math.round(ratio * 100) / 100).toFixed(2);
}

// ---------- Lightweight Attribute & Tag Helpers ----------

function getAttr(tagHtml, attrName) {
  const re = new RegExp(`(?:^|\\s)${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tagHtml.match(re);
  if (!m) return null;
  return (m[1] ?? m[2] ?? m[3] ?? '').trim();
}

function hasAttr(tagHtml, attrName) {
  return new RegExp(`(?:^|\\s)${attrName}(?:\\s*=|\\s|>|\\/)`, 'i').test(tagHtml);
}

function stripTags(html) {
  return String(html || '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractGoogleFontFamilies(html) {
  const families = new Set();
  const matches = html.match(/https?:\/\/fonts\.googleapis\.com\/css2?\?[^"'\s)>]+/gi) || [];
  for (const url of matches) {
    const decoded = url.replace(/&amp;/g, '&');
    const famMatches = decoded.match(/family=([^&]+)/gi) || [];
    for (const fm of famMatches) {
      const raw = decodeURIComponent(fm.slice(7));
      for (const part of raw.split('|')) {
        const clean = part.split(':')[0].replace(/\+/g, ' ').trim();
        if (clean) families.add(clean);
      }
    }
  }
  return Array.from(families);
}

function detectStaticContrastIssues(html) {
  const issues = [];
  const checkDeclBlock = (label, decls) => {
    const fgMatch = decls.match(/(?:^|;|\s)color\s*:\s*([^;}{]+)/i);
    const bgMatch = decls.match(/(?:^|;|\s)background(?:-color)?\s*:\s*([^;}{]+)/i);
    if (!fgMatch || !bgMatch) return;
    const fg = parseCssColor(fgMatch[1]);
    const bg = parseCssColor(bgMatch[1]);
    if (!fg || !bg) return;
    const ratio = contrastRatio(fg, bg);
    const isLarge = /font-size\s*:\s*(?:2[4-9]|[3-9]\d)px/i.test(decls);
    const threshold = isLarge ? 3.0 : 4.5;
    if (ratio < threshold) {
      issues.push({
        target: label.slice(0, 60),
        fg: fgMatch[1].trim(),
        bg: bgMatch[1].trim(),
        ratio: Number(formatContrastRatio(ratio)),
        exactRatio: ratio,
        threshold,
      });
    }
  };

  // 1. Inline styles
  const inlineRe = /<([a-z0-9-]+)\b[^>]*\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi;
  let m;
  while ((m = inlineRe.exec(html)) !== null) {
    checkDeclBlock(`<${m[1]} style="...">`, m[2] || m[3] || '');
  }

  // 2. <style> blocks
  const styleBlockRe = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  while ((m = styleBlockRe.exec(html)) !== null) {
    const css = m[1].replace(/\/\*[\s\S]*?\*\//g, '');
    const ruleRe = /([^{}@]+)\{([^{}]+)\}/g;
    let rm;
    while ((rm = ruleRe.exec(css)) !== null) {
      const sel = rm[1].trim();
      if (sel && !sel.startsWith('@')) checkDeclBlock(sel, rm[2]);
    }
  }

  return issues.slice(0, 12);
}

// ---------- Core Audit Function ----------

export function auditHtmlDocument(rawHtml, { sourceName = 'index.html', pageUrl = '' } = {}) {
  const html = String(rawHtml || '');
  if (!html.trim()) {
    return {
      ok: false,
      sourceName,
      errorCode: 'EMPTY_HTML',
      error: 'Input HTML is empty.',
    };
  }

  const ruleMap = new Map(RULE_CATALOG.map((r) => [r.id, r]));
  const checks = [];
  const addCheck = (id, passed, detail, evidence = []) => {
    const meta = ruleMap.get(id);
    checks.push({
      id,
      pillar: meta.pillar,
      severity: meta.severity,
      law: meta.law,
      passed: Boolean(passed),
      detail,
      evidence: evidence.slice(0, 8),
    });
  };

  // Remove HTML comments before scanning active tags
  const cleanHtml = html.replace(/<!--[\s\S]*?-->/g, '');
  const visibleText = stripTags(cleanHtml);
  const lowerText = visibleText.toLowerCase();

  // ---- PILLAR 1: DSGVO / TDDDG Third-Party Leaks ----

  const gfontMatches = cleanHtml.match(/https?:\/\/fonts\.(?:googleapis|gstatic)\.com[^"'\s)>]*/gi) || [];
  const googleFontFamilies = extractGoogleFontFamilies(cleanHtml);
  addCheck(
    'DSGVO-GFONTS',
    gfontMatches.length === 0,
    gfontMatches.length === 0
      ? 'No remote Google Fonts requests detected in markup/CSS.'
      : `Found ${gfontMatches.length} remote Google Fonts reference(s)${googleFontFamilies.length ? ` (${googleFontFamilies.join(', ')})` : ''}.`,
    gfontMatches
  );

  const trackerPatterns = [
    { name: 'Google Tag Manager', re: /googletagmanager\.com\/gtm\.js/i },
    { name: 'Google Analytics / gtag', re: /(?:googletagmanager\.com\/gtag|google-analytics\.com\/(?:g\/collect|analytics\.js))/i },
    { name: 'Meta / Facebook Pixel', re: /connect\.facebook\.net\/[^"'\s]*fbevents\.js/i },
    { name: 'TikTok Pixel', re: /analytics\.tiktok\.com/i },
    { name: 'Microsoft Clarity', re: /clarity\.ms\/tag/i },
    { name: 'Hotjar', re: /static\.hotjar\.com/i },
  ];
  const unGatedTrackers = [];
  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let sm;
  while ((sm = scriptRe.exec(cleanHtml)) !== null) {
    const attrs = sm[1] || '';
    const body = sm[2] || '';
    const typeAttr = (getAttr(`<script ${attrs}>`, 'type') || '').toLowerCase();
    const isGated = typeAttr === 'text/plain' || /data-(?:cookie|consent|uc-|cmplz|borlabs)/i.test(attrs);
    if (isGated) continue;
    const blob = `${attrs}\n${body}`;
    for (const tp of trackerPatterns) {
      if (tp.re.test(blob)) unGatedTrackers.push(tp.name);
    }
  }
  const uniqueTrackers = Array.from(new Set(unGatedTrackers));
  addCheck(
    'DSGVO-ANALYTICS',
    uniqueTrackers.length === 0,
    uniqueTrackers.length === 0
      ? 'No un-gated third-party analytics/marketing scripts detected.'
      : `Un-gated tracker(s) firing before consent: ${uniqueTrackers.join(', ')}.`,
    uniqueTrackers
  );

  const embedPatterns = [
    { name: 'YouTube (standard domain, not nocookie)', re: /https?:\/\/(?:www\.)?youtube\.com\/embed\//i },
    { name: 'Google Maps Embed', re: /https?:\/\/(?:www\.)?(?:google\.com\/maps\/embed|maps\.googleapis\.com)/i },
    { name: 'Vimeo Player', re: /https?:\/\/player\.vimeo\.com\//i },
    { name: 'Adobe Typekit Fonts', re: /https?:\/\/use\.typekit\.net\//i },
    { name: 'External CDN (jsDelivr/cdnjs/unpkg)', re: /https?:\/\/(?:cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)\//i },
  ];
  const embedHits = [];
  for (const ep of embedPatterns) {
    if (ep.re.test(cleanHtml)) embedHits.push(ep.name);
  }
  addCheck(
    'DSGVO-EMBEDS',
    embedHits.length === 0,
    embedHits.length === 0
      ? 'No external embeds or US CDN asset leaks detected.'
      : `External third-party embed/CDN detected: ${embedHits.join(', ')}.`,
    embedHits
  );

  const anchorTags = [];
  const aRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let am;
  while ((am = aRe.exec(cleanHtml)) !== null) {
    anchorTags.push({
      raw: am[0],
      attrs: am[1] || '',
      href: getAttr(`<a ${am[1]}>`, 'href') || '',
      ariaLabel: getAttr(`<a ${am[1]}>`, 'aria-label') || '',
      text: stripTags(am[2] || ''),
    });
  }

  const hasPrivacyLink = anchorTags.some((a) =>
    /datenschutz|privacy|confidentialit[eé]|vie-privee|rgpd|dsgvo/i.test(`${a.text} ${a.href} ${a.ariaLabel}`)
  );
  addCheck(
    'DSGVO-PRIVACY-LINK',
    hasPrivacyLink,
    hasPrivacyLink
      ? 'Visible Privacy Policy / Datenschutzerklärung link found.'
      : 'No Privacy Policy / Datenschutzerklärung link found in anchors.'
  );

  const hasAcceptAll = /(?:alle akzeptieren|accept all|tout accepter|zustimmen)/i.test(lowerText);
  const hasRejectOpt = /(?:ablehnen|nur notwendige|reject|decline|refuser|continuer sans accepter|einstellungen|param[eè]tres)/i.test(lowerText);
  const cookieDarkFlag = hasAcceptAll && !hasRejectOpt;
  addCheck(
    'DSGVO-COOKIE-DARK',
    !cookieDarkFlag,
    cookieDarkFlag
      ? 'Detected "Accept all" consent wording without an equivalent visible Reject / Essential-only option.'
      : 'No asymmetric cookie-banner dark pattern clue detected.'
  );

  // ---- PILLAR 2: BFSG / EN 301 549 / WCAG 2.2 AA ----

  const htmlTagMatch = cleanHtml.match(/<html\b[^>]*>/i);
  const langVal = htmlTagMatch ? getAttr(htmlTagMatch[0], 'lang') : null;
  const langValid = Boolean(langVal && /^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(langVal));
  addCheck(
    'BFSG-LANG',
    langValid,
    langValid ? `Valid root language attribute lang="${langVal}".` : 'Missing or invalid <html lang="..."> attribute.'
  );

  const titleMatch = cleanHtml.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? stripTags(titleMatch[1]) : '';
  addCheck(
    'BFSG-TITLE',
    titleText.length >= 3,
    titleText.length >= 3 ? `Document <title> present ("${titleText.slice(0, 60)}").` : 'Missing or empty <title> element.'
  );

  const viewportMatch = cleanHtml.match(/<meta\b[^>]*name\s*=\s*["']?viewport["']?[^>]*>/i);
  const vpContent = viewportMatch ? (getAttr(viewportMatch[0], 'content') || '') : '';
  const blocksZoom = /user-scalable\s*=\s*(?:no|0)/i.test(vpContent) ||
    (() => {
      const mx = vpContent.match(/maximum-scale\s*=\s*([0-9.]+)/i);
      return mx ? parseFloat(mx[1]) < 2 : false;
    })();
  addCheck(
    'BFSG-VIEWPORT',
    !blocksZoom,
    blocksZoom
      ? `Viewport blocks 200% user zoom: "${vpContent}".`
      : 'Viewport allows zoom (WCAG 1.4.4 resize compliant).'
  );

  const missingAltImgs = [];
  const imgRe = /<img\b[^>]*>/gi;
  let im;
  while ((im = imgRe.exec(cleanHtml)) !== null) {
    const tag = im[0];
    if (!hasAttr(tag, 'alt') && getAttr(tag, 'role') !== 'presentation' && getAttr(tag, 'aria-hidden') !== 'true') {
      missingAltImgs.push(tag.slice(0, 90));
    }
  }
  addCheck(
    'BFSG-ALT',
    missingAltImgs.length === 0,
    missingAltImgs.length === 0
      ? 'All <img> elements include an alt attribute.'
      : `${missingAltImgs.length} <img> element(s) missing alt attribute.`,
    missingAltImgs
  );

  const labelForIds = new Set();
  const labelRe = /<label\b([^>]*)>([\s\S]*?)<\/label>/gi;
  let lm;
  const wrappedLabelBodies = [];
  while ((lm = labelRe.exec(cleanHtml)) !== null) {
    const f = getAttr(`<label ${lm[1]}>`, 'for');
    if (f) labelForIds.add(f);
    wrappedLabelBodies.push(lm[2] || '');
  }
  const wrappedHtml = wrappedLabelBodies.join('\n');

  const unlabeledInputs = [];
  const fieldRe = /<(input|select|textarea)\b[^>]*>/gi;
  let fm;
  while ((fm = fieldRe.exec(cleanHtml)) !== null) {
    const tag = fm[0];
    const fieldType = (getAttr(tag, 'type') || '').toLowerCase();
    if (['hidden', 'submit', 'button', 'reset', 'image'].includes(fieldType)) continue;
    const id = getAttr(tag, 'id');
    const aria = getAttr(tag, 'aria-label') || getAttr(tag, 'aria-labelledby') || getAttr(tag, 'title');
    const isLinked = Boolean((id && labelForIds.has(id)) || aria || wrappedHtml.includes(tag));
    if (!isLinked) unlabeledInputs.push(tag.slice(0, 90));
  }
  addCheck(
    'BFSG-FORM-LABEL',
    unlabeledInputs.length === 0,
    unlabeledInputs.length === 0
      ? 'All form inputs/selects/textareas have accessible labels.'
      : `${unlabeledInputs.length} form control(s) missing <label> or aria-label.`,
    unlabeledInputs
  );

  const badInteractive = [];
  const genericLinkWords = /^(?:click here|here|hier klicken|hier|mehr|more|read more|cliquez ici|ici|voir plus)$/i;
  for (const a of anchorTags) {
    const hasImgAlt = /<img\b[^>]*\balt\s*=\s*["'][^"']+["']/i.test(a.raw);
    const name = (a.text || a.ariaLabel || '').trim();
    if (!name && !hasImgAlt) badInteractive.push(`Empty link: ${a.raw.slice(0, 80)}`);
    else if (genericLinkWords.test(name)) badInteractive.push(`Ambiguous link text "${name}"`);
  }
  const btnRe = /<button\b([^>]*)>([\s\S]*?)<\/button>/gi;
  let bm;
  while ((bm = btnRe.exec(cleanHtml)) !== null) {
    const txt = stripTags(bm[2] || '');
    const aria = getAttr(`<button ${bm[1]}>`, 'aria-label') || getAttr(`<button ${bm[1]}>`, 'aria-labelledby');
    const hasImgAlt = /<img\b[^>]*\balt\s*=\s*["'][^"']+["']/i.test(bm[2] || '');
    if (!txt && !aria && !hasImgAlt) badInteractive.push(`Empty button: ${bm[0].slice(0, 80)}`);
  }
  addCheck(
    'BFSG-LINK-BTN',
    badInteractive.length === 0,
    badInteractive.length === 0
      ? 'All buttons and links have accessible names.'
      : `${badInteractive.length} empty or non-descriptive button/link element(s).`,
    badInteractive
  );

  const headingLevels = [];
  const hRe = /<h([1-6])\b[^>]*>/gi;
  let hm;
  while ((hm = hRe.exec(cleanHtml)) !== null) headingLevels.push(Number(hm[1]));
  const h1Count = headingLevels.filter((x) => x === 1).length;
  const skips = [];
  for (let i = 1; i < headingLevels.length; i++) {
    if (headingLevels[i] - headingLevels[i - 1] > 1) {
      skips.push(`H${headingLevels[i - 1]} -> H${headingLevels[i]}`);
    }
  }
  const headingsOk = h1Count === 1 && skips.length === 0;
  addCheck(
    'BFSG-HEADINGS',
    headingsOk,
    headingsOk
      ? `Heading structure clean (1x H1, ${headingLevels.length} total headings, no skipped levels).`
      : `Heading issue: H1 count=${h1Count}${skips.length ? `, skipped levels: ${skips.join(', ')}` : ''}.`,
    skips
  );

  const hasMain = /<main\b/i.test(cleanHtml) || /role\s*=\s*["']main["']/i.test(cleanHtml);
  const hasSkipLink = anchorTags.some((a) =>
    /^#(?:main|content|inhalt|contenu)/i.test(a.href) || /skip to|zum hauptinhalt|aller au contenu/i.test(a.text)
  );
  addCheck(
    'BFSG-LANDMARKS',
    hasMain && hasSkipLink,
    hasMain && hasSkipLink
      ? '<main> landmark and skip-to-content link present.'
      : `Missing ${[!hasMain ? '<main> landmark' : '', !hasSkipLink ? 'skip-to-content link' : ''].filter(Boolean).join(' and ')}.`
  );

  const contrastIssues = detectStaticContrastIssues(cleanHtml);
  addCheck(
    'BFSG-CONTRAST',
    contrastIssues.length === 0,
    contrastIssues.length === 0
      ? 'No static CSS/inline contrast failures (< 4.5:1) detected.'
      : `${contrastIssues.length} low-contrast style declaration(s) detected below WCAG AA threshold.`,
    contrastIssues.map((c) => `${c.target}: ${c.fg} on ${c.bg} = ${c.ratio}:1 (need >= ${c.threshold}:1)`)
  );

  // ---- PILLAR 3: §5 DDG Impressum & §14 BFSG Legal Disclosures ----

  const hasImpressumLink = anchorTags.some((a) =>
    /impressum|mentions[\s-]*l[eé]gales|legal[\s-]*notice/i.test(`${a.text} ${a.href} ${a.ariaLabel}`)
  ) || /\bimpressum\b/i.test(titleText);
  addCheck(
    'DDG-IMPRESSUM-LINK',
    hasImpressumLink,
    hasImpressumLink
      ? 'Impressum / Mentions légales link or page detected.'
      : 'No Impressum (§ 5 DDG) or Mentions légales link found.'
  );

  const hasBfsgLink = anchorTags.some((a) =>
    /barrierefreiheit|accessibility|accessibilit[eé]|bfsg/i.test(`${a.text} ${a.href} ${a.ariaLabel}`)
  ) || /barrierefreiheit|accessibilit[eé]|accessibility statement/i.test(titleText);
  addCheck(
    'BFSG-STATEMENT-LINK',
    hasBfsgLink,
    hasBfsgLink
      ? 'Accessibility Statement (§ 14 BFSG / EAA) link or page detected.'
      : 'No § 14 BFSG / Accessibility Statement link found.'
  );

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(cleanHtml);
  const hasPhoneOrAddress = /(?:\+\d{1,3}[\s.-]?\d{2,}|tel:|straße|strasse|weg|platz|rue|avenue|\b\d{5}\b)/i.test(visibleText);
  addCheck(
    'DDG-CONTACT-SIGNALS',
    hasEmail || hasPhoneOrAddress,
    hasEmail || hasPhoneOrAddress
      ? 'Contact disclosure signals (email/phone/postal clue) detected.'
      : 'No direct contact email/phone/postal disclosure detected on this page.'
  );

  const h1Match = cleanHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const pageHeaderBlob = `${titleText} ${h1Match ? stripTags(h1Match[1]) : ''}`.toLowerCase();
  const isStatementPage = /erklärung zur barrierefreiheit|barrierefreiheitserklärung|déclaration d'accessibilité|accessibility statement/i.test(pageHeaderBlob);
  const mentionsStandardAndAuthority = /(?:en\s*301\s*549|wcag\s*2\.[12])/i.test(lowerText) &&
    /(?:mlbf|marktüberwachungsstelle|schlichtungsstelle|défenseur des droits|enforcement|surveillance)/i.test(lowerText);
  addCheck(
    'BFSG-MLBF-CHECK',
    !isStatementPage || mentionsStandardAndAuthority,
    !isStatementPage
      ? 'Not an Accessibility Statement page (checked link presence via BFSG-STATEMENT-LINK).'
      : (mentionsStandardAndAuthority
        ? 'Accessibility Statement references EN 301 549/WCAG and competent enforcement authority (MLBF).'
        : 'Accessibility Statement page is missing explicit EN 301 549/WCAG 2.2 or MLBF authority reference.')
  );

  // ---- Scoring (Weighted 0–100 across pillars) ----

  function pillarScore(pillar) {
    const sub = checks.filter((c) => c.pillar === pillar);
    if (!sub.length) return 100;
    let maxW = 0;
    let earnedW = 0;
    for (const c of sub) {
      const w = c.severity === 'high' ? 3 : 1.5;
      maxW += w;
      if (c.passed) earnedW += w;
    }
    return Math.round((earnedW / maxW) * 100);
  }

  const scores = {
    bfsg: pillarScore('BFSG'),
    dsgvo: pillarScore('DSGVO'),
    legal: pillarScore('LEGAL'),
  };
  scores.overall = Math.round(scores.bfsg * 0.45 + scores.dsgvo * 0.35 + scores.legal * 0.20);

  const failedHigh = checks.filter((c) => !c.passed && c.severity === 'high').length;
  const failedMedium = checks.filter((c) => !c.passed && c.severity === 'medium').length;
  const status = failedHigh > 0 ? 'FAIL' : failedMedium > 0 ? 'WARN' : 'PASS';

  return {
    ok: true,
    sourceName,
    pageUrl,
    status,
    scores,
    summary: {
      totalRules: checks.length,
      passed: checks.filter((c) => c.passed).length,
      failedHigh,
      failedMedium,
      googleFontFamilies,
      unGatedTrackers: uniqueTrackers,
      externalEmbeds: embedHits,
    },
    checks,
  };
}

// ---------- Formula-Safe CSV Exporter ----------

export function sanitizeCsvCell(val) {
  const s = String(val ?? '');
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
}

export function toCsvRow(cells, sep = ';') {
  return cells
    .map((cell) => {
      const s = sanitizeCsvCell(cell);
      if (s.includes(sep) || s.includes('"') || s.includes('\n') || s.includes('\r')) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    })
    .join(sep);
}

export function exportAuditSummaryCsv(reports, { sep = ';' } = {}) {
  const headers = [
    'Source', 'Status', 'Overall_Score', 'BFSG_Score', 'DSGVO_Score', 'Legal_Score',
    'High_Risks', 'Medium_Risks', 'Google_Fonts', 'Ungated_Trackers', 'Failed_Rule_IDs',
  ];
  const rows = [toCsvRow(headers, sep)];
  for (const r of reports) {
    if (!r || !r.ok) {
      rows.push(toCsvRow([r?.sourceName || 'unknown', 'ERROR', 0, 0, 0, 0, 1, 0, '', '', r?.errorCode || 'ERROR'], sep));
      continue;
    }
    const failedIds = r.checks.filter((c) => !c.passed).map((c) => c.id).join(' | ');
    rows.push(
      toCsvRow(
        [
          r.sourceName,
          r.status,
          r.scores.overall,
          r.scores.bfsg,
          r.scores.dsgvo,
          r.scores.legal,
          r.summary.failedHigh,
          r.summary.failedMedium,
          r.summary.googleFontFamilies.join(', '),
          r.summary.unGatedTrackers.join(', '),
          failedIds,
        ],
        sep
      )
    );
  }
  return '\uFEFF' + rows.join('\r\n') + '\r\n';
}

export function exportAuditIssuesCsv(reports, { sep = ';' } = {}) {
  const headers = ['Source', 'Rule_ID', 'Pillar', 'Severity', 'Law_Ref', 'Detail', 'Evidence'];
  const rows = [toCsvRow(headers, sep)];
  for (const r of reports) {
    if (!r || !r.ok) continue;
    for (const c of r.checks.filter((x) => !x.passed)) {
      rows.push(
        toCsvRow(
          [r.sourceName, c.id, c.pillar, c.severity.toUpperCase(), c.law, c.detail, (c.evidence || []).join(' | ')],
          sep
        )
      );
    }
  }
  return '\uFEFF' + rows.join('\r\n') + '\r\n';
}
