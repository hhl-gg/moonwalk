import { block, describe, modifier, text, tones } from '../helpers.js';

const card = ({ title, body, variant, footer, theme }) => `<article class="${block('ds-card', variant)}"${
  theme ? ` data-theme="${theme}"` : ''
}>
  <h3 class="ds-card__title">${text(title)}</h3>
  <p>${text(body)}</p>${
    footer
      ? `
  <div class="ds-card__footer">
    <button class="ds-button ds-button--primary ds-button--sm" type="button">Save</button>
    <button class="ds-button ds-button--ghost ds-button--sm" type="button">Cancel</button>
  </div>`
      : ''
  }
</article>`;

export default {
  title: 'Components/Card',
  parameters: describe('Groups related content. For a message about status, use a callout.'),
  args: { title: 'Card title', body: 'Groups related content.', variant: '', footer: true },
  argTypes: {
    variant: modifier('default', ['muted', 'raised', ...tones], 'Surface style'),
    footer: { description: 'Show actions' },
    theme: { table: { disable: true } },
  },
  render: card,
};

export const Playground = {};

export const Variants = {
  parameters: { controls: { disable: true } },
  render: () => `<div class="ds-grid">
${['', 'muted', 'raised', ...tones]
  .map((variant) => card({ title: variant || 'default', body: 'Groups related content.', variant }))
  .join('\n')}
</div>`,
};

export const ForcedTheme = {
  args: { title: 'Always dark', body: 'Set data-theme on any element.', theme: 'dark' },
};
