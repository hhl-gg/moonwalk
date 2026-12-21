<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLProgressAttributes } from 'svelte/elements';
  import Content from './internal/Content.svelte';

  interface Props extends Omit<HTMLProgressAttributes, 'id' | 'value'> {
    id?: string;
    /** Visible label. Without one, pass `aria-label`. */
    label?: string | Snippet;
    /** Leave out when the duration is unknown. */
    value?: number;
    max?: number;
    /** Show the percentage next to the label. */
    showValue?: boolean;
  }

  const uid = $props.id();
  let {
    label,
    value,
    max = 100,
    showValue = false,
    id = uid,
    class: className,
    ...rest
  }: Props = $props();

  const percentage = $derived(
    value === undefined ? undefined : Math.round((Math.min(Math.max(value, 0), max) / max) * 100),
  );
</script>

<div class="ds-field">
  {#if label || (showValue && percentage !== undefined)}
    <div class="ds-progress__header">
      {#if label}<label for={id}><Content value={label} /></label>{/if}
      {#if showValue && percentage !== undefined}
        <span class="ds-progress__value" aria-hidden="true">{percentage}%</span>
      {/if}
    </div>
  {/if}
  <progress {...rest} {id} {value} {max} class={['ds-progress', className]}></progress>
</div>
