export interface BadgeProps { tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'bad' | 'info' | 'vip' | 'count'; dot?: boolean; icon?: string; children?: React.ReactNode; }
export declare function Badge(props: BadgeProps): JSX.Element;
