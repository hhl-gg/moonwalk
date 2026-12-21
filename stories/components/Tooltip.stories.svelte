<script module>
  import { expect, userEvent, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Button, Cluster, Tooltip } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Tooltip',
    component: Tooltip,
    parameters: describe('Extra information on hover and focus. Phones have no hover, so never rely on it.'),
    args: { text: 'Copies the address of this page' },
    argTypes: noControl('children'),
  });
</script>

<Story
  name="Playground"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Copy link' });
    const tooltip = canvas.getByText('Copies the address of this page');
    await expect(button).toHaveAccessibleDescription('Copies the address of this page');
    await expect(tooltip).not.toBeVisible();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await waitFor(() => expect(tooltip).toBeVisible());
    await userEvent.keyboard('{Escape}');
    await expect(tooltip).not.toBeVisible();
    await expect(button).toHaveFocus();
  }}
>
  {#snippet template(args)}
    <div style="padding: 3rem">
      <Tooltip {...args}>
        {#snippet children(props)}<Button {...props}>Copy link</Button>{/snippet}
      </Tooltip>
    </div>
  {/snippet}
</Story>

<Story name="Placements" asChild>
  <Cluster style="padding: 3rem 8rem">
    {#each ['top', 'bottom', 'start', 'end'] as placement (placement)}
      <Tooltip text="On the {placement}" {placement}>
        {#snippet children(props)}<Button {...props}>{placement}</Button>{/snippet}
      </Tooltip>
    {/each}
  </Cluster>
</Story>
