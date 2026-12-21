<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLUListElement> {
    /** Show a line between items. */
    divided?: boolean;
    /** `ListItem` components. */
    children?: Snippet;
  }

  let { divided = false, children, class: className, ...rest }: Props = $props();
</script>

<!-- Safari drops the list role when bullets are hidden, so it is set explicitly. -->
<!-- svelte-ignore a11y_no_redundant_roles -->
<ul {...rest} role="list" class={['ds-list', divided && 'ds-list--divided', className]}>
  {@render children?.()}
</ul>
