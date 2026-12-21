<script module>
  import preview from '../../.storybook/preview.js';
  import { Button, Card, Grid } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Card',
    component: Card,
    parameters: describe('Groups related content. For a message about status, use a callout.'),
    argTypes: { ...noControl('footer', 'children'), title: { control: 'text' } },
  });
  const variants = ['default', 'muted', 'raised', 'info', 'success', 'warning', 'danger'];
</script>

<Story name="Playground" args={{ title: 'Card title', variant: 'default' }}>
  {#snippet template(args)}
    <Card {...args}>
      Groups related content.
      {#snippet footer()}
        <Button variant="primary" size="sm">Save</Button>
        <Button variant="ghost" size="sm">Cancel</Button>
      {/snippet}
    </Card>
  {/snippet}
</Story>

<Story name="Variants" asChild>
  <Grid>
    {#each variants as variant (variant)}
      <Card {variant} title={variant}>Groups related content.</Card>
    {/each}
  </Grid>
</Story>

<Story name="Forced theme" asChild>
  <Card data-theme="dark" title="Always dark">Set data-theme on any element.</Card>
</Story>
