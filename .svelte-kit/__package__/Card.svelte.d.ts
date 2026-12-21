import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { StatusTone } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Surface style. Use `raised` for floating content only. */
    variant?: 'default' | 'muted' | 'raised' | StatusTone;
    title?: string | Snippet;
    /** Heading level of the title, to fit the outline of the page. */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** Actions at the bottom of the card. */
    footer?: Snippet;
    /** Element to render, such as `article`, `section` or `li`. */
    as?: string;
    children?: Snippet;
}
declare const Card: import("svelte").Component<Props, {}, "">;
type Card = ReturnType<typeof Card>;
export default Card;
