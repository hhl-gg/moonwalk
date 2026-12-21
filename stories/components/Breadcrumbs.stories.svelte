<script module>
  import { expect, userEvent, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Breadcrumbs } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Breadcrumbs',
    component: Breadcrumbs,
    parameters: describe('Where the current page sits. The last item is the page itself.'),
    args: {
      items: [
        { label: 'Home', href: '#home' },
        { label: 'Docs', href: '#docs' },
        { label: 'Guides', href: '#guides' },
        { label: 'Create a page', href: '#create' },
      ],
    },
  });
</script>

<Story
  name="Playground"
  play={async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Breadcrumbs' });
    const links = within(nav).getAllByRole('link');
    await expect(links).toHaveLength(4);
    await expect(links[3]).toHaveAttribute('aria-current', 'page');
  }}
/>

<Story
  name="Collapsed"
  args={{ maxItems: 2 }}
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('link').map((link) => link.textContent)).toEqual([
      'Home',
      'Create a page',
    ]);
    await userEvent.click(canvas.getByRole('button', { name: 'Show all levels' }));
    await expect(canvas.getAllByRole('link')).toHaveLength(4);
    await waitFor(() => expect(canvas.getByRole('link', { name: 'Docs' })).toHaveFocus());
  }}
/>
