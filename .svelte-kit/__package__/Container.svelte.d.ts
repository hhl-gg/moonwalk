import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLElement> {
    /** Page width (78rem) or reading width (50rem). */
    width?: 'page' | 'prose';
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
}
declare const Container: import("svelte").Component<Props, {}, "">;
type Container = ReturnType<typeof Container>;
export default Container;
