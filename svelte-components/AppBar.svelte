<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** Logo or name of the app. */
    start?: Snippet;
    /** Main navigation or search. */
    children?: Snippet;
    /** Account menu or main action. */
    end?: Snippet;
    /** Stay at the top while the page scrolls. */
    sticky?: boolean;
  }

  let { start, children, end, sticky = false, class: className, ...rest }: Props = $props();
</script>

<header {...rest} class={['ds-app-bar', sticky && 'ds-app-bar--sticky', className]}>
  {#if start}<div class="ds-app-bar__start">{@render start()}</div>{/if}
  {#if children}<div class="ds-app-bar__content">{@render children()}</div>{/if}
  {#if end}<div class="ds-app-bar__end">{@render end()}</div>{/if}
</header>
