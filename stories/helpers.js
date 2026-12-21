const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

/** Escape text typed into a control. */
export const text = (value) => String(value ?? '').replace(/[&<>"]/g, (char) => entities[char]);

/** Build a class attribute value: block('ds-button', 'primary', 'sm'). Empty modifiers are skipped. */
export const block = (name, ...modifiers) =>
  [name, ...modifiers.filter(Boolean).map((modifier) => `${name}--${modifier}`)].join(' ');

export const tones = ['info', 'success', 'warning', 'danger'];

/** Select control where `none` is the name of the default, which has no modifier class. */
export const modifier = (none, options, description) => ({
  description,
  options: ['', ...options],
  control: { type: 'select', labels: { '': none } },
});

/** For pages that show tokens rather than markup to copy. */
export const reference = {
  controls: { disable: true },
  docs: { codePanel: false, canvas: { sourceState: 'none' } },
};

export const describe = (component) => ({ docs: { description: { component } } });
