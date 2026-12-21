<script module>
  import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Button, Drawer, Input } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Drawer',
    component: Drawer,
    parameters: describe('A panel at the edge of the screen, for filters, details or navigation on small screens.'),
    args: { title: 'Rename page', onclose: fn() },
    argTypes: {
      ...noControl('open', 'actions', 'children', 'ref'),
      title: { control: 'text' },
      description: { control: 'text' },
    },
  });

  const open = async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }));
    const dialog = await canvas.findByRole('dialog', { name: args.title });
    await waitFor(() => expect(dialog).toHaveStyle({ opacity: '1' }));
    await expect(dialog.contains(document.activeElement)).toBe(true);
  };
</script>

<script>
  let visible = $state(false);
</script>

{#snippet example(args)}
  <Button onclick={() => (visible = true)}>Open</Button>
  <Drawer {...args} bind:open={visible}>
    <Input label="Name" value="Roadmap" />
    {#snippet actions()}
      <Button variant="ghost" onclick={() => (visible = false)}>Cancel</Button>
      <Button variant="primary" onclick={() => (visible = false)}>Save</Button>
    {/snippet}
  </Drawer>
{/snippet}

<Story name="Playground" play={open}>
  {#snippet template(args)}{@render example(args)}{/snippet}
</Story>

<Story
  name="Closes"
  play={async (context) => {
    const { canvasElement, args } = context;
    const canvas = within(canvasElement);
    for (const name of ['Close', 'Cancel']) {
      await open(context);
      await userEvent.click(canvas.getByRole('button', { name }));
      await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    }
    await waitFor(() => expect(args.onclose).toHaveBeenCalledTimes(2));
  }}
>
  {#snippet template(args)}{@render example(args)}{/snippet}
</Story>

<Story name="Start" args={{ side: 'start' }} play={open}>
  {#snippet template(args)}{@render example(args)}{/snippet}
</Story>
