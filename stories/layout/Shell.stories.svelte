<script module>
  import preview from '../../.storybook/preview.js';
  import { Shell } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Layout/Shell',
    component: Shell,
    parameters: { ...describe('Page with a sidebar, which sits on top on small screens.'), layout: 'fullscreen' },
  });
</script>

<Story name="Playground" asChild>
  <Shell>
    {#snippet sidebar()}Sidebar{/snippet}
    <div class="ds-container ds-container--prose">Main content</div>
  </Shell>
</Story>
