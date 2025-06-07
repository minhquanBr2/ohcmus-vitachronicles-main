import { BaseComponentProps } from "types";

export type SearchFieldProps = BaseComponentProps & {
    title?: string;
    subtitle?: string;
    placeholder?: string;
    prefix?: React.ReactNode | 'search' | 'location' | 'calendar';
    value: string;
    onChange: (value: string) => void;
    type?: string;
    onChangeFocused?: (value: boolean) => void | undefined;
    onClick?: () => void;
}