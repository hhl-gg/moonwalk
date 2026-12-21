/**
 * Read design tokens from the loaded stylesheet, so token pages always match the SCSS.
 * Returns the custom properties declared on :root, in source order.
 */
export function tokens(...prefixes) {
  const names = new Set();
  const visit = (rules) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        if (!rule.selectorText.includes(':root')) continue;
        for (const name of rule.style) names.add(name);
      } else if (rule instanceof CSSLayerBlockRule) {
        visit(rule.cssRules);
      }
    }
  };
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules);
    } catch {
      // Stylesheets from another origin cannot be read.
    }
  }

  const root = getComputedStyle(document.documentElement);
  return [...names]
    .filter((name) => prefixes.some((prefix) => name.startsWith(`--ds-${prefix}-`)))
    .map((name) => ({ name, value: root.getPropertyValue(name).trim() }));
}
