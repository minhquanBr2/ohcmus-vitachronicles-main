import { BaseComponentProps, ImageResponse } from "types";

export type CarouselContentProps = BaseComponentProps & {
    items: ImageResponse[];
    currentIndex: number;
    onClose: () => void;
}