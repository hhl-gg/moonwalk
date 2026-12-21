<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** Push items to both ends. */
    between?: boolean;
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
  }

  let { between = false, as = 'div', children, class: className, ...rest }: Props = $props();
</script>

<svelte:element this={as} {...rest} class={['ds-cluster', between && 'ds-cluster--between', className]}>
  {@render children?.()}
</svelte:element>
