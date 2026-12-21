<script module>
  import { expect, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { AppBar, Avatar, Button } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/App bar',
    component: AppBar,
    parameters: {
      layout: 'fullscreen',
      ...describe('The top of an app or site. Content wraps on small screens.'),
    },
    argTypes: noControl('start', 'children', 'end'),
  });
</script>

<Story name="Playground">
  {#snippet template(args)}
    <AppBar {...args}>
      {#snippet start()}Moonwalk{/snippet}
      <nav aria-label="Main" class="ds-cluster">
        <Button variant="ghost" size="sm" href="#product">Product</Button>
        <Button variant="ghost" size="sm" href="#pricing">Pricing</Button>
      </nav>
      {#snippet end()}
        <Button variant="primary" size="sm">New page</Button>
        <Avatar name="Ada Lovelace" size="sm" />
      {/snippet}
    </AppBar>
  {/snippet}
</Story>

<Story
  name="Sticky"
  args={{ sticky: true }}
  play={async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('banner');
    window.scrollTo(0, 400);
    await waitFor(() => expect(window.scrollY).toBeGreaterThan(300));
    await expect(bar.getBoundingClientRect().top).toBe(0);
    window.scrollTo(0, 0);
  }}
>
  {#snippet template(args)}
    <AppBar {...args}>{#snippet start()}Moonwalk{/snippet}</AppBar>
    <div class="ds-container" style="height: 200vh; padding-block: 2rem">Scroll down.</div>
  {/snippet}
</Story>
