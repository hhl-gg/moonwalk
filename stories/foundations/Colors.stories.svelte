<script module>
  import preview from '../../.storybook/preview.js';
  import { describe, reference } from '../docs/meta.js';
  import Swatches from '../docs/Swatches.svelte';

  const { Story } = preview.meta({
    title: 'Foundations/Colors',
    parameters: {
      ...reference,
      ...describe(
        'Components use the semantic colors, which adapt to the theme. The palette is raw material for themes only.',
      ),
    },
  });
</script>

<Story name="Semantic"><Swatches prefix="color" /></Story>
<Story name="Palette"><Swatches prefix="palette" showValue /></Story>
