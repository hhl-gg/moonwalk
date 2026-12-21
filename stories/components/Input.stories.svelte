<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Input } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Input',
    component: Input,
    parameters: describe(
      'A text input with its label, hint and error. Any other attribute goes to the input.',
    ),
    args: { label: 'Name', oninput: fn() },
    argTypes: {
      ...noControl('ref'),
      label: { control: 'text' },
      hint: { control: 'text' },
      error: { control: 'text' },
      value: { control: 'text' },
    },
  });
</script>

<Story
  name="Playground"
  args={{ hint: 'As shown on your profile.', placeholder: 'Ada Lovelace' }}
  play={async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByLabelText('Name');
    await userEvent.type(input, 'Ada');
    await expect(input).toHaveValue('Ada');
    await expect(input).toHaveAccessibleDescription('As shown on your profile.');
    await expect(args.oninput).toHaveBeenCalledTimes(3);
    await userEvent.clear(input);
  }}
/>

<Story
  name="Invalid"
  args={{ label: 'Email', type: 'email', value: 'ada@', error: 'Enter a complete email address.' }}
  play={async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Email');
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription('Enter a complete email address.');
  }}
/>

<Story name="Required" args={{ required: true }} />
<Story name="Disabled" args={{ label: 'Plan', value: 'Free', disabled: true }} />
