<script>
  import { Grid, Stack } from '../../svelte-components/index.ts';
  import { tokens } from './tokens.js';

  let { prefix, showValue = false } = $props();
</script>

<Grid min="17rem">
  {#each tokens(prefix) as { name, value } (name)}
    <Stack gap="sm">
      <div class="docs-swatch" style:background="var({name})"></div>
      <div>
        <code>{name}</code>
        {#if showValue}<br /><small>{value}</small>{/if}
      </div>
    </Stack>
  {/each}
</Grid>
