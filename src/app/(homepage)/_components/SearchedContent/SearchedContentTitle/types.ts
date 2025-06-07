import { CardImageProps } from "@shared-components";

export type SearchedContentTitleProps = {
    items: CardImageProps[];
    
    viewValue?: string;
    onChangeViewValue?: (value: string) => void;
}