<!-- Label, hint and error next to a checkbox, radio or switch. -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { FieldControl } from '../types.js';
  import Content from './Content.svelte';

  interface Props {
    label?: string | Snippet;
    hint?: string | Snippet;
    error?: string | Snippet;
    required?: boolean | null;
    id?: string;
    children: Snippet<[FieldControl]>;
  }

  const uid = $props.id();
  let { label, hint, error, required, id = uid, children }: Props = $props();

  const note = $derived(error || hint);
</script>

<div class="ds-choice">
  {@render children({
    id,
    required: required || undefined,
    'aria-describedby': note ? `${id}-note` : undefined,
    'aria-invalid': error ? true : undefined,
  })}
  {#if label || note}
    <div class="ds-choice__text">
      {#if label}
        <label class="ds-choice__label" for={id}>
          <Content value={label} />
          {#if required}<span class="ds-field__required" aria-hidden="true">*</span>{/if}
        </label>
      {/if}
      {#if note}
        <div class={error ? 'ds-field__error' : 'ds-field__hint'} id={`${id}-note`}>
          <Content value={note} />
        </div>
      {/if}
    </div>
  {/if}
</div>
