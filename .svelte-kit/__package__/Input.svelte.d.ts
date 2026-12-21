import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'id'> {
    id?: string;
    /** Visible label. Without one, pass `aria-label`. */
    label?: string | Snippet;
    /** Help text below the input. */
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the input as invalid. */
    error?: string | Snippet;
    value?: string | number | null;
    /** The underlying input. */
    ref?: HTMLInputElement;
}
declare const Input: import("svelte").Component<Props, {}, "ref" | "value">;
type Input = ReturnType<typeof Input>;
export default Input;
