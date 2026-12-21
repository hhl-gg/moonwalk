<script lang="ts">
  import Modal, { type ModalProps } from './internal/Modal.svelte';

  interface Props extends ModalProps {
    /** Edge of the screen it slides in from. */
    side?: 'start' | 'end';
  }

  let {
    open = $bindable(),
    ref = $bindable(),
    side = 'end',
    class: className,
    ...rest
  }: Props = $props();
</script>

<Modal
  {...rest}
  bind:open
  bind:ref
  class={['ds-drawer', side === 'start' && 'ds-drawer--start', className]}
/>
