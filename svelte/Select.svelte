<!-- A native select. For search or multiple values, use a dedicated library. -->
<script lang="ts" generics="T = string">
  import type { Snippet } from 'svelte';
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import Field from './Field.svelte';
  import type { Option } from './types.js';

  interface Props extends Omit<HTMLSelectAttributes, 'id' | 'value' | 'multiple' | 'size'> {
    id?: string;
    /** Visible label. Without one, pass `aria-label`. */
    label?: string | Snippet;
    /** Help text below the select. */
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the select as invalid. */
    error?: string | Snippet;
    /** The selected value. */
    value?: T;
    /** The options. For groups, use `<optgroup>` and `<option>` children instead. */
    options?: Option<T>[];
    /** Shown until a value is chosen. Without it, the first option is selected. */
    placeholder?: string;
    children?: Snippet;
    /** The underlying select. */
    ref?: HTMLSelectElement;
  }

  let {
    label,
    hint,
    error,
    required,
    id,
    value = $bindable(),
    options = [],
    placeholder,
    children: optionElements,
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();
</script>

<Field {label} {hint} {error} required={required ?? false} {id}>
  {#snippet children(control)}
    <select
      {...rest}
      {...control}
      bind:this={ref}
      bind:value={() => (placeholder ? (value ?? '') : value), (next) => (value = next as T)}
      class={['ds-input ds-select', className]}
    >
      {#if placeholder}<option value="" disabled hidden>{placeholder}</option>{/if}
      {#each options as option (option.value)}
        <option value={option.value} disabled={option.disabled}>{option.label}</option>
      {/each}
      {@render optionElements?.()}
    </select>
  {/snippet}
</Field>
