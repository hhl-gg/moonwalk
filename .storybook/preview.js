import '../src/index.scss';
import './preview.css';

/** @type {import('@storybook/html-vite').Preview} */
export default {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Design system theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'system', title: 'System theme', icon: 'browser' },
          { value: 'light', title: 'Light theme', icon: 'sun' },
          { value: 'dark', title: 'Dark theme', icon: 'moon' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'system' },
  decorators: [
    (story, { globals }) => {
      const root = document.documentElement;
      if (globals.theme === 'system') delete root.dataset.theme;
      else root.dataset.theme = globals.theme;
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
};
