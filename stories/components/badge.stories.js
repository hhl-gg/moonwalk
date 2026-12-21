import { block, describe, modifier, text, tones } from '../helpers.js';

const badge = ({ label, tone }) => `<span class="${block('ds-badge', tone)}">${text(label)}</span>`;

export default {
  title: 'Components/Badge',
  parameters: describe('A short label for status or category.'),
  args: { label: 'Free', tone: '' },
  argTypes: { tone: modifier('neutral', tones, 'Status') },
  render: badge,
};

export const Playground = {};

export const Tones = {
  parameters: { controls: { disable: true } },
  render: () => `<div class="ds-cluster">
  ${['', ...tones].map((tone) => badge({ tone, label: tone || 'neutral' })).join('\n  ')}
</div>`,
};
