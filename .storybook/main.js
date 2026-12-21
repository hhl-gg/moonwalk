/** @type {import('@storybook/html-vite').StorybookConfig} */
export default {
  framework: '@storybook/html-vite',
  stories: ['../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  storySorts: [{ order: ['Foundations', ['Colors', 'Typography'], 'Layout', 'Components'] }],
  core: { disableTelemetry: true },
};
