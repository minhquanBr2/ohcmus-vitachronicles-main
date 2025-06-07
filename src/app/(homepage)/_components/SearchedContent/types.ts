import { CardImageProps } from "@shared-components";
import { BaseComponentProps } from "types";

export type SearchedContentProps = BaseComponentProps & {
    items: CardImageProps[];
}