<!-- One option of a RadioGroup. -->
<script lang="ts">
  import { getContext, type Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Choice from './internal/Choice.svelte';
  import { radioGroupKey, type RadioGroupContext } from './internal/context.js';

  interface Props extends Omit<HTMLInputAttributes, 'id' | 'type' | 'name' | 'checked' | 'value'> {
    id?: string;
    /** The group takes this value when the option is selected. */
    value: unknown;
    label?: string | Snippet;
    /** Help text below the label. */
    hint?: string | Snippet;
    /** The underlying input. */
    ref?: HTMLInputElement;
  }

  let {
    value,
    label,
    hint,
    id,
    disabled,
    onchange,
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();

  const group = getContext<RadioGroupContext | undefined>(radioGroupKey);
  if (!group) throw new Error('Moonwalk: <Radio> must be inside <RadioGroup>.');
</script>

<Choice {label} {hint} {id}>
  {#snippet children(control)}
    <input
      {...rest}
      {...control}
      bind:this={ref}
      type="radio"
      name={group.name}
      {value}
      checked={group.value === value}
      required={group.required}
      disabled={disabled || group.disabled}
      onchange={(event) => {
        group.select(value);
        onchange?.(event);
      }}
      class={['ds-radio', className]}
    />
  {/snippet}
</Choice>
