import { BaseComponentProps } from "types";

export type CloseBtnProps = BaseComponentProps & {
    onClose: () => void;
    disabled?: boolean;
}