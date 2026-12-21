import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/svelte-vite';
import { addons } from 'storybook/preview-api';
import '../src/index.scss';
import { formatHtml } from './format-html.js';
import './preview.css';

// Light until a story sets its theme, so a dark system never shows through.
document.documentElement.dataset.theme = 'light';

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  tags: ['autodocs'],
  globalTypes: {
    colorTheme: {
      description: 'Design system theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light theme', icon: 'sun' },
          { value: 'dark', title: 'Dark theme', icon: 'moon' },
        ],
      },
    },
  },
  initialGlobals: { colorTheme: 'light' },
  decorators: [
    (story, { globals, id, viewMode, canvasElement }) => {
      document.documentElement.dataset.theme = globals.colorTheme === 'dark' ? 'dark' : 'light';

      // Feed the HTML panel. Portals and state changes are left out on purpose.
      if (viewMode === 'story') {
        setTimeout(() => {
          addons.getChannel().emit('moonwalk/html', { id, html: formatHtml(canvasElement) });
        }, 100);
      }
      return story();
    },
  ],
  parameters: {
    // The page background comes from the theme.
    backgrounds: { disable: true },
    controls: { expanded: true },
    docs: { codePanel: true },
    a11y: {
      // Off by default in axe, but part of WCAG 2.2 AA.
      config: { rules: [{ id: 'target-size', enabled: true }] },
    },
  },
});
