export interface TaskRowProps { icon: string; title: string; fact: string; urgent?: boolean; /** agent can do it (else the merchant must) */ ai?: boolean; aiLabel?: string; youLabel?: string; onClick?: () => void; }
export declare function TaskRow(props: TaskRowProps): JSX.Element;
