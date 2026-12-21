<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Choice from './internal/Choice.svelte';

  interface Props extends Omit<HTMLInputAttributes, 'id' | 'type'> {
    id?: string;
    /** Visible label. Without one, pass `aria-label`. */
    label?: string | Snippet;
    /** Help text below the label. */
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the control as invalid. */
    error?: string | Snippet;
    checked?: boolean;
    /** Neither on nor off, such as "select all" with only some selected. */
    indeterminate?: boolean;
    /** The underlying input. */
    ref?: HTMLInputElement;
  }

  let {
    label,
    hint,
    error,
    required,
    id,
    checked = $bindable(),
    indeterminate = $bindable(),
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();
</script>

<Choice {label} {hint} {error} {required} {id}>
  {#snippet children(control)}
    <input
      {...rest}
      {...control}
      type="checkbox"
      bind:indeterminate
      bind:this={ref}
      bind:checked
      class={['ds-checkbox', className]}
    />
  {/snippet}
</Choice>
