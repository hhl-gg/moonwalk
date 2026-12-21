<script module>
  import { expect, fn, userEvent, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Avatar, Badge, IconButton, List, ListItem } from '../../svelte-components/index.ts';
  import Icon from '../../svelte-components/internal/Icon.svelte';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/List',
    component: List,
    parameters: describe('Rows of similar items. A row can be static, a link or a button.'),
    argTypes: noControl('children'),
  });

  const choose = fn();
</script>

<Story name="Playground" args={{ divided: true }}>
  {#snippet template(args)}
    <List {...args}>
      <ListItem title="Email assistant" description="Summarizes your inbox." meta="26K" />
      <ListItem title="Calendar optimizer" description="Finds time to focus." meta="23K" />
      <ListItem title="Morning brief" description="A plan for the day." meta="20K" />
    </List>
  {/snippet}
</Story>

<Story
  name="Links with media and action"
  asChild
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const current = canvas.getByRole('link', { name: /Ada/ });
    await expect(current).toHaveAttribute('aria-current', 'page');
    await expect(within(current).queryByRole('button')).toBeNull();
    await expect(canvas.getByRole('button', { name: 'Remove Ada' })).toBeVisible();
  }}
>
  <List divided>
    {#each ['Ada', 'Grace'] as name (name)}
      <ListItem href="#{name}" title={name} description="Engineering" selected={name === 'Ada'}>
        {#snippet media()}<Avatar {name} />{/snippet}
        {#snippet meta()}<Badge>Member</Badge>{/snippet}
        {#snippet action()}
          <IconButton label="Remove {name}"><Icon name="close" /></IconButton>
        {/snippet}
      </ListItem>
    {/each}
  </List>
</Story>

<Story
  name="Buttons"
  asChild
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Daily' }));
    await expect(choose).toHaveBeenCalledOnce();
    await expect(canvas.getByRole('button', { name: 'Weekly' })).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('button', { name: 'Never' })).toBeDisabled();
  }}
>
  <List>
    <ListItem title="Daily" onclick={choose} />
    <ListItem title="Weekly" onclick={choose} selected />
    <ListItem title="Never" onclick={choose} disabled />
  </List>
</Story>
