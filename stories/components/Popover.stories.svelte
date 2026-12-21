<script module>
  import { expect, userEvent, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Button, Input, Popover, Stack } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Popover',
    component: Popover,
    parameters: describe('A small panel next to its button. It closes with Esc or a click outside.'),
    args: { label: 'Share' },
    argTypes: noControl('open', 'trigger', 'children', 'ref'),
  });
</script>

<Story
  name="Playground"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Share' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
    const panel = await canvas.findByRole('dialog', { name: 'Share' });
    await waitFor(() => expect(button).toHaveAttribute('aria-expanded', 'true'));
    if (CSS.supports('position-area', 'block-end')) {
      const gap = panel.getBoundingClientRect().top - button.getBoundingClientRect().bottom;
      await expect(gap).toBeGreaterThanOrEqual(0);
      await expect(gap).toBeLessThan(12);
    }
  }}
>
  {#snippet template(args)}
    <Popover {...args}>
      {#snippet trigger(props)}<Button {...props}>Share</Button>{/snippet}
      <Stack>
        <Input label="Email" type="email" />
        <Button variant="primary" size="sm">Invite</Button>
      </Stack>
    </Popover>
  {/snippet}
</Story>
