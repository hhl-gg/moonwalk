<script lang="ts">
  import { setContext, type Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { buttonGroupKey, type ButtonGroupContext } from './internal/context.js';
  import type { ButtonVariant, Size } from './types.js';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Accessible name of the group. */
    label: string;
    /** Default variant of the buttons inside. */
    variant?: ButtonVariant;
    /** Default size of the buttons inside. */
    size?: Size;
    /** Disable all buttons inside. */
    disabled?: boolean;
    orientation?: 'horizontal' | 'vertical';
    /** Take up the full width, divided equally. */
    fullWidth?: boolean;
    children?: Snippet;
  }

  let {
    label,
    variant,
    size,
    disabled,
    orientation = 'horizontal',
    fullWidth = false,
    children,
    class: className,
    ...rest
  }: Props = $props();

  setContext<ButtonGroupContext>(buttonGroupKey, {
    get variant() {
      return variant;
    },
    get size() {
      return size;
    },
    get disabled() {
      return disabled;
    },
  });
</script>

<div
  {...rest}
  role="group"
  aria-label={label}
  class={[
    'ds-button-group',
    orientation === 'vertical' && 'ds-button-group--vertical',
    fullWidth && 'ds-button-group--block',
    className,
  ]}
>
  {@render children?.()}
</div>
