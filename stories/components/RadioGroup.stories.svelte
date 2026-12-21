<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Radio, RadioGroup } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Radio group',
    component: RadioGroup,
    parameters: describe(
      'For one choice out of a few. With more than about five options, use a select.',
    ),
    args: { label: 'Visibility', onchange: fn() },
    argTypes: { ...noControl('children'), label: { control: 'text' }, hint: { control: 'text' }, error: { control: 'text' } },
  });

  const options = [
    { value: 'private', label: 'Private' },
    { value: 'team', label: 'Team' },
    { value: 'public', label: 'Public', disabled: true },
  ];
</script>

<Story
  name="Playground"
  args={{ options, value: 'private', hint: 'Who can open this page.' }}
  play={async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Visibility' });
    await expect(group).toHaveAccessibleDescription('Who can open this page.');
    await userEvent.click(canvas.getByLabelText('Team'));
    await expect(canvas.getByLabelText('Team')).toBeChecked();
    await expect(canvas.getByLabelText('Private')).not.toBeChecked();
    await expect(args.onchange).toHaveBeenCalledWith('team');
    await expect(canvas.getByLabelText('Public')).toBeDisabled();
  }}
/>

<Story name="Horizontal" args={{ options, orientation: 'horizontal' }} />
<Story name="Invalid" args={{ options, required: true, error: 'Choose who can see this page.' }} />
<Story name="Disabled" args={{ options, value: 'team', disabled: true }} />

<Story name="With hints" asChild>
  <RadioGroup label="Plan" value="free">
    <Radio value="free" label="Free" hint="For personal use." />
    <Radio value="plus" label="Plus" hint="For small teams." />
  </RadioGroup>
</Story>
