<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Pagination } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Pagination',
    component: Pagination,
    parameters: describe('Moves through numbered pages. Pass `href` when every page has its own URL.'),
    args: { count: 10, onchange: fn() },
  });

  const shown = (root) =>
    [...root.querySelectorAll('li')]
      .map((item) => item.textContent.trim())
      .filter(Boolean)
      .join(' ');
</script>

<Story
  name="Playground"
  args={{ page: 1 }}
  play={async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await expect(shown(canvasElement)).toBe('1 2 3 4 5 … 10');
    await userEvent.click(canvas.getByRole('button', { name: 'Page 5' }));
    await expect(args.onchange).toHaveBeenCalledWith(5);
    await expect(canvas.getByRole('button', { name: 'Page 5' })).toHaveAttribute('aria-current', 'page');
    await expect(shown(canvasElement)).toBe('1 … 4 5 6 … 10');
    await userEvent.click(canvas.getByRole('button', { name: 'Page 10' }));
    await expect(shown(canvasElement)).toBe('1 … 6 7 8 9 10');
    await expect(canvas.getByRole('button', { name: 'Next page' })).toBeDisabled();
  }}
/>

<Story
  name="Few pages"
  args={{ count: 7, page: 4 }}
  play={async ({ canvasElement }) => {
    await expect(shown(canvasElement)).toBe('1 2 3 4 5 6 7');
  }}
/>

<Story
  name="Links"
  args={{ page: 2, count: 3, href: (page) => `#page-${page}` }}
  play={async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Page 3' });
    await expect(link).toHaveAttribute('href', '#page-3');
  }}
/>

<Story name="Small" args={{ size: 'sm', page: 5 }} />
<Story name="Disabled" args={{ disabled: true, page: 5 }} />
