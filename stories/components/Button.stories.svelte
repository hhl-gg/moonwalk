<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Button, Cluster } from '../../svelte-components/index.ts';
  import Icon from '../../svelte-components/internal/Icon.svelte';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Button',
    component: Button,
    parameters: describe(
      'Use one primary button per view. Keep danger for actions that destroy something.',
    ),
    args: { onclick: fn() },
    argTypes: noControl('startIcon', 'endIcon', 'children', 'ref'),
  });
</script>

<Story
  name="Playground"
  args={{ variant: 'primary' }}
  play={async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Save' }));
    await expect(args.onclick).toHaveBeenCalledOnce();
  }}
>
  {#snippet template(args)}<Button {...args}>Save</Button>{/snippet}
</Story>

<Story name="Variants">
  {#snippet template(args)}
    <Cluster>
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </Cluster>
  {/snippet}
</Story>

<Story name="Sizes" asChild>
  <Cluster>
    <Button size="sm">Small</Button>
    <Button>Medium</Button>
    <Button size="lg">Large</Button>
  </Cluster>
</Story>

<Story name="With icons" asChild>
  <Cluster>
    <Button>
      {#snippet startIcon()}<Icon name="chevron-left" />{/snippet}
      Back
    </Button>
    <Button variant="primary">
      Next
      {#snippet endIcon()}<Icon name="chevron-right" />{/snippet}
    </Button>
  </Cluster>
</Story>

<Story name="Disabled" asChild>
  <Cluster>
    <Button variant="primary" disabled>Primary</Button>
    <Button disabled>Secondary</Button>
    <Button variant="ghost" disabled>Ghost</Button>
    <Button variant="danger" disabled>Danger</Button>
    <Button href="#settings" disabled>Link</Button>
  </Cluster>
</Story>

<Story
  name="Loading"
  args={{ loading: true, variant: 'primary' }}
  play={async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Saving' });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  }}
>
  {#snippet template(args)}<Button {...args}>Saving</Button>{/snippet}
</Story>

<Story name="Full width" asChild><Button fullWidth>Continue</Button></Story>

<Story
  name="Link"
  play={async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link')).toHaveAttribute('href', '#settings');
  }}
  asChild
>
  <Button href="#settings">Open settings</Button>
</Story>
