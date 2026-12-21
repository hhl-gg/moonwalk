import { type Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { ButtonVariant, Size } from './types.js';
interface Props extends Omit<HTMLButtonAttributes, 'size'> {
    /** Visual weight. Use one primary button per view. */
    variant?: ButtonVariant;
    /** Height: 28, 36 or 44px. */
    size?: Size;
    disabled?: boolean;
    /** Show a spinner and block interaction. */
    loading?: boolean;
    /** Take up the full width of the container. */
    fullWidth?: boolean;
    /** Render a link instead of a button. */
    href?: string;
    target?: HTMLAnchorAttributes['target'];
    rel?: string;
    /** Content before the label. */
    startIcon?: Snippet;
    /** Content after the label. */
    endIcon?: Snippet;
    children?: Snippet;
    /** The underlying element. */
    ref?: HTMLElement;
}
declare const Button: import("svelte").Component<Props, {}, "ref">;
type Button = ReturnType<typeof Button>;
export default Button;
