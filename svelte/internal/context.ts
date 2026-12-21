import type { ButtonVariant, Size } from '../types.js';

export const buttonGroupKey = Symbol('moonwalk-button-group');

export interface ButtonGroupContext {
  readonly variant?: ButtonVariant;
  readonly size?: Size;
  readonly disabled?: boolean;
}
