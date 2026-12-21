import { reference } from '../helpers.js';
import { rows, tokens } from '../tokens.js';

export default { title: 'Foundations/Space and shape', parameters: reference };

const bar = (name) => `<div class="docs-bar" style="width: var(${name})"></div>`;
const tile = (property) => (name) =>
  `<div class="docs-tile" style="${property}: var(${name})"></div>`;

export const Spacing = { render: () => rows(tokens('space'), bar) };
export const Sizes = { render: () => rows(tokens('size'), bar) };
export const Radius = { render: () => rows(tokens('radius'), tile('border-radius')) };
export const Shadows = {
  render: () => rows(tokens('shadow'), tile('border: 0; border-radius: var(--ds-radius-lg); box-shadow')),
};
export const Motion = { render: () => rows(tokens('duration', 'ease'), () => '') };
export const LayerOrder = {
  name: 'Z-index',
  render: () => rows(tokens('z'), () => ''),
};
