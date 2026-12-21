const voidTags = new Set(['br', 'hr', 'img', 'input', 'link', 'meta', 'source', 'wbr', 'path', 'circle']);
const booleans = new Set(['checked', 'disabled', 'hidden', 'inert', 'multiple', 'open', 'required', 'selected']);
const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const openTag = (element) => {
  const attributes = [...element.attributes].map(({ name, value }) =>
    booleans.has(name) ? ` ${name}` : ` ${name}="${escape(value).replace(/"/g, '&quot;')}"`,
  );
  return `<${element.localName}${attributes.join('')}`;
};

function lines(node, indent) {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.data.replace(/\s+/g, ' ').trim();
    return text ? [indent + escape(text)] : [];
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return [];
  if (voidTags.has(node.localName)) return [`${indent}${openTag(node)} />`];

  const close = `</${node.localName}>`;
  const children = [...node.childNodes].filter((child) => child.nodeType !== Node.COMMENT_NODE);
  if (node.localName === 'pre' || !children.some((child) => child.nodeType === Node.ELEMENT_NODE)) {
    const text = node.localName === 'pre' ? node.innerHTML : escape(node.textContent.trim());
    return [`${indent}${openTag(node)}>${text}${close}`];
  }
  return [
    `${indent}${openTag(node)}>`,
    ...children.flatMap((child) => lines(child, `${indent}  `)),
    indent + close,
  ];
}

/** Readable HTML of the rendered story, without Svelte's comment markers. */
export const formatHtml = (root) => [...root.childNodes].flatMap((node) => lines(node, '')).join('\n');
