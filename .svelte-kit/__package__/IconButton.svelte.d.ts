import type { ComponentProps, Snippet } from 'svelte';
import Button from './Button.svelte';
interface Props extends Omit<ComponentProps<typeof Button>, 'startIcon' | 'endIcon' | 'fullWidth' | 'loading'> {
    /** Accessible name, since the button has no visible text. */
    label: string;
    /** The icon. */
    children: Snippet;
}
declare const IconButton: import("svelte").Component<Props, {}, "ref">;
type IconButton = ReturnType<typeof IconButton>;
export default IconButton;
