<script module>
  import preview from '../../.storybook/preview.js';
  import { Grid } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Layout/Grid',
    component: Grid,
    parameters: { ...describe('Equal columns, as many as fit.') },
  });
</script>

<Story name="Playground" args={{ min: '12rem' }}>
  {#snippet template(args)}
    <Grid {...args}>
      <div class="docs-box">One</div>
      <div class="docs-box">Two</div>
      <div class="docs-box">Three</div>
      <div class="docs-box">Four</div>
    </Grid>
  {/snippet}
</Story>
