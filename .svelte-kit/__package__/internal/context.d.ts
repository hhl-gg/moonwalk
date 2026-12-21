import type { ButtonVariant, Size } from '../types.js';
export declare const buttonGroupKey: unique symbol;
export interface ButtonGroupContext {
    readonly variant?: ButtonVariant;
    readonly size?: Size;
    readonly disabled?: boolean;
}
