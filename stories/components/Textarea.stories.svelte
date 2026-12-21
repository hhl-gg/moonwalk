<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Textarea } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Textarea',
    component: Textarea,
    parameters: describe(
      'For text of more than one line.',
    ),
    args: { label: 'Description', oninput: fn() },
    argTypes: { ...noControl('ref'), label: { control: 'text' }, hint: { control: 'text' }, error: { control: 'text' }, value: { control: 'text' } },
  });
</script>

<Story
  name="Playground"
  args={{ hint: 'Shown below the title.' }}
  play={async ({ canvasElement, args }) => {
    const textarea = within(canvasElement).getByLabelText('Description');
    await userEvent.type(textarea, 'Hi');
    await expect(textarea).toHaveValue('Hi');
    await expect(args.oninput).toHaveBeenCalledTimes(2);
  }}
/>

<Story
  name="Autosize"
  args={{ autosize: true, rows: 2 }}
  play={async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByLabelText('Description');
    const before = textarea.offsetHeight;
    await userEvent.type(textarea, 'One{enter}Two{enter}Three{enter}Four');
    if (CSS.supports('field-sizing', 'content')) {
      await expect(textarea.offsetHeight).toBeGreaterThan(before);
    }
  }}
/>

<Story name="Invalid" args={{ error: 'Write a short description.' }} />
<Story name="Disabled" args={{ value: 'Read only for now.', disabled: true }} />
