<script lang="ts">
  import {
    Button,
    Callout,
    Card,
    Checkbox,
    Cluster,
    Input,
    RadioGroup,
    Select,
    Stack,
    Switch,
    Textarea,
  } from '../../svelte-components/index.js';

  let name = $state('');
  let role = $state<string>();
  let bio = $state('');
  let visibility = $state('team');
  let digest = $state(true);
  let terms = $state(false);
  let submitted = $state(false);
  let saved = $state(false);

  const errors = $derived({
    name: submitted && !name ? 'Enter your name.' : undefined,
    role: submitted && !role ? 'Choose a role.' : undefined,
    terms: submitted && !terms ? 'Accept the terms to continue.' : undefined,
  });

  function submit(event: SubmitEvent) {
    event.preventDefault();
    submitted = true;
    saved = Boolean(name && role && terms);
  }
</script>

<main>
  <form class="ds-container ds-container--prose" onsubmit={submit} novalidate>
    <Stack gap="lg">
      <h1>Settings</h1>
      {#if saved}
        <Callout tone="success" title="Settings saved" role="status" onclose={() => (saved = false)}>
          Your changes are live, {name}.
        </Callout>
      {/if}

      <Card title="Profile" headingLevel={2}>
        <Stack>
          <Input label="Name" required bind:value={name} error={errors.name} autocomplete="name" />
          <Select
            label="Role"
            required
            bind:value={role}
            error={errors.role}
            placeholder="Choose a role"
            options={[
              { value: 'design', label: 'Design' },
              { value: 'engineering', label: 'Engineering' },
            ]}
          />
          <Textarea label="About" bind:value={bio} hint="Shown on your profile." autosize />
        </Stack>
      </Card>

      <Card title="Privacy" headingLevel={2}>
        <RadioGroup
          label="Who can see your profile"
          bind:value={visibility}
          options={[
            { value: 'team', label: 'My team' },
            { value: 'everyone', label: 'Everyone' },
          ]}
        />
        <hr />
        <Switch label="Weekly digest" hint="Sent on Mondays." bind:checked={digest} />
      </Card>

      <Checkbox label="I accept the terms" required bind:checked={terms} error={errors.terms} />
      <Cluster>
        <Button variant="primary" type="submit">Save changes</Button>
        <Button variant="ghost">Cancel</Button>
      </Cluster>
    </Stack>
  </form>
</main>
