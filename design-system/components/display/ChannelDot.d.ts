export interface ChannelDotProps { channel: 'web' | 'shopee' | 'lazada' | 'tiktok' | 'wa'; label?: string | false; /** path to assets/channels/*.svg|png */ logo?: string; size?: number; }
export declare function ChannelDot(props: ChannelDotProps): JSX.Element;
