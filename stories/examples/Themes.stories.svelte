<script module>
  import { expect, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Grid } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';
  import ThemeSample from './ThemeSample.svelte';

  const { Story } = preview.meta({
    title: 'Examples/Themes',
    component: ThemeSample,
    parameters: {
      layout: 'fullscreen',
      controls: { disable: true },
      ...describe('The same components in both themes. The theme switch in the toolbar does not affect them.'),
    },
  });
</script>

<Story
  name="Light and dark"
  asChild
  play={async ({ canvasElement }) => {
    const background = (name) =>
      getComputedStyle(within(canvasElement).getByRole('region', { name })).backgroundColor;
    await expect(background('Light theme')).toBe('rgb(255, 255, 255)');
    await expect(background('Dark theme')).not.toBe('rgb(255, 255, 255)');
  }}
>
  <Grid min="22rem" style="--ds-grid-gap: 0">
    <ThemeSample theme="light" />
    <ThemeSample theme="dark" />
  </Grid>
</Story>

<Story name="Light" args={{ theme: 'light' }} />
<Story name="Dark" args={{ theme: 'dark' }} />
