import { createElement as h, useState } from 'react';
import { AddonPanel, SyntaxHighlighter } from 'storybook/internal/components';
import { addons, types, useChannel, useStorybookState } from 'storybook/manager-api';
import { themes } from 'storybook/theming';

// Storybook's own interface stays light too, whatever the system theme is.
addons.setConfig({ theme: themes.light });

// Shows the rendered markup, for projects that use Moonwalk without Svelte.
function HtmlPanel({ active }) {
  const { storyId } = useStorybookState();
  const [rendered, setRendered] = useState({});
  useChannel({ 'moonwalk/html': setRendered });

  return h(
    AddonPanel,
    { active },
    h(
      SyntaxHighlighter,
      { language: 'html', copyable: true, padded: true },
      rendered.id === storyId ? rendered.html : '',
    ),
  );
}

addons.register('moonwalk/html', () => {
  addons.add('moonwalk/html/panel', {
    type: types.PANEL,
    title: 'HTML',
    render: ({ active }) => h(HtmlPanel, { active }),
  });
});
