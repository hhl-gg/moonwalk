<script module>
  import preview from '../../.storybook/preview.js';
  import { Cluster } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Layout/Cluster',
    component: Cluster,
    parameters: { ...describe('Horizontal group that wraps, such as buttons or badges.') },
  });
</script>

<Story name="Playground" args={{ between: false }}>
  {#snippet template(args)}
    <Cluster {...args}>
      <div class="docs-box">One</div>
      <div class="docs-box">Two</div>
    </Cluster>
  {/snippet}
</Story>
