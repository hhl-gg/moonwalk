import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLElement> {
    /** Element to render. */
    as?: string;
    children?: Snippet;
}
declare const Eyebrow: import("svelte").Component<Props, {}, "">;
type Eyebrow = ReturnType<typeof Eyebrow>;
export default Eyebrow;
