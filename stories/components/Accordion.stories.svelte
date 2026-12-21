<script module>
  import { expect, userEvent, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Accordion } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Accordion',
    component: Accordion,
    parameters: describe('Hides details until they are needed. Do not hide anything people must read.'),
    args: { title: 'Can I change my plan later?' },
    argTypes: { ...noControl('children', 'ref'), title: { control: 'text' } },
  });
</script>

<Story
  name="Playground"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Yes, at any time.')).not.toBeVisible();
    await userEvent.click(canvas.getByText('Can I change my plan later?'));
    await expect(canvas.getByText('Yes, at any time.')).toBeVisible();
  }}
>
  {#snippet template(args)}<Accordion {...args}>Yes, at any time.</Accordion>{/snippet}
</Story>

<Story
  name="One open at a time"
  asChild
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('Second question'));
    await waitFor(() => expect(canvas.getByText('First answer')).not.toBeVisible());
    await expect(canvas.getByText('Second answer')).toBeVisible();
  }}
>
  <div>
    <Accordion name="faq" title="First question" open>First answer</Accordion>
    <Accordion name="faq" title="Second question">Second answer</Accordion>
    <Accordion name="faq" title="Third question">Third answer</Accordion>
  </div>
</Story>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('Can I change my plan later?'));
    await expect(canvas.getByText('Yes, at any time.')).not.toBeVisible();
  }}
>
  {#snippet template(args)}<Accordion {...args}>Yes, at any time.</Accordion>{/snippet}
</Story>
