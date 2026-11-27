/** @startingPoint section="Layout" subtitle="Section card with title, subtitle and action" viewport="700x200" */
export interface CardProps { title?: string; subtitle?: string; /** e.g. a "View all →" link */ action?: React.ReactNode; children?: React.ReactNode; padding?: string; radius?: 12 | 14 | 16; style?: React.CSSProperties; }
export declare function Card(props: CardProps): JSX.Element;
