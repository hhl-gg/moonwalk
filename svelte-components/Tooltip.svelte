<!-- Extra information on hover and focus. Never put anything essential or clickable in it. -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    text: string;
    placement?: 'top' | 'bottom' | 'start' | 'end';
    /** A focusable element. Spread the attributes it receives onto it. */
    children: Snippet<[{ 'aria-describedby': string }]>;
  }

  const uid = $props.id();
  let { text, placement = 'top', children, class: className, ...rest }: Props = $props();

  let dismissed = $state(false);
  let active = $state(false);
  const reset = () => {
    dismissed = false;
    active = false;
  };
</script>

<!-- Esc hides the tooltip without moving the pointer or focus. -->
<svelte:document
  onkeydown={active ? (event) => event.key === 'Escape' && (dismissed = true) : undefined}
/>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<span
  {...rest}
  class={[
    'ds-tooltip',
    placement !== 'top' && `ds-tooltip--${placement}`,
    dismissed && 'ds-tooltip--dismissed',
    className,
  ]}
  onpointerenter={() => (active = true)}
  onpointerleave={reset}
  onfocusin={() => (active = true)}
  onfocusout={reset}
>
  {@render children({ 'aria-describedby': uid })}
  <span class="ds-tooltip__bubble" role="tooltip" id={uid}>{text}</span>
</span>
