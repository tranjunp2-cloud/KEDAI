/** @startingPoint section="Data" subtitle="KPI tile with delta and sparkline" viewport="700x170" */
export interface StatCardProps { icon: string; label: string; value: string; delta?: string; up?: boolean; caption?: string; /** 0–1 values, left to right */ spark?: number[]; onClick?: () => void; }
export declare function StatCard(props: StatCardProps): JSX.Element;
