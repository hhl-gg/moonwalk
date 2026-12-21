<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Sidebar content. It sits on top on small screens. */
    sidebar: Snippet;
    /** Main content, rendered in `<main>`. */
    children?: Snippet;
  }

  let { sidebar, children, class: className, ...rest }: Props = $props();
</script>

<div {...rest} class={['ds-shell', className]}>
  <aside class="ds-shell__sidebar">{@render sidebar()}</aside>
  <main class="ds-shell__main">{@render children?.()}</main>
</div>
