export interface IconButtonProps { icon: string; /** accessible name + tooltip */ label: string; size?: 26 | 28 | 30 | 32; active?: boolean; onClick?: () => void; }
export declare function IconButton(props: IconButtonProps): JSX.Element;
