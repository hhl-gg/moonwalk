<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Switch, Stack } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Switch',
    component: Switch,
    parameters: describe(
      'For a setting that applies immediately. Use a checkbox in a form that has to be submitted.',
    ),
    args: { label: 'Dark mode', onchange: fn() },
    argTypes: { ...noControl('ref'), label: { control: 'text' }, hint: { control: 'text' }, error: { control: 'text' } },
  });
</script>

<Story
  name="Playground"
  args={{ hint: 'You can change this at any time.' }}
  play={async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('switch', { name: 'Dark mode' });
    await userEvent.click(canvas.getByText('Dark mode'));
    await expect(control).toBeChecked();
    await expect(args.onchange).toHaveBeenCalledOnce();
    await userEvent.keyboard(' ');
    await expect(control).not.toBeChecked();
  }}
/>

<Story name="States" asChild>
  <Stack gap="sm">
    <Switch label="Off" />
    <Switch label="On" checked />
    <Switch label="Disabled" disabled />
    <Switch label="Disabled and on" checked disabled />
  </Stack>
</Story>
