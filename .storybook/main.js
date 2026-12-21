import { defineMain } from '@storybook/svelte-vite/node';

export default defineMain({
  framework: '@storybook/svelte-vite',
  stories: ['../stories/**/*.stories.svelte'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  storySorts: [{ order: ['Foundations', ['Colors', 'Typography'], 'Layout', 'Components', 'Examples'] }],
  core: { disableTelemetry: true },
});
