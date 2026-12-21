<script module>
  import { expect, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import SettingsForm from './SettingsForm.svelte';

  const { Story } = preview.meta({
    title: 'Examples/Settings form',
    component: SettingsForm,
    parameters: { controls: { disable: true } },
  });
</script>

<Story name="Empty" />

<Story
  name="Submitted"
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const save = canvas.getByRole('button', { name: 'Save changes' });
    await userEvent.click(save);
    await expect(canvas.getByLabelText(/^Name/)).toBeInvalid();
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();

    await userEvent.type(canvas.getByLabelText(/^Name/), 'Ada');
    await userEvent.selectOptions(canvas.getByLabelText(/^Role/), 'Design');
    await userEvent.click(canvas.getByLabelText(/I accept/));
    await userEvent.click(save);
    await expect(canvas.getByRole('status')).toHaveTextContent('Your changes are live, Ada.');
  }}
/>
