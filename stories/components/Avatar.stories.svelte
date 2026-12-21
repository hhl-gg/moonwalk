<script module>
  import { expect, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Avatar, Cluster } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Avatar',
    component: Avatar,
    parameters: describe('A person or team. Shows initials when there is no image.'),
    args: { name: 'Ada Lovelace' },
    argTypes: noControl('children'),
  });

  const image =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#a3cbf7"/><circle cx="20" cy="16" r="7" fill="#1b529c"/><path d="M6 40a14 14 0 0 1 28 0" fill="#1b529c"/></svg>',
    );
</script>

<Story
  name="Playground"
  play={async ({ canvasElement }) => {
    const avatar = within(canvasElement).getByRole('img', { name: 'Ada Lovelace' });
    await expect(avatar).toHaveTextContent('AL');
  }}
/>

<Story name="Image" args={{ src: image }} />

<Story
  name="Broken image"
  args={{ src: 'data:image/png;base64,broken' }}
  play={async ({ canvasElement }) => {
    const avatar = within(canvasElement).getByRole('img', { name: 'Ada Lovelace' });
    await waitFor(() => expect(avatar).toHaveTextContent('AL'));
  }}
/>

<Story name="Sizes and shapes" asChild>
  <Cluster>
    <Avatar name="Ada Lovelace" size="sm" />
    <Avatar name="Ada Lovelace" />
    <Avatar name="Ada Lovelace" size="lg" />
    <Avatar name="Design" shape="rounded" />
  </Cluster>
</Story>
