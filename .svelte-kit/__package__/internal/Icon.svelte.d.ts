declare const paths: {
    info: string;
    success: string;
    warning: string;
    danger: string;
    close: string;
    'chevron-left': string;
    'chevron-right': string;
    'chevron-down': string;
};
export type IconName = keyof typeof paths;
type $$ComponentProps = {
    name: IconName;
    class?: string;
};
declare const Icon: import("svelte").Component<$$ComponentProps, {}, "">;
type Icon = ReturnType<typeof Icon>;
export default Icon;
