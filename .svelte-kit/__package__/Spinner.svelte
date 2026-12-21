<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Size } from './types.js';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** Announced to screen readers. Pass an empty string if nearby text already says it. */
    label?: string;
    size?: Size;
  }

  let { label = 'Loading', size = 'md', class: className, ...rest }: Props = $props();
</script>

<span
  {...rest}
  class={['ds-spinner', size !== 'md' && `ds-spinner--${size}`, className]}
  role={label ? 'status' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
></span>
