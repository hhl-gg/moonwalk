<!-- Put aria-busy="true" on the region that is loading; the skeleton itself is hidden. -->
<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'text' | 'circle' | 'rectangle';
    /** Any CSS length. */
    width?: string;
    /** Any CSS length. A circle only needs a width. */
    height?: string;
    /** Turn off the pulse. */
    still?: boolean;
  }

  let {
    variant = 'text',
    width,
    height,
    still = false,
    class: className,
    ...rest
  }: Props = $props();
</script>

<span
  {...rest}
  class={[
    'ds-skeleton',
    variant !== 'rectangle' && `ds-skeleton--${variant}`,
    still && 'ds-skeleton--still',
    className,
  ]}
  style:width
  style:height
  aria-hidden="true"
></span>
