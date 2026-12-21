/** Status tones shared by badge, callout, card and others. */
export type StatusTone = 'info' | 'success' | 'warning' | 'danger';
export type Tone = 'neutral' | StatusTone;
export type Size = 'sm' | 'md' | 'lg';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
/** Space between items. */
export type Gap = 'sm' | 'md' | 'lg' | 'xl';
/** Attributes that Field passes to the control inside it. */
export interface FieldControl {
    id: string;
    required?: boolean;
    'aria-describedby'?: string;
    'aria-invalid'?: true;
}
export interface Option<T = string> {
    value: T;
    label: string;
    disabled?: boolean;
}
