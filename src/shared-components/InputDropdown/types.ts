
export type InputDropdownOption = {
    value: string;
    prefix?: React.ReactNode;
    label: string;
    suffix?: React.ReactNode;
};
export type InputDropdownProps = {
    menuWidth?: 'auto' | number;
    value: string;
    onChange: (value: string) => void;
    defaultValue?: string | undefined;
    options?: InputDropdownOption[];
    className?: string;
    style?: React.CSSProperties;
    showDefaultText?: boolean;
}