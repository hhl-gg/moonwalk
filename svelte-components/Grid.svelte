<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** Minimum column width, as a CSS length. */
    min?: string;
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
  }

  let { min, as = 'div', children, class: className, ...rest }: Props = $props();
</script>

<svelte:element this={as} {...rest} class={['ds-grid', className]} style:--ds-grid-min={min}>
  {@render children?.()}
</svelte:element>
