import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLElement> {
    /** Minimum column width, as a CSS length. */
    min?: string;
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
}
declare const Grid: import("svelte").Component<Props, {}, "">;
type Grid = ReturnType<typeof Grid>;
export default Grid;
