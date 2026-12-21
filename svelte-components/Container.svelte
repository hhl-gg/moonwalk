<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** Page width (78rem) or reading width (50rem). */
    width?: 'page' | 'prose';
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
  }

  let { width = 'page', as = 'div', children, class: className, ...rest }: Props = $props();
</script>

<svelte:element this={as} {...rest} class={['ds-container', width === 'prose' && 'ds-container--prose', className]}>
  {@render children?.()}
</svelte:element>
