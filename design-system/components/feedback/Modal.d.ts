/** @startingPoint section="Overlays" subtitle="Dialog with header, body and actions" viewport="700x320" */
export interface ModalProps { title: string; subtitle?: string; onClose?: () => void; footer?: React.ReactNode; children?: React.ReactNode; width?: number; /** render without scrim (previews) */ inline?: boolean; }
export declare function Modal(props: ModalProps): JSX.Element;
