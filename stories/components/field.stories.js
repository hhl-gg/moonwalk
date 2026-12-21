import { describe, text } from '../helpers.js';

const field = ({ id, label, type, value, placeholder, hint, error, disabled }) => {
  const attributes = [
    `class="ds-input" id="${id}" type="${type}"`,
    value && `value="${text(value)}"`,
    placeholder && `placeholder="${text(placeholder)}"`,
    error && 'aria-invalid="true"',
    (error || hint) && `aria-describedby="${id}-note"`,
    disabled && 'disabled',
  ].filter(Boolean);
  const note = error
    ? `\n  <p class="ds-field__error" id="${id}-note">${text(error)}</p>`
    : hint
      ? `\n  <p class="ds-field__hint" id="${id}-note">${text(hint)}</p>`
      : '';

  return `<div class="ds-field">
  <label class="ds-field__label" for="${id}">${text(label)}</label>
  <input ${attributes.join(' ')} />${note}
</div>`;
};

export default {
  title: 'Components/Field and input',
  parameters: describe(
    'Every input needs a visible label. Link the hint or error to it with `aria-describedby`.',
  ),
  args: {
    id: 'name',
    label: 'Name',
    type: 'text',
    value: '',
    placeholder: 'Ada Lovelace',
    hint: 'As shown on your profile.',
    error: '',
    disabled: false,
  },
  argTypes: {
    id: { table: { disable: true } },
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'search'] },
    error: { description: 'Replaces the hint and marks the input as invalid' },
  },
  render: field,
};

export const Playground = {};

export const Invalid = {
  args: {
    id: 'email',
    label: 'Email',
    type: 'email',
    value: 'ada@',
    error: 'Enter a complete email address.',
  },
};

export const Disabled = {
  args: { id: 'plan', label: 'Plan', value: 'Free', hint: '', disabled: true },
};
