<!-- A list of actions. Put `MenuItem` components and `<hr />` separators inside. -->
<script lang="ts">
  import Popup, { type PopupProps } from './internal/Popup.svelte';

  let {
    open = $bindable(),
    ref = $bindable(),
    ontoggle,
    onkeydown,
    onclick,
    class: className,
    ...rest
  }: PopupProps = $props();

  let typed = '';
  let timer: ReturnType<typeof setTimeout>;

  const items = () => [...(ref?.querySelectorAll<HTMLElement>('[role=menuitem]:not(:disabled)') ?? [])];

  function navigate(event: KeyboardEvent) {
    const list = items();
    const index = list.indexOf(document.activeElement as HTMLElement);
    const targets: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowUp: index < 0 ? list.length - 1 : index - 1,
      Home: 0,
      End: list.length - 1,
    };

    if (event.key in targets && list.length) {
      event.preventDefault();
      list[(targets[event.key] + list.length) % list.length].focus();
    } else if (event.key === 'Tab') {
      open = false;
    } else if (event.key.length === 1 && event.key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      // Typing jumps to the next item that starts with those letters.
      typed += event.key.toLowerCase();
      clearTimeout(timer);
      timer = setTimeout(() => (typed = ''), 500);
      const from = typed.length === 1 ? index + 1 : Math.max(index, 0);
      [...list.slice(from), ...list.slice(0, from)]
        .find((item) => item.textContent?.trim().toLowerCase().startsWith(typed))
        ?.focus();
    }
  }
</script>

<Popup
  {...rest}
  bind:open
  bind:ref
  role="menu"
  class={['ds-menu', className]}
  ontoggle={(event) => {
    if (event.newState === 'open') items()[0]?.focus();
    ontoggle?.(event);
  }}
  onkeydown={(event) => {
    navigate(event);
    onkeydown?.(event);
  }}
  onclick={(event) => {
    // Choosing an item closes the menu.
    if ((event.target as HTMLElement).closest('[role=menuitem]')) open = false;
    onclick?.(event);
  }}
/>
