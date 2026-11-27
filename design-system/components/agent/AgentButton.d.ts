export interface AgentButtonProps { /** urgent tasks only (not all tasks) */ urgent?: number; busy?: boolean; /** changes waiting for approval */ ready?: boolean; open?: boolean; onClick?: () => void; /** path to the mascot avatar */ avatar?: string; }
export declare function AgentButton(props: AgentButtonProps): JSX.Element;
