<script lang="ts">
  import { getContext, type Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import Spinner from './Spinner.svelte';
  import { buttonGroupKey, type ButtonGroupContext } from './internal/context.js';
  import type { ButtonVariant, Size } from './types.js';

  interface Props extends Omit<HTMLButtonAttributes, 'size'> {
    /** Visual weight. Use one primary button per view. */
    variant?: ButtonVariant;
    /** Height: 28, 36 or 44px. */
    size?: Size;
    disabled?: boolean;
    /** Show a spinner and block interaction. */
    loading?: boolean;
    /** Take up the full width of the container. */
    fullWidth?: boolean;
    /** Render a link instead of a button. */
    href?: string;
    target?: HTMLAnchorAttributes['target'];
    rel?: string;
    /** Content before the label. */
    startIcon?: Snippet;
    /** Content after the label. */
    endIcon?: Snippet;
    children?: Snippet;
    /** The underlying element. */
    ref?: HTMLElement;
  }

  const group = getContext<ButtonGroupContext | undefined>(buttonGroupKey);

  let {
    variant: ownVariant,
    size: ownSize,
    disabled: ownDisabled,
    loading = false,
    fullWidth = false,
    href,
    type = 'button',
    startIcon,
    endIcon,
    children,
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();

  // Derived rather than defaults, so changes to the group reach the button.
  const variant = $derived(ownVariant ?? group?.variant ?? 'secondary');
  const size = $derived(ownSize ?? group?.size ?? 'md');
  const disabled = $derived(ownDisabled ?? group?.disabled ?? false);
  const inactive = $derived(disabled || loading);
</script>

<!-- A link has no disabled state, so an inactive one loses its href. -->
<svelte:element
  this={href === undefined ? 'button' : 'a'}
  bind:this={ref}
  {...rest}
  class={[
    'ds-button',
    variant !== 'secondary' && `ds-button--${variant}`,
    size !== 'md' && `ds-button--${size}`,
    fullWidth && 'ds-button--block',
    className,
  ]}
  type={href === undefined ? type : undefined}
  disabled={href === undefined && inactive ? true : undefined}
  href={inactive ? undefined : href}
  role={href !== undefined && inactive ? 'link' : rest.role}
  aria-disabled={href !== undefined && inactive ? 'true' : undefined}
  aria-busy={loading ? 'true' : undefined}
>
  {#if loading}<Spinner size="sm" label="" />{:else}{@render startIcon?.()}{/if}
  {@render children?.()}
  {@render endIcon?.()}
</svelte:element>
