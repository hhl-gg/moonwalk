<script module>
  import preview from '../../.storybook/preview.js';
  import { Stack } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Layout/Stack',
    component: Stack,
    parameters: { ...describe('Vertical flow with even spacing, so items do not need margins.') },
  });
</script>

<Story name="Playground" args={{ gap: 'md' }}>
  {#snippet template(args)}
    <Stack {...args}>
      <div class="docs-box">One</div>
      <div class="docs-box">Two</div>
      <div class="docs-box">Three</div>
    </Stack>
  {/snippet}
</Story>
