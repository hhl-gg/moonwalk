<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Checkbox, Stack } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Checkbox',
    component: Checkbox,
    parameters: describe(
      'For options that can be combined, or to accept something before submitting a form.',
    ),
    args: { label: 'Email me about updates', onchange: fn() },
    argTypes: { ...noControl('ref'), label: { control: 'text' }, hint: { control: 'text' }, error: { control: 'text' } },
  });
</script>

<Story
  name="Playground"
  args={{ hint: 'You can change this at any time.' }}
  play={async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('checkbox', { name: 'Email me about updates' });
    await userEvent.click(canvas.getByText('Email me about updates'));
    await expect(control).toBeChecked();
    await expect(args.onchange).toHaveBeenCalledOnce();
    await userEvent.keyboard(' ');
    await expect(control).not.toBeChecked();
  }}
/>

<Story name="States" asChild>
  <Stack gap="sm">
    <Checkbox label="Off" />
    <Checkbox label="On" checked />
    <Checkbox label="Disabled" disabled />
    <Checkbox label="Disabled and on" checked disabled />
  </Stack>
</Story>

<Story
  name="Indeterminate"
  args={{ label: 'Select all', indeterminate: true }}
  play={async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('checkbox')).toBePartiallyChecked();
  }}
/>

<Story
  name="Invalid"
  args={{ label: 'I accept the terms', required: true, error: 'Accept the terms to continue.' }}
  play={async ({ canvasElement }) => {
    const box = within(canvasElement).getByRole('checkbox');
    await expect(box).toBeInvalid();
    await expect(box).toHaveAccessibleDescription('Accept the terms to continue.');
  }}
/>
