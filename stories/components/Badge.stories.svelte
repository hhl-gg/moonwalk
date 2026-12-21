<script module>
  import preview from '../../.storybook/preview.js';
  import { Badge, Cluster } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Badge',
    component: Badge,
    parameters: describe('A short label for status or category.'),
    argTypes: noControl('startIcon', 'children'),
  });
</script>

<Story name="Playground" args={{ tone: 'neutral' }}>
  {#snippet template(args)}<Badge {...args}>Free</Badge>{/snippet}
</Story>

<Story name="Tones" asChild>
  <Cluster>
    <Badge>Neutral</Badge>
    <Badge tone="info">Info</Badge>
    <Badge tone="success">Success</Badge>
    <Badge tone="warning">Warning</Badge>
    <Badge tone="danger">Danger</Badge>
  </Cluster>
</Story>
