<script module>
  import preview from '../../.storybook/preview.js';
  import { Field } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Field',
    component: Field,
    parameters: describe(
      'Adds a label, hint and error to your own control. Input, Textarea and Select already include it.',
    ),
    args: { label: 'Accent color', hint: 'Used for links and focus.' },
    argTypes: {
      ...noControl('children'),
      label: { control: 'text' },
      hint: { control: 'text' },
      error: { control: 'text' },
    },
  });
</script>

<Story name="Playground">
  {#snippet template(args)}
    <Field {...args}>
      {#snippet children(control)}<input type="color" value="#2166c2" {...control} />{/snippet}
    </Field>
  {/snippet}
</Story>
