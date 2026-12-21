<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Gap } from './types.js';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** Space between items: 8, 16, 32 or 80px. */
    gap?: Gap;
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
  }

  let { gap = 'md', as = 'div', children, class: className, ...rest }: Props = $props();
</script>

<svelte:element this={as} {...rest} class={['ds-stack', gap !== 'md' && `ds-stack--${gap}`, className]}>
  {@render children?.()}
</svelte:element>
