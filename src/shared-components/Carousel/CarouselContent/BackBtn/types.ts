import { BaseComponentProps } from "types";

export type BackBtnProps = BaseComponentProps & {
    onBack: () => void;
    disabled?: boolean;
}