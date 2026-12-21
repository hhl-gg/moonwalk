<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Button, Callout, Stack } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Callout',
    component: Callout,
    parameters: describe(
      'A message that stands out from the text around it. Say what it means in words; color alone is not enough.',
    ),
    argTypes: { ...noControl('icon', 'action', 'children'), title: { control: 'text' } },
  });
</script>

<Story name="Playground" args={{ title: 'Try it on your own page', tone: 'neutral' }}>
  {#snippet template(args)}
    <Callout {...args}>
      Icon, title and action are all optional.
      {#snippet action()}<Button variant="primary" size="sm">Get started</Button>{/snippet}
    </Callout>
  {/snippet}
</Story>

<Story name="Tones" asChild>
  <Stack>
    <Callout tone="info" title="Information">Changes are saved as you type.</Callout>
    <Callout tone="success" title="Published">Your page is now live.</Callout>
    <Callout tone="warning" title="Unsaved changes">Leaving now discards your edits.</Callout>
    <Callout tone="danger" title="Upload failed">Check your connection and try again.</Callout>
  </Stack>
</Story>

<Story
  name="Dismissible"
  args={{ onclose: fn(), tone: 'info' }}
  play={async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Dismiss' }));
    await expect(args.onclose).toHaveBeenCalledOnce();
  }}
>
  {#snippet template(args)}<Callout {...args}>You can close this message.</Callout>{/snippet}
</Story>

<Story name="Without icon" asChild><Callout icon={false}>Only text.</Callout></Story>
