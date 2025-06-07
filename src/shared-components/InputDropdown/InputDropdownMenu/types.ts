import { InputDropdownOption } from "../types";

export type InputDropdownMenuProps = {
    inputName: string;
    open: boolean;
    value: string;
    onChange: (checked: boolean, option: InputDropdownOption) => void;
    options: InputDropdownOption[];
    className?: string;
    style?: React.CSSProperties;
}