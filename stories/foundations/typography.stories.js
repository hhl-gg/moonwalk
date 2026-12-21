import { reference } from '../helpers.js';
import { rows, tokens } from '../tokens.js';

export default { title: 'Foundations/Typography' };

const sample = (property) => (name) =>
  `<span style="${property}: var(${name})">The quick brown fox</span>`;

export const Headings = {
  render: () => `<div class="ds-stack">
  <h1>Heading 1</h1>
  <h2>Heading 2</h2>
  <h3>Heading 3</h3>
  <h4>Heading 4</h4>
  <h5>Heading 5</h5>
  <h6>Heading 6</h6>
</div>`,
};

export const Text = {
  render: () => `<div class="ds-stack">
  <p>Body text with <a href="#link">a link</a>.</p>
  <p style="color: var(--ds-color-text-secondary)">Secondary text</p>
  <p style="color: var(--ds-color-text-muted)">Muted text</p>
</div>`,
};

export const CodeAndKeys = {
  render: () => `<div class="ds-stack">
  <p>Run <code>npm run build</code>, or press <kbd>Ctrl</kbd> + <kbd>N</kbd>.</p>
  <pre tabindex="0"><code>@use 'design-system/tools' as ds;</code></pre>
</div>`,
};

export const Divider = {
  render: () => `<div class="ds-stack">
  <p>Above</p>
  <hr />
  <p>Below</p>
</div>`,
};

export const Families = {
  parameters: reference,
  render: () => rows(tokens('font'), sample('font-family')),
};
export const Sizes = {
  parameters: reference,
  render: () => rows(tokens('text'), sample('font-size')),
};
export const Weights = {
  parameters: reference,
  render: () => rows(tokens('weight'), sample('font-weight')),
};
export const LetterSpacing = {
  parameters: reference,
  render: () => rows(tokens('tracking'), sample('letter-spacing')),
};
