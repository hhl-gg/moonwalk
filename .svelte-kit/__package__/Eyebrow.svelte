<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** Element to render. */
    as?: string;
    children?: Snippet;
  }

  let { as = 'p', children, class: className, ...rest }: Props = $props();
</script>

<svelte:element this={as} {...rest} class={['ds-eyebrow', className]}>
  {@render children?.()}
</svelte:element>
