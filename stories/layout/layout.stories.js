import { block, describe, modifier } from '../helpers.js';

export default {
  title: 'Layout/Primitives',
  parameters: describe('Small classes that handle spacing and width, so components do not need margins.'),
};

const boxes = (...labels) =>
  labels.map((label) => `  <div class="docs-box">${label}</div>`).join('\n');

export const Stack = {
  args: { gap: '' },
  argTypes: { gap: modifier('default', ['sm', 'lg', 'xl'], 'Space between items') },
  render: ({ gap }) => `<div class="${block('ds-stack', gap)}">
${boxes('One', 'Two', 'Three')}
</div>`,
};

export const Cluster = {
  args: { between: false },
  argTypes: { between: { description: 'Push items to both ends' } },
  render: ({ between }) => `<div class="${block('ds-cluster', between && 'between')}">
${boxes('One', 'Two')}
</div>`,
};

export const Grid = {
  args: { min: 12 },
  argTypes: {
    min: { description: 'Minimum column width in rem', control: { type: 'range', min: 6, max: 30 } },
  },
  render: ({ min }) => `<div class="ds-grid" style="--ds-grid-min: ${Number(min)}rem">
${boxes('One', 'Two', 'Three', 'Four')}
</div>`,
};

export const Container = {
  args: { width: '' },
  argTypes: { width: modifier('page', ['prose'], 'Page width or reading width') },
  parameters: { layout: 'fullscreen' },
  render: ({ width }) => `<div class="${block('ds-container', width)}">
${boxes('Centered, with a gutter on small screens')}
</div>`,
};

export const Shell = {
  parameters: { layout: 'fullscreen' },
  render: () => `<div class="ds-shell">
  <aside class="ds-shell__sidebar">Sidebar</aside>
  <main class="ds-shell__main">
    <div class="ds-container ds-container--prose">Main content</div>
  </main>
</div>`,
};

export const VisuallyHidden = {
  render: () => `<p>
  The next sentence is only for screen readers.
  <span class="ds-visually-hidden">Hello from the hidden text.</span>
</p>`,
};
