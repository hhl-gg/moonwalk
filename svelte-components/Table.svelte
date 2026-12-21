<!-- Styles a native table. Use class="ds-table__number" on numeric cells. -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLTableAttributes } from 'svelte/elements';

  interface Props extends HTMLTableAttributes {
    /** Describes the table. Always read by screen readers. */
    caption: string;
    /** Hide the caption visually, for example below a heading that says the same. */
    hideCaption?: boolean;
    density?: 'default' | 'compact';
    /** Highlight the row under the pointer. */
    hoverable?: boolean;
    /** Height at which the table starts to scroll below its header, as a CSS length. */
    maxHeight?: string;
    /** `<thead>`, `<tbody>` and `<tfoot>`. */
    children?: Snippet;
  }

  const uid = $props.id();
  let {
    caption,
    hideCaption = false,
    density = 'default',
    hoverable = false,
    maxHeight,
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<!-- Focusable, so the table can be scrolled with the keyboard. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  class="ds-table-container"
  role="region"
  aria-labelledby={`${uid}-caption`}
  tabindex="0"
  style:max-height={maxHeight}
>
  <table
    {...rest}
    class={[
      'ds-table',
      density === 'compact' && 'ds-table--compact',
      hoverable && 'ds-table--hoverable',
      maxHeight && 'ds-table--sticky',
      className,
    ]}
  >
    <caption id={`${uid}-caption`} class={{ 'ds-visually-hidden': hideCaption }}>{caption}</caption>
    {@render children?.()}
  </table>
</div>
