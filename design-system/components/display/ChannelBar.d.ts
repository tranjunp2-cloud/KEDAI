export interface ChannelBarProps { parts: { label: string; value: number; /** e.g. "var(--ch-shopee)" */ color: string }[]; height?: number; }
export declare function ChannelBar(props: ChannelBarProps): JSX.Element;
