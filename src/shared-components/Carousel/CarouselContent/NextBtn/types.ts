import { BaseComponentProps } from "types";

export type NextBtnProps = BaseComponentProps & {
    onNext: () => void;
    disabled?: boolean;
}