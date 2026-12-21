<script lang="ts">
  import type { ComponentProps, Snippet } from 'svelte';
  import Button from './Button.svelte';

  interface Props
    extends Omit<ComponentProps<typeof Button>, 'startIcon' | 'endIcon' | 'fullWidth' | 'loading'> {
    /** Accessible name, since the button has no visible text. */
    label: string;
    /** The icon. */
    children: Snippet;
  }

  let {
    label,
    variant = 'ghost',
    ref = $bindable(),
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<Button bind:ref {variant} {...rest} class={['ds-button--icon', className]} aria-label={label}>
  {@render children()}
</Button>
