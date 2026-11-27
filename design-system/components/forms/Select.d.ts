export interface SelectProps { label?: string; value?: string; onChange?: (v: string) => void; options: { value: string; label: string }[]; error?: string; }
export declare function Select(props: SelectProps): JSX.Element;
