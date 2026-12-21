<script module>
  import { expect, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Button, ButtonGroup, Stack } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Button group',
    component: ButtonGroup,
    parameters: describe(
      'Joins related actions. Variant, size and disabled apply to all buttons inside.',
    ),
    args: { label: 'Text alignment' },
    argTypes: noControl('children'),
  });
</script>

<Story
  name="Playground"
  args={{ variant: 'secondary', size: 'md' }}
  play={async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Text alignment' });
    await expect(within(group).getAllByRole('button')).toHaveLength(3);
  }}
>
  {#snippet template(args)}
    <ButtonGroup {...args}>
      <Button>Left</Button>
      <Button>Center</Button>
      <Button>Right</Button>
    </ButtonGroup>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true, size: 'sm' }}
  play={async ({ canvasElement }) => {
    for (const button of within(canvasElement).getAllByRole('button')) {
      await expect(button).toBeDisabled();
      await expect(button).toHaveClass('ds-button--sm');
    }
  }}
>
  {#snippet template(args)}
    <ButtonGroup {...args}>
      <Button>Undo</Button>
      <Button>Redo</Button>
    </ButtonGroup>
  {/snippet}
</Story>

<Story name="Variants" asChild>
  <Stack style="align-items: flex-start">
    {#each ['primary', 'secondary', 'ghost', 'danger'] as variant (variant)}
      <ButtonGroup label={variant} {variant}>
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    {/each}
  </Stack>
</Story>

<Story name="Vertical" asChild>
  <ButtonGroup label="Zoom" orientation="vertical">
    <Button>Zoom in</Button>
    <Button>Reset</Button>
    <Button>Zoom out</Button>
  </ButtonGroup>
</Story>

<Story name="Full width" asChild>
  <ButtonGroup label="View" fullWidth>
    <Button>Day</Button>
    <Button>Week</Button>
  </ButtonGroup>
</Story>
