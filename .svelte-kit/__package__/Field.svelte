<!-- Label, hint and error for a form control. Input, Textarea and Select already include it. -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Content from './internal/Content.svelte';
  import type { FieldControl } from './types.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label?: string | Snippet;
    /** Help text below the control. */
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the control as invalid. */
    error?: string | Snippet;
    required?: boolean;
    /** The id of the control. Generated when left out. */
    id?: string;
    /** The control. Spread the attributes it receives onto the control. */
    children: Snippet<[FieldControl]>;
  }

  const uid = $props.id();
  let {
    label,
    hint,
    error,
    required = false,
    id = uid,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const note = $derived(error || hint);
  const control = $derived<FieldControl>({
    id,
    required: required || undefined,
    'aria-describedby': note ? `${id}-note` : undefined,
    'aria-invalid': error ? true : undefined,
  });
</script>

<div {...rest} class={['ds-field', className]}>
  {#if label}
    <label class="ds-field__label" for={id}>
      <Content value={label} />
      {#if required}<span class="ds-field__required" aria-hidden="true">*</span>{/if}
    </label>
  {/if}
  {@render children(control)}
  {#if note}
    <div class={error ? 'ds-field__error' : 'ds-field__hint'} id={`${id}-note`}>
      <Content value={note} />
    </div>
  {/if}
</div>
