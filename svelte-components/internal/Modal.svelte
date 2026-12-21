<!-- Shared by Dialog and Drawer. -->
<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { HTMLDialogAttributes } from 'svelte/elements';

  export interface ModalProps extends Omit<HTMLDialogAttributes, 'title' | 'open' | 'onclose'> {
    /** Bind this to open and close it. */
    open?: boolean;
    title: string | Snippet;
    /** Read by screen readers when it opens. */
    description?: string | Snippet;
    /** Buttons at the bottom. */
    actions?: Snippet;
    /** Allow closing with Esc, the close button or a click outside. */
    dismissible?: boolean;
    /** Called after it has closed, for any reason. */
    onclose?: () => void;
    /** Accessible name of the close button. */
    closeLabel?: string;
    children?: Snippet;
    /** The underlying `<dialog>`. */
    ref?: HTMLDialogElement;
  }
</script>

<script lang="ts">
  import IconButton from '../IconButton.svelte';
  import Content from './Content.svelte';
  import Icon from './Icon.svelte';

  const uid = $props.id();
  let {
    open = $bindable(),
    title,
    description,
    actions,
    dismissible = true,
    onclose,
    closeLabel = 'Close',
    children,
    ref = $bindable(),
    ...rest
  }: ModalProps = $props();

  let pressedOutside = false;

  $effect(() => {
    if (!ref || Boolean(open) === ref.open) return;
    if (open) ref.showModal();
    else ref.close();
  });
</script>

<!-- Esc is the keyboard equivalent of clicking outside. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
  {...rest}
  bind:this={ref}
  aria-labelledby={`${uid}-title`}
  aria-describedby={description ? `${uid}-description` : undefined}
  onkeydown={(event) => {
    // Browsers let a second Esc through when only the cancel event is blocked.
    if (event.key === 'Escape' && !dismissible) event.preventDefault();
  }}
  oncancel={(event) => {
    // The event also bubbles up from file inputs inside.
    if (event.target === ref && !dismissible) event.preventDefault();
  }}
  onclose={(event) => {
    if (event.target !== ref) return;
    // This event is late: the dialog may already be open again.
    if (!ref?.open) open = false;
    onclose?.();
  }}
  onpointerdown={(event) => (pressedOutside = event.target === ref)}
  onclick={(event) => {
    // Selecting text and releasing outside should not close it.
    if (dismissible && pressedOutside && event.target === ref) open = false;
    pressedOutside = false;
  }}
>
  <div class="ds-dialog__panel">
    <div class="ds-dialog__header">
      <h2 class="ds-dialog__title" id={`${uid}-title`}><Content value={title} /></h2>
      {#if dismissible}
        <IconButton
          class="ds-dialog__close"
          size="sm"
          label={closeLabel}
          onclick={() => (open = false)}
        >
          <Icon name="close" />
        </IconButton>
      {/if}
    </div>
    <div class="ds-dialog__body">
      {#if description}
        <div class="ds-dialog__description" id={`${uid}-description`}>
          <Content value={description} />
        </div>
      {/if}
      {@render children?.()}
    </div>
    {#if actions}<div class="ds-dialog__footer">{@render actions()}</div>{/if}
  </div>
</dialog>
