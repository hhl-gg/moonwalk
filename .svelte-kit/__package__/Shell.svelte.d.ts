import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Sidebar content. It sits on top on small screens. */
    sidebar: Snippet;
    /** Main content, rendered in `<main>`. */
    children?: Snippet;
}
declare const Shell: import("svelte").Component<Props, {}, "">;
type Shell = ReturnType<typeof Shell>;
export default Shell;
