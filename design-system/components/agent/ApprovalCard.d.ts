/** @startingPoint section="ECH Agent" subtitle="Change card: before → after, Approve / Undo" viewport="700x260" */
export interface ApprovalCardProps { kicker?: string; title: string; summary?: string; rows?: { label: string; before?: string; after: string }[]; notes?: string[]; status?: 'pending' | 'applied' | 'rejected' | 'reverted'; /** change can be reverted */ undo?: boolean; onApprove?: () => void; onDiscard?: () => void; onUndo?: () => void; onShow?: () => void; showLabel?: string; }
export declare function ApprovalCard(props: ApprovalCardProps): JSX.Element;
