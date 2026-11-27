/** @startingPoint section="Actions" subtitle="Primary, secondary, ghost, accent and danger buttons" viewport="700x220" */
export interface ButtonProps { variant?: 'primary' | 'secondary' | 'ghost' | 'accent' | 'danger'; /** xs 28 · sm 30 · md 32 · lg 40 · xl 44 */ size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; icon?: string; iconRight?: string; pill?: boolean; block?: boolean; disabled?: boolean; onClick?: () => void; children?: React.ReactNode; style?: React.CSSProperties; }
export declare function Button(props: ButtonProps): JSX.Element;
