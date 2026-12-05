export interface FlowProps {
    value: number;
    format?: ((value: number) => string) | undefined;
    className?: string | undefined;
}
export declare function Flow({ value, format, className }: FlowProps): import("react").JSX.Element;
