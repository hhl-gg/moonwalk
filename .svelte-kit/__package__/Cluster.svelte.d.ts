import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLElement> {
    /** Push items to both ends. */
    between?: boolean;
    /** Element to render, such as `section` or `ul`. */
    as?: string;
    children?: Snippet;
}
declare const Cluster: import("svelte").Component<Props, {}, "">;
type Cluster = ReturnType<typeof Cluster>;
export default Cluster;
