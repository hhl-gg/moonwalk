<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import Button from './Button.svelte';
  import Icon from './internal/Icon.svelte';
  import { pages } from './internal/pages.js';
  import type { Size } from './types.js';

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'onchange'> {
    /** Number of pages. */
    count: number;
    /** Current page, starting at 1. */
    page?: number;
    /** Called with the new page. */
    onchange?: (page: number) => void;
    /** Returns the URL of a page. Turns the buttons into links. */
    href?: (page: number) => string;
    /** Pages shown on each side of the current one. */
    siblingCount?: number;
    /** Pages always shown at the start and end. */
    boundaryCount?: number;
    size?: Size;
    disabled?: boolean;
    /** Accessible name of the navigation. */
    label?: string;
    previousLabel?: string;
    nextLabel?: string;
    /** Accessible name of a page button. */
    pageLabel?: (page: number) => string;
  }

  let {
    count,
    page = $bindable(),
    onchange,
    href,
    siblingCount = 1,
    boundaryCount = 1,
    size = 'md',
    disabled = false,
    label = 'Pagination',
    previousLabel = 'Previous page',
    nextLabel = 'Next page',
    pageLabel = (number) => `Page ${number}`,
    ...rest
  }: Props = $props();

  const current = $derived(page ?? 1);
  const items = $derived(pages(current, count, siblingCount, boundaryCount));

  function select(next: number) {
    if (next === current) return;
    page = next;
    onchange?.(next);
  }
</script>

{#snippet link(target: number, name: string, inactive: boolean, icon?: 'chevron-left' | 'chevron-right')}
  <Button
    variant="ghost"
    {size}
    class="ds-pagination__link"
    disabled={disabled || inactive}
    href={href?.(target)}
    aria-label={name}
    aria-current={!icon && target === current ? 'page' : undefined}
    onclick={() => select(target)}
  >
    {#if icon}<Icon name={icon} />{:else}{target}{/if}
  </Button>
{/snippet}

<nav {...rest} aria-label={label}>
  <ul class="ds-pagination">
    <li>{@render link(current - 1, previousLabel, current <= 1, 'chevron-left')}</li>
    {#each items as item, index (index)}
      {#if item === null}
        <li class="ds-pagination__gap" aria-hidden="true">…</li>
      {:else}
        <li>{@render link(item, pageLabel(item), false)}</li>
      {/if}
    {/each}
    <li>{@render link(current + 1, nextLabel, current >= count, 'chevron-right')}</li>
  </ul>
</nav>
