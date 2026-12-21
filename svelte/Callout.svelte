<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import IconButton from './IconButton.svelte';
  import Content from './internal/Content.svelte';
  import Icon from './internal/Icon.svelte';
  import type { Tone } from './types.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Status color. Say the status in the text as well. */
    tone?: Tone;
    title?: string | Snippet;
    /** Replaces the default icon of the tone. Pass `false` for no icon. */
    icon?: Snippet | false;
    /** Buttons or links below the message. */
    action?: Snippet;
    /** Shows a close button. Remove the callout in this handler. */
    onclose?: () => void;
    /** Accessible name of the close button. */
    closeLabel?: string;
    children?: Snippet;
  }

  let {
    tone = 'neutral',
    title,
    icon,
    action,
    onclose,
    closeLabel = 'Dismiss',
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<!-- Pass role="alert" or role="status" when the callout appears after the page has loaded. -->
<div {...rest} class={['ds-callout', tone !== 'neutral' && `ds-callout--${tone}`, className]}>
  {#if icon}
    <span class="ds-callout__icon">{@render icon()}</span>
  {:else if icon !== false}
    <Icon name={tone === 'neutral' ? 'info' : tone} class="ds-callout__icon" />
  {/if}
  <div class="ds-callout__body">
    {#if title}<div class="ds-callout__title"><Content value={title} /></div>{/if}
    {#if children}<div>{@render children()}</div>{/if}
    {#if action}<div class="ds-callout__action">{@render action()}</div>{/if}
  </div>
  {#if onclose}
    <IconButton label={closeLabel} size="sm" class="ds-callout__close" onclick={() => onclose()}>
      <Icon name="close" />
    </IconButton>
  {/if}
</div>
