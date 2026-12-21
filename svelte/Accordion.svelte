<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLDetailsAttributes } from 'svelte/elements';
  import Content from './internal/Content.svelte';
  import Icon from './internal/Icon.svelte';

  interface Props extends Omit<HTMLDetailsAttributes, 'title'> {
    /** Always visible. Click it to show or hide the content. */
    title: string | Snippet;
    open?: boolean;
    /** Accordions with the same name close each other. */
    name?: string;
    disabled?: boolean;
    children?: Snippet;
    /** The underlying `<details>`. */
    ref?: HTMLDetailsElement;
  }

  let {
    title,
    open = $bindable(),
    disabled = false,
    children,
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();
</script>

<details {...rest} bind:this={ref} bind:open class={['ds-accordion', className]}>
  <summary
    class="ds-accordion__summary"
    aria-disabled={disabled || undefined}
    tabindex={disabled ? -1 : undefined}
    onclick={(event) => disabled && event.preventDefault()}
  >
    <Content value={title} />
    <Icon name="chevron-down" class="ds-accordion__icon" />
  </summary>
  <div class="ds-accordion__content">{@render children?.()}</div>
</details>
