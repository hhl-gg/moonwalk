<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Content from './internal/Content.svelte';

  interface Props extends HTMLAttributes<HTMLElement> {
    /** Use `danger` for actions that destroy something. */
    tone?: 'neutral' | 'danger';
    /** Content before the label. */
    startIcon?: Snippet;
    /** Trailing text, such as a keyboard shortcut. */
    meta?: string | Snippet;
    disabled?: boolean;
    /** Render a link instead of a button. */
    href?: string;
    children?: Snippet;
  }

  let {
    tone = 'neutral',
    startIcon,
    meta,
    disabled = false,
    href,
    children,
    class: className,
    ...rest
  }: Props = $props();

  // A disabled link is not possible, so it becomes a disabled button.
  const link = $derived(href !== undefined && !disabled);
</script>

<svelte:element
  this={link ? 'a' : 'button'}
  {...rest}
  role="menuitem"
  tabindex={-1}
  type={link ? undefined : 'button'}
  href={link ? href : undefined}
  disabled={disabled || undefined}
  class={['ds-menu__item', tone === 'danger' && 'ds-menu__item--danger', className]}
>
  {@render startIcon?.()}
  {@render children?.()}
  {#if meta}<span class="ds-menu__meta"><Content value={meta} /></span>{/if}
</svelte:element>
