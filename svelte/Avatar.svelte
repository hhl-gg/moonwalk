<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Size } from './types.js';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** Accessible name, also used for the initials. Pass an empty string if the name is next to it. */
    name: string;
    /** Image URL. The initials show if it is missing or fails to load. */
    src?: string;
    /** Replaces the initials, such as an icon. */
    children?: Snippet;
    /** 28, 36 or 44px. */
    size?: Size;
    shape?: 'circle' | 'rounded';
  }

  let {
    name,
    src,
    children,
    size = 'md',
    shape = 'circle',
    class: className,
    ...rest
  }: Props = $props();

  // Remembers which URL failed, so a new one gets its own chance.
  let failed = $state<string>();
  const initials = $derived.by(() => {
    const words = name.trim().split(/\s+/);
    const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words;
    return letters.map((word) => [...word][0] ?? '').join('');
  });
</script>

<span
  {...rest}
  class={[
    'ds-avatar',
    size !== 'md' && `ds-avatar--${size}`,
    shape === 'rounded' && 'ds-avatar--rounded',
    className,
  ]}
  role={name ? 'img' : undefined}
  aria-label={name || undefined}
  aria-hidden={name ? undefined : 'true'}
>
  {#if src && failed !== src}
    <img class="ds-avatar__image" {src} alt="" onerror={() => (failed = src)} />
  {:else if children}
    {@render children()}
  {:else}
    {initials}
  {/if}
</span>
