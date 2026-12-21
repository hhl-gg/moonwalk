import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Tone } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Status color. Say the status in the text as well. */
    tone?: Tone;
    title?: string | Snippet;
    /** Replaces the default icon of the tone. Pass `false` for no icon. */
    icon?: Snippet | false;
    /** Buttons or links below the message. */
    action?: Snippet;
    /** Shows a close button. Remove the callout in this handler. */
    onclose?: () => void;
    /** Accessible name of the close button. */
    closeLabel?: string;
    children?: Snippet;
}
declare const Callout: import("svelte").Component<Props, {}, "">;
type Callout = ReturnType<typeof Callout>;
export default Callout;
