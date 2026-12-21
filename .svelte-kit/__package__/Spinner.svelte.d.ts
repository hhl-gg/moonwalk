import type { HTMLAttributes } from 'svelte/elements';
import type { Size } from './types.js';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** Announced to screen readers. Pass an empty string if nearby text already says it. */
    label?: string;
    size?: Size;
}
declare const Spinner: import("svelte").Component<Props, {}, "">;
type Spinner = ReturnType<typeof Spinner>;
export default Spinner;
