<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Content from './internal/Content.svelte';
  import type { StatusTone } from './types.js';

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Surface style. Use `raised` for floating content only. */
    variant?: 'default' | 'muted' | 'raised' | StatusTone;
    title?: string | Snippet;
    /** Heading level of the title, to fit the outline of the page. */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** Actions at the bottom of the card. */
    footer?: Snippet;
    /** Element to render, such as `article`, `section` or `li`. */
    as?: string;
    children?: Snippet;
  }

  let {
    variant = 'default',
    title,
    headingLevel = 3,
    footer,
    as = 'div',
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<svelte:element
  this={as}
  {...rest}
  class={['ds-card', variant !== 'default' && `ds-card--${variant}`, className]}
>
  {#if title}
    <svelte:element this={`h${headingLevel}`} class="ds-card__title">
      <Content value={title} />
    </svelte:element>
  {/if}
  {@render children?.()}
  {#if footer}<div class="ds-card__footer">{@render footer()}</div>{/if}
</svelte:element>
