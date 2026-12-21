<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Field from './Field.svelte';

  interface Props extends Omit<HTMLInputAttributes, 'id'> {
    id?: string;
    /** Visible label. Without one, pass `aria-label`. */
    label?: string | Snippet;
    /** Help text below the input. */
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the input as invalid. */
    error?: string | Snippet;
    value?: string | number | null;
    /** The underlying input. */
    ref?: HTMLInputElement;
  }

  let {
    label,
    hint,
    error,
    required,
    id,
    value = $bindable(),
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();
</script>

<Field {label} {hint} {error} required={required ?? false} {id}>
  {#snippet children(control)}
    <input {...rest} {...control} bind:this={ref} bind:value class={['ds-input', className]} />
  {/snippet}
</Field>
