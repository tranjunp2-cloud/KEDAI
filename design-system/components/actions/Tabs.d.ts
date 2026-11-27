export interface TabsProps { tabs: { value: string; label: string; count?: number }[]; value: string; onChange?: (v: string) => void; }
export declare function Tabs(props: TabsProps): JSX.Element;
