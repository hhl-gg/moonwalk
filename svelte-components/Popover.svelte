<script lang="ts">
  import Popup, { type PopupProps } from './internal/Popup.svelte';

  let { open = $bindable(), ref = $bindable(), ...rest }: PopupProps = $props();
</script>

<Popup {...rest} bind:open bind:ref role="dialog" />
