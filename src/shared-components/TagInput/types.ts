import { BaseComponentProps } from "types";

export type TagInputProps = BaseComponentProps & {
    id: string;
    value: string;
    onChange: (id: string, value: string) => void;
    onRemove: (id: string) => void;
    prefixElm?: React.ReactNode;
    tagInputType?: 'location' | 'timeline' | 'ocr' | 'concept';
}