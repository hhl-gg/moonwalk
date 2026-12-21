<script lang="ts">
  import {
    Accordion,
    AppBar,
    Avatar,
    Badge,
    Breadcrumbs,
    Button,
    Callout,
    Container,
    Eyebrow,
    List,
    ListItem,
    Menu,
    MenuItem,
    Stack,
  } from '../../svelte-components/index.js';
</script>

<AppBar sticky>
  {#snippet start()}Moonwalk{/snippet}
  {#snippet end()}
    <Menu label="Account" placement="bottom-end">
      {#snippet trigger(props)}<Button {...props} variant="ghost">Account</Button>{/snippet}
      <MenuItem href="#settings">Settings</MenuItem>
      <hr />
      <MenuItem>Sign out</MenuItem>
    </Menu>
    <Button variant="primary" size="sm">New page</Button>
  {/snippet}
</AppBar>

<Container as="main" width="prose" style="padding-block: var(--ds-space-10)">
  <Stack gap="lg">
    <Stack as="header" gap="sm">
      <Breadcrumbs items={[{ label: 'Help', href: '#help' }, { label: 'Basics', href: '#basics' }]} />
      <h1>Create your first page</h1>
      <p style="color: var(--ds-color-text-secondary)">
        Every page starts empty. Follow these steps to fill it.
      </p>
    </Stack>

    <Stack as="section">
      <h2>Add a page</h2>
      <p>
        Choose <strong>New page</strong> at the top, or press <kbd>Ctrl</kbd> + <kbd>N</kbd>. You can
        <a href="#move">move it</a> later.
      </p>
      <Callout tone="info" title="Pages are private at first">
        Nobody else can see a page until you share it.
      </Callout>
    </Stack>

    <Stack as="section">
      <Eyebrow>Read next</Eyebrow>
      <List divided>
        <ListItem href="#share" title="Share a page" description="Invite people or publish it.">
          {#snippet media()}<Avatar name="Share" shape="rounded" />{/snippet}
          {#snippet meta()}<Badge>3 min</Badge>{/snippet}
        </ListItem>
        <ListItem href="#format" title="Format text" description="Headings, lists and links.">
          {#snippet media()}<Avatar name="Format" shape="rounded" />{/snippet}
          {#snippet meta()}<Badge tone="success">New</Badge>{/snippet}
        </ListItem>
      </List>
    </Stack>

    <section>
      <h2>Questions</h2>
      <Accordion title="Can I undo a deletion?">Yes, for 30 days.</Accordion>
      <Accordion title="Is there a page limit?">No.</Accordion>
    </section>
  </Stack>
</Container>
