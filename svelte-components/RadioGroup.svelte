<script lang="ts" generics="T = string">
  import { setContext, type Snippet } from 'svelte';
  import type { HTMLFieldsetAttributes } from 'svelte/elements';
  import Content from './internal/Content.svelte';
  import { radioGroupKey, type RadioGroupContext } from './internal/context.js';
  import Radio from './Radio.svelte';
  import type { Option } from './types.js';

  interface Props extends Omit<HTMLFieldsetAttributes, 'onchange'> {
    /** Describes the choice. Rendered as the legend. */
    label: string | Snippet;
    /** The selected value. */
    value?: T;
    /** The options. For hints or custom labels, use `Radio` children instead. */
    options?: Option<T>[];
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the group as invalid. */
    error?: string | Snippet;
    orientation?: 'vertical' | 'horizontal';
    required?: boolean;
    disabled?: boolean;
    /** Name used in form data. Generated when left out. */
    name?: string;
    /** Called with the new value. */
    onchange?: (value: T) => void;
    children?: Snippet;
  }

  const uid = $props.id();
  let {
    label,
    value = $bindable(),
    options = [],
    hint,
    error,
    orientation = 'vertical',
    required = false,
    disabled = false,
    name = uid,
    onchange,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const note = $derived(error || hint);

  setContext<RadioGroupContext>(radioGroupKey, {
    get name() {
      return name;
    },
    get value() {
      return value;
    },
    get disabled() {
      return disabled;
    },
    get required() {
      return required;
    },
    select(next) {
      value = next as T;
      onchange?.(next as T);
    },
  });
</script>

<fieldset
  {...rest}
  role="radiogroup"
  class={['ds-radio-group', orientation === 'horizontal' && 'ds-radio-group--row', className]}
  aria-required={required || undefined}
  aria-invalid={error ? true : undefined}
  aria-describedby={note ? `${uid}-note` : undefined}
>
  <legend class="ds-radio-group__label">
    <Content value={label} />
    {#if required}<span class="ds-field__required" aria-hidden="true">*</span>{/if}
  </legend>
  <div class="ds-radio-group__items">
    {#each options as option (option.value)}
      <Radio value={option.value} label={option.label} disabled={option.disabled} />
    {/each}
    {@render children?.()}
  </div>
  {#if note}
    <div
      class={['ds-radio-group__note', error ? 'ds-field__error' : 'ds-field__hint']}
      id={`${uid}-note`}
    >
      <Content value={note} />
    </div>
  {/if}
</fieldset>
