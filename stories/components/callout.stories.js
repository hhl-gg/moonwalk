import { block, describe, modifier, text, tones } from '../helpers.js';

const icon = `<svg class="ds-callout__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
    <circle cx="10" cy="10" r="7.25" />
    <path d="M10 9.5v4M10 6.5v.01" />
  </svg>`;

const callout = ({ title, body, tone, showIcon, action }) => `<div class="${block('ds-callout', tone)}">${
  showIcon ? `\n  ${icon}` : ''
}
  <div class="ds-callout__body">${title ? `\n    <p class="ds-callout__title">${text(title)}</p>` : ''}
    <p>${text(body)}</p>${
      action
        ? `\n    <button class="ds-button ds-button--primary ds-button--sm ds-callout__action" type="button">${text(action)}</button>`
        : ''
    }
  </div>
</div>`;

export default {
  title: 'Components/Callout',
  parameters: describe(
    'A message that stands out from the text around it. Say what it means in words; color alone is not enough.',
  ),
  args: {
    title: 'Try it on your own page',
    body: 'Icon, title and action are all optional.',
    tone: '',
    showIcon: true,
    action: 'Get started',
  },
  argTypes: { tone: modifier('neutral', tones, 'Status') },
  render: callout,
};

export const Playground = {};

export const Tones = {
  parameters: { controls: { disable: true } },
  render: () => `<div class="ds-stack">
${[
  { tone: 'info', title: 'Information', body: 'Changes are saved as you type.' },
  { tone: 'success', title: 'Published', body: 'Your page is now live.' },
  { tone: 'warning', title: 'Unsaved changes', body: 'Leaving now discards your edits.' },
  { tone: 'danger', title: 'Upload failed', body: 'Check your connection and try again.' },
]
  .map((args) => callout({ ...args, showIcon: true }))
  .join('\n')}
</div>`,
};
