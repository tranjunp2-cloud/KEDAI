export interface SegmentedControlProps { options: { value: string; label: string }[]; value: string; onChange?: (v: string) => void; label?: string; }
export declare function SegmentedControl(props: SegmentedControlProps): JSX.Element;
