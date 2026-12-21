import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Tone } from './types.js';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** Status color. Say the status in the text as well. */
    tone?: Tone;
    /** Content before the label. */
    startIcon?: Snippet;
    children?: Snippet;
}
declare const Badge: import("svelte").Component<Props, {}, "">;
type Badge = ReturnType<typeof Badge>;
export default Badge;
