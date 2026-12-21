<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Tabs } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Tabs',
    component: Tabs,
    parameters: describe('Switches between views of the same content. Arrow keys move between tabs.'),
    args: {
      label: 'Project',
      onchange: fn(),
      tabs: [
        { value: 'overview', label: 'Overview' },
        { value: 'archive', label: 'Archive', disabled: true },
        { value: 'members', label: 'Members' },
        { value: 'settings', label: 'Settings' },
      ],
    },
    argTypes: noControl('panel'),
  });
</script>

<Story
  name="Playground"
  play={async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tab = (name) => canvas.getByRole('tab', { name });
    await expect(canvas.getByRole('tabpanel', { name: 'Overview' })).toBeVisible();
    await userEvent.click(tab('Overview'));
    await userEvent.keyboard('{ArrowRight}');
    await expect(tab('Members')).toHaveFocus();
    await expect(args.onchange).toHaveBeenLastCalledWith('members');
    await expect(canvas.getByRole('tabpanel', { name: 'Members' })).toHaveTextContent('members');
    await userEvent.keyboard('{End}{ArrowRight}');
    await expect(tab('Overview')).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(tab('Settings')).toHaveAttribute('aria-selected', 'true');
    await expect(tab('Overview')).toHaveAttribute('tabindex', '-1');
  }}
>
  {#snippet template(args)}
    <Tabs {...args}>
      {#snippet panel(value)}Content of {value}.{/snippet}
    </Tabs>
  {/snippet}
</Story>

<Story
  name="Links"
  args={{
    value: 'agents',
    tabs: [
      { value: 'templates', label: 'Templates', href: '#templates' },
      { value: 'agents', label: 'Agents', href: '#agents' },
    ],
  }}
  play={async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Project' });
    await expect(within(nav).getByRole('link', { name: 'Agents' })).toHaveAttribute('aria-current', 'page');
  }}
/>
