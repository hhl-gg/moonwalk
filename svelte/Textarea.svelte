<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import Field from './Field.svelte';

  interface Props extends Omit<HTMLTextareaAttributes, 'id'> {
    id?: string;
    /** Visible label. Without one, pass `aria-label`. */
    label?: string | Snippet;
    /** Help text below the textarea. */
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the textarea as invalid. */
    error?: string | Snippet;
    value?: string | null;
    /** Visible lines of text. */
    rows?: number;
    /** Grow with the content, where the browser supports it. */
    autosize?: boolean;
    /** The underlying textarea. */
    ref?: HTMLTextAreaElement;
  }

  let {
    label,
    hint,
    error,
    required,
    id,
    value = $bindable(),
    rows = 3,
    autosize = false,
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();
</script>

<Field {label} {hint} {error} required={required ?? false} {id}>
  {#snippet children(control)}
    <textarea
      {...rest}
      {...control}
      {rows}
      bind:this={ref}
      bind:value
      class={['ds-input ds-textarea', autosize && 'ds-textarea--auto', className]}
      style:min-height={autosize ? `calc(${rows}lh + 1rem + 2px)` : undefined}
    ></textarea>
  {/snippet}
</Field>
