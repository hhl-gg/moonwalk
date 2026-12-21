import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Gap } from './types.js';
interface Props extends HTMLAttributes<HTMLElement> {
    /** Space between items: 8, 16, 32 or 80px. */
    gap?: Gap;
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
}
declare const Stack: import("svelte").Component<Props, {}, "">;
type Stack = ReturnType<typeof Stack>;
export default Stack;
