import { InputDropdownOption } from "../../types"

export type InputDropdownMenuItemProps = {
    value: string;
    onChange: (checked: boolean, option: InputDropdownOption) => void;
    name: string;
    option: InputDropdownOption;
}