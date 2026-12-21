import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { FieldControl } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label?: string | Snippet;
    /** Help text below the control. */
    hint?: string | Snippet;
    /** Error message. Replaces the hint and marks the control as invalid. */
    error?: string | Snippet;
    required?: boolean;
    /** The id of the control. Generated when left out. */
    id?: string;
    /** The control. Spread the attributes it receives onto the control. */
    children: Snippet<[FieldControl]>;
}
declare const Field: import("svelte").Component<Props, {}, "">;
type Field = ReturnType<typeof Field>;
export default Field;
