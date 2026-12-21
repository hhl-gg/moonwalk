import { describe, reference } from '../helpers.js';
import { tokens } from '../tokens.js';

export default {
  title: 'Foundations/Colors',
  parameters: {
    ...reference,
    docs: {
      ...reference.docs,
      ...describe(
        'Components use the semantic colors, which adapt to the theme. The palette is raw material for themes only.',
      ).docs,
    },
  },
};

const swatches = (list, showValue) =>
  `<div class="ds-grid" style="--ds-grid-min: 17rem">${list
    .map(
      ({ name, value }) => `<div class="ds-stack ds-stack--sm">
        <div class="docs-swatch" style="background: var(${name})"></div>
        <div><code>${name}</code>${showValue ? `<br /><small>${value}</small>` : ''}</div>
      </div>`,
    )
    .join('')}</div>`;

export const Semantic = { render: () => swatches(tokens('color'), false) };
export const Palette = { render: () => swatches(tokens('palette'), true) };
