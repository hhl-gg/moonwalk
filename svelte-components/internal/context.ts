import type { ButtonVariant, Size } from '../types.js';

export const buttonGroupKey = Symbol('moonwalk-button-group');

export interface ButtonGroupContext {
  readonly variant?: ButtonVariant;
  readonly size?: Size;
  readonly disabled?: boolean;
}

export const radioGroupKey = Symbol('moonwalk-radio-group');

export interface RadioGroupContext {
  readonly name: string;
  readonly value: unknown;
  readonly disabled: boolean;
  readonly required: boolean;
  select(value: unknown): void;
}
