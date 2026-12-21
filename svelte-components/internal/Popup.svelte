<!-- Shared by Popover and Menu: a trigger and a panel in the top layer. -->
<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { Placement, TriggerProps } from '../types.js';

  export interface PopupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'popover'> {
    /** Bind this to open and close it from code. */
    open?: boolean;
    /** Accessible name of the panel. */
    label: string;
    /** The button. Spread the attributes it receives onto a `Button`. */
    trigger: Snippet<[TriggerProps]>;
    /** Preferred position. Flips when there is no room. */
    placement?: Placement;
    children?: Snippet;
    /** The panel. */
    ref?: HTMLDivElement;
  }
</script>

<script lang="ts">
  const uid = $props.id();
  let {
    open = $bindable(),
    label,
    trigger,
    placement = 'bottom-start',
    children,
    ref = $bindable(),
    role,
    ontoggle,
    class: className,
    ...rest
  }: PopupProps & { role: 'dialog' | 'menu' } = $props();

  const anchor = `--ds-anchor-${uid}`;

  $effect(() => {
    if (!ref || Boolean(open) === ref.matches(':popover-open')) return;
    if (open) ref.showPopover();
    else ref.hidePopover();
  });
</script>

{@render trigger({
  popovertarget: `${uid}-popup`,
  'aria-haspopup': role,
  'aria-expanded': Boolean(open),
  style: `anchor-name: ${anchor}`,
})}

<div
  {...rest}
  bind:this={ref}
  id={`${uid}-popup`}
  popover="auto"
  {role}
  aria-label={label}
  tabindex="-1"
  class={['ds-popover', placement !== 'bottom-start' && `ds-popover--${placement}`, className]}
  style:position-anchor={anchor}
  ontoggle={(event) => {
    // Popovers inside this one bubble no toggle event, but stay safe.
    if (event.target !== ref) return;
    open = event.newState === 'open';
    ontoggle?.(event);
  }}
>
  {@render children?.()}
</div>
