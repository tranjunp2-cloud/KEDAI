export interface AgentNudgeProps { area: string; /** e.g. "1 / 5" */ position?: string; text: string; action: string; later?: string | false; onAction?: () => void; onLater?: () => void; onHide?: () => void; avatar?: string; inline?: boolean; }
export declare function AgentNudge(props: AgentNudgeProps): JSX.Element;
