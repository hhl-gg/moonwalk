<script module>
  import preview from '../../.storybook/preview.js';
  import { Container } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Layout/Container',
    component: Container,
    parameters: { ...describe('Centers content, with a gutter on small screens.'), layout: 'fullscreen' },
  });
</script>

<Story name="Playground" args={{ width: 'page' }}>
  {#snippet template(args)}
    <Container {...args}>
      <div class="docs-box">Page or reading width</div>
    </Container>
  {/snippet}
</Story>
