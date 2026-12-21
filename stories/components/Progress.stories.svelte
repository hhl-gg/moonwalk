<script module>
  import { expect, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Progress, Stack } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Progress',
    component: Progress,
    parameters: describe('How far along something is. Use a spinner in small spaces.'),
    argTypes: { label: { control: 'text' }, value: { control: { type: 'range', min: 0, max: 100 } } },
  });
</script>

<Story
  name="Playground"
  args={{ label: 'Uploading', value: 40, showValue: true }}
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('progressbar', { name: 'Uploading' })).toHaveAttribute('value', '40');
    await expect(canvas.getByText('40%')).toBeVisible();
  }}
/>

<Story
  name="Indeterminate"
  args={{ label: 'Preparing' }}
  play={async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('progressbar')).not.toHaveAttribute('value');
  }}
/>

<Story name="Values" asChild>
  <Stack>
    {#each [0, 25, 100] as value (value)}<Progress {value} aria-label="{value} percent" />{/each}
  </Stack>
</Story>
