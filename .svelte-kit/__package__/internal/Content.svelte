<!-- Renders a prop that can be either text or a snippet. -->
<script lang="ts">
  import type { Snippet } from 'svelte';

  let { value }: { value?: string | Snippet } = $props();
</script>

{#if typeof value === 'function'}{@render value()}{:else}{value}{/if}
