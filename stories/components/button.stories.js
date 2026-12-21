import { block, describe, modifier, text } from '../helpers.js';

const variants = ['primary', 'ghost', 'danger'];

const button = ({ label, variant, size, disabled }) =>
  `<button class="${block('ds-button', variant, size)}" type="button"${disabled ? ' disabled' : ''}>${text(label)}</button>`;

const cluster = (items) => `<div class="ds-cluster">
  ${items.map(button).join('\n  ')}
</div>`;

export default {
  title: 'Components/Button',
  parameters: describe('Use one primary button per view. Keep danger for actions that destroy something.'),
  args: { label: 'Save', variant: 'primary', size: '', disabled: false },
  argTypes: {
    variant: modifier('secondary', variants, 'Visual weight'),
    size: modifier('md', ['sm', 'lg'], 'Height: 28, 36 or 44px'),
  },
  render: button,
};

export const Playground = {};

export const Variants = {
  render: (args) =>
    cluster([
      { ...args, variant: 'primary', label: 'Primary' },
      { ...args, variant: '', label: 'Secondary' },
      { ...args, variant: 'ghost', label: 'Ghost' },
      { ...args, variant: 'danger', label: 'Danger' },
    ]),
  argTypes: { variant: { control: false }, label: { control: false } },
};

export const Disabled = { ...Variants, args: { disabled: true } };

export const Sizes = {
  render: (args) =>
    cluster([
      { ...args, size: 'sm', label: 'Small' },
      { ...args, size: '', label: 'Medium' },
      { ...args, size: 'lg', label: 'Large' },
    ]),
  argTypes: { size: { control: false }, label: { control: false } },
};

export const Link = {
  args: { label: 'Open settings', variant: '' },
  argTypes: { disabled: { control: false } },
  render: ({ label, variant, size }) =>
    `<a class="${block('ds-button', variant, size)}" href="#settings">${text(label)}</a>`,
};
