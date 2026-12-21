<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Select } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Select',
    component: Select,
    parameters: describe(
      'For one choice out of many. It uses the native select, so it works well on phones.',
    ),
    args: { label: 'Role', onchange: fn() },
    argTypes: { ...noControl('ref', 'children'), label: { control: 'text' }, hint: { control: 'text' }, error: { control: 'text' } },
  });

  const options = [
    { value: 'admin', label: 'Admin' },
    { value: 'editor', label: 'Editor' },
    { value: 'viewer', label: 'Viewer' },
  ];
</script>

<Story
  name="Playground"
  args={{ options, placeholder: 'Choose a role' }}
  play={async ({ canvasElement, args }) => {
    const select = within(canvasElement).getByLabelText('Role');
    await expect(select).toHaveDisplayValue('Choose a role');
    await userEvent.selectOptions(select, 'Editor');
    await expect(select).toHaveDisplayValue('Editor');
    await expect(args.onchange).toHaveBeenCalledOnce();
  }}
/>

<Story name="With value" args={{ options, value: 'viewer' }} />
<Story name="Invalid" args={{ options, placeholder: 'Choose a role', error: 'Choose a role.' }} />
<Story name="Disabled" args={{ options, value: 'admin', disabled: true }} />

<Story name="Groups" asChild>
  <Select label="Time zone">
    <optgroup label="Europe">
      <option>Amsterdam</option>
      <option>Lisbon</option>
    </optgroup>
    <optgroup label="Asia">
      <option>Tokyo</option>
    </optgroup>
  </Select>
</Story>
