<script>
  import { Stack } from '../../svelte-components/index.ts';
  import { tokens } from './tokens.js';

  /** `prefixes`: token categories. `preview`: snippet that receives the token name. */
  let { prefixes, preview } = $props();
</script>

<Stack>
  {#each tokens(...prefixes) as { name, value } (name)}
    <div class="docs-row">
      <div><code>{name}</code><br /><small>{value}</small></div>
      <div>{@render preview?.(name)}</div>
    </div>
  {/each}
</Stack>
