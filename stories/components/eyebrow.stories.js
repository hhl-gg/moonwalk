import { describe, text } from '../helpers.js';

export default {
  title: 'Components/Eyebrow',
  parameters: describe('A small label above a heading or a group of content.'),
  args: { label: 'In this guide', heading: 'Create your first page' },
  render: ({ label, heading }) => `<div class="ds-stack ds-stack--sm">
  <p class="ds-eyebrow">${text(label)}</p>
  <h2>${text(heading)}</h2>
</div>`,
};

export const Playground = {};
