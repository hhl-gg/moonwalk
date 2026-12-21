<script lang="ts">
  import Modal, { type ModalProps } from './internal/Modal.svelte';
  import type { Size } from './types.js';

  interface Props extends ModalProps {
    /** Width: 24, 32 or 48rem. */
    size?: Size;
  }

  let {
    open = $bindable(),
    ref = $bindable(),
    size = 'md',
    class: className,
    ...rest
  }: Props = $props();
</script>

<Modal
  {...rest}
  bind:open
  bind:ref
  class={['ds-dialog', size !== 'md' && `ds-dialog--${size}`, className]}
/>
