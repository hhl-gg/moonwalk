<script module>
  import { fn } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Cluster, IconButton } from '../../svelte-components/index.ts';
  import Icon from '../../svelte-components/internal/Icon.svelte';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Icon button',
    component: IconButton,
    parameters: describe('A button with only an icon. `label` is its accessible name.'),
    args: { label: 'Close', onclick: fn() },
    argTypes: noControl('children', 'ref'),
  });
</script>

<Story name="Playground">
  {#snippet template(args)}<IconButton {...args}><Icon name="close" /></IconButton>{/snippet}
</Story>

<Story name="Sizes" asChild>
  <Cluster>
    <IconButton label="Close" variant="secondary" size="sm"><Icon name="close" /></IconButton>
    <IconButton label="Close" variant="secondary"><Icon name="close" /></IconButton>
    <IconButton label="Close" variant="secondary" size="lg"><Icon name="close" /></IconButton>
  </Cluster>
</Story>
