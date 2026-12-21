<script module>
  import preview from '../../.storybook/preview.js';
  import { Eyebrow, Stack } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Eyebrow',
    component: Eyebrow,
    parameters: describe('A small label above a heading or a group of content.'),
    argTypes: noControl('children'),
  });
</script>

<Story name="Playground" asChild>
  <Stack gap="sm">
    <Eyebrow>In this guide</Eyebrow>
    <h2>Create your first page</h2>
  </Stack>
</Story>
