export interface TextFieldProps { label?: string; value?: string; onChange?: (v: string) => void; placeholder?: string; hint?: string; error?: string; type?: string; /** e.g. "RM" */ prefix?: string; }
export declare function TextField(props: TextFieldProps): JSX.Element;
