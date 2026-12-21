<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes, MouseEventHandler } from 'svelte/elements';
  import Content from './internal/Content.svelte';

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onclick'> {
    title: string | Snippet;
    description?: string | Snippet;
    /** Leading image, avatar or icon. */
    media?: Snippet;
    /** Trailing text or badge inside the row. */
    meta?: string | Snippet;
    /** Trailing button, separate from the row so both can be clicked. */
    action?: Snippet;
    /** Makes the row a link. */
    href?: string;
    /** Makes the row a button, or runs when the link is clicked. */
    onclick?: MouseEventHandler<HTMLElement>;
    /** Marks the current page for a link, or the pressed state for a button. */
    selected?: boolean;
    /** Only for rows with `onclick` and no `href`. */
    disabled?: boolean;
  }

  let {
    title,
    description,
    media,
    meta,
    action,
    href,
    onclick,
    selected,
    disabled = false,
    class: className,
    ...rest
  }: Props = $props();

  const tag = $derived(href !== undefined ? 'a' : onclick ? 'button' : 'div');
</script>

<li class={['ds-list__item', className]}>
  <svelte:element
    this={tag}
    {...rest}
    {href}
    {onclick}
    role={undefined}
    class="ds-list__row"
    type={tag === 'button' ? 'button' : undefined}
    disabled={tag === 'button' && disabled ? true : undefined}
    aria-current={tag === 'a' && selected ? 'page' : undefined}
    aria-pressed={tag === 'button' ? selected : undefined}
  >
    {#if media}<span class="ds-list__media">{@render media()}</span>{/if}
    <span class="ds-list__text">
      <span class="ds-list__title"><Content value={title} /></span>
      {#if description}
        <span class="ds-list__description"><Content value={description} /></span>
      {/if}
    </span>
    {#if meta}<span class="ds-list__meta"><Content value={meta} /></span>{/if}
  </svelte:element>
  {@render action?.()}
</li>
