<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** From the top level to the current page, which comes last. */
    items: { label: string; href?: string }[];
    /** Accessible name of the navigation. */
    label?: string;
    /** Collapse the middle when there are more items than this. */
    maxItems?: number;
    /** Accessible name of the button that shows the collapsed items. */
    expandLabel?: string;
  }

  let {
    items,
    label = 'Breadcrumbs',
    maxItems = Infinity,
    expandLabel = 'Show all levels',
    ...rest
  }: Props = $props();

  let expanded = $state(false);
  let list = $state<HTMLOListElement>();
  // The first item, the button and the last item always stay.
  const collapsed = $derived(!expanded && items.length > Math.max(maxItems, 2));
  const tail = $derived(collapsed ? items.length - Math.max(maxItems - 1, 1) : 1);

  function expand() {
    expanded = true;
    // The button is about to disappear; move focus to the first revealed link.
    requestAnimationFrame(() => list?.querySelectorAll<HTMLElement>('a')[1]?.focus());
  }
</script>

{#snippet crumb(item: Props['items'][number], index: number)}
  <li class="ds-breadcrumbs__item">
    {#if index === items.length - 1}
      <a class="ds-breadcrumbs__link" href={item.href} aria-current="page">{item.label}</a>
    {:else if item.href !== undefined}
      <a class="ds-breadcrumbs__link" href={item.href}>{item.label}</a>
    {:else}
      <span class="ds-breadcrumbs__link">{item.label}</span>
    {/if}
  </li>
{/snippet}

<nav {...rest} aria-label={label}>
  <ol class="ds-breadcrumbs" bind:this={list}>
    {#each items as item, index (index)}
      {#if index === 0 || index >= tail}
        {@render crumb(item, index)}
      {/if}
      {#if index === 0 && collapsed}
        <li class="ds-breadcrumbs__item">
          <button class="ds-breadcrumbs__link" type="button" aria-label={expandLabel} onclick={expand}>
            …
          </button>
        </li>
      {/if}
    {/each}
  </ol>
</nav>
