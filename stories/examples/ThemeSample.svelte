<!-- A bit of everything, in one theme. -->
<script lang="ts">
  import {
    Avatar,
    Badge,
    Button,
    Callout,
    Card,
    Checkbox,
    Cluster,
    Input,
    List,
    ListItem,
    Progress,
    Stack,
    Switch,
    Tabs,
  } from '../../svelte-components/index.js';

  let { theme }: { theme: 'light' | 'dark' } = $props();

  const title = $derived(theme === 'light' ? 'Light' : 'Dark');
</script>

<section data-theme={theme} aria-label="{title} theme" style="padding: var(--ds-space-6)">
  <Stack>
    <Cluster between>
      <h2>{title}</h2>
      <Cluster>
        <Badge>Draft</Badge>
        <Badge tone="success">Live</Badge>
        <Badge tone="warning">Review</Badge>
      </Cluster>
    </Cluster>
    <p style="color: var(--ds-color-text-secondary)">
      Body text with <a href="#link">a link</a> and <code>inline code</code>.
    </p>
    <Cluster>
      <Button variant="primary">Primary</Button>
      <Button>Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </Cluster>
    <Tabs
      label="{title} views"
      tabs={[
        { value: 'overview', label: 'Overview' },
        { value: 'members', label: 'Members' },
      ]}
    />
    <Card title="Profile" headingLevel={3}>
      <Stack>
        <Input label="Name" placeholder="Ada Lovelace" hint="As shown on your profile." />
        <Input label="Email" value="ada@" error="Enter a complete email address." />
        <Checkbox label="Email me about updates" checked />
        <Switch label="Weekly digest" checked />
      </Stack>
    </Card>
    <Callout tone="info" title="Information">Changes are saved as you type.</Callout>
    <Callout tone="danger" title="Upload failed">Check your connection and try again.</Callout>
    <Progress label="Uploading" value={60} showValue />
    <List divided>
      <ListItem title="Ada Lovelace" description="Engineering" href="#ada" selected>
        {#snippet media()}<Avatar name="">AL</Avatar>{/snippet}
      </ListItem>
      <ListItem title="Grace Hopper" description="Design" href="#grace">
        {#snippet media()}<Avatar name="">GH</Avatar>{/snippet}
      </ListItem>
    </List>
  </Stack>
</section>
