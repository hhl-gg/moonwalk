<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Tone } from './types.js';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** Status color. Say the status in the text as well. */
    tone?: Tone;
    /** Content before the label. */
    startIcon?: Snippet;
    children?: Snippet;
  }

  let { tone = 'neutral', startIcon, children, class: className, ...rest }: Props = $props();
</script>

<span {...rest} class={['ds-badge', tone !== 'neutral' && `ds-badge--${tone}`, className]}>
  {@render startIcon?.()}{@render children?.()}
</span>
