<script module>
  import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Button, Menu, MenuItem } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Menu',
    component: Menu,
    parameters: describe('Actions behind a button. Arrow keys and typing move between items.'),
    args: { label: 'Page actions' },
    argTypes: noControl('open', 'trigger', 'children', 'ref'),
  });

  const choose = fn();
</script>

<Story
  name="Playground"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = (name) => canvas.getByRole('menuitem', { name });
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    await canvas.findByRole('menu', { name: 'Page actions' });
    await waitFor(() => expect(item(/Rename/)).toHaveFocus());
    await expect(canvas.getByRole('menu')).toHaveStyle({ padding: '4px' });
    await userEvent.keyboard('{ArrowDown}');
    await expect(item('Copy link')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(item('Delete')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(item(/Rename/)).toHaveFocus();
    await userEvent.keyboard('d');
    await expect(item('Delete')).toHaveFocus();
    await userEvent.keyboard('{Home}');
    await expect(item(/Rename/)).toHaveFocus();
  }}
>
  {#snippet template(args)}{@render example(args)}{/snippet}
</Story>

<Story
  name="Choosing an item"
  play={async ({ canvasElement }) => {
    choose.mockClear();
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Actions' });
    await userEvent.click(button);
    await userEvent.click(await canvas.findByRole('menuitem', { name: /Rename/ }));
    await expect(choose).toHaveBeenCalledOnce();
    await waitFor(() => expect(canvas.queryByRole('menu')).toBeNull());
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveFocus();
  }}
>
  {#snippet template(args)}{@render example(args)}{/snippet}
</Story>

{#snippet example(args)}
  <Menu {...args}>
    {#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet}
    <MenuItem meta="F2" onclick={choose}>Rename</MenuItem>
    <MenuItem href="#link">Copy link</MenuItem>
    <MenuItem disabled>Move</MenuItem>
    <hr />
    <MenuItem tone="danger" onclick={choose}>Delete</MenuItem>
  </Menu>
{/snippet}
