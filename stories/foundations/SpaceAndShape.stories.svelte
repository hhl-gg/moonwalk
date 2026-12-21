<script module>
  import preview from '../../.storybook/preview.js';
  import { reference } from '../docs/meta.js';
  import TokenRows from '../docs/TokenRows.svelte';

  const { Story } = preview.meta({ title: 'Foundations/Space and shape', parameters: reference });
</script>

{#snippet bar(name)}<div class="docs-bar" style:width="var({name})"></div>{/snippet}

<Story name="Spacing"><TokenRows prefixes={['space']} preview={bar} /></Story>
<Story name="Sizes"><TokenRows prefixes={['size']} preview={bar} /></Story>

<Story name="Radius">
  <TokenRows prefixes={['radius']}>
    {#snippet preview(name)}<div class="docs-tile" style:border-radius="var({name})"></div>{/snippet}
  </TokenRows>
</Story>

<Story name="Shadows">
  <TokenRows prefixes={['shadow']}>
    {#snippet preview(name)}
      <div class="docs-tile docs-tile--plain" style:box-shadow="var({name})"></div>
    {/snippet}
  </TokenRows>
</Story>

<Story name="Motion"><TokenRows prefixes={['duration', 'ease']} /></Story>
<Story name="Z-index"><TokenRows prefixes={['z']} /></Story>
