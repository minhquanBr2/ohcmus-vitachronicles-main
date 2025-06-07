import { BaseComponentProps, ImageResponse } from "types";

export type CarouselProps = BaseComponentProps & {
    items: ImageResponse[];
    currentIdx?: number;
    open: boolean;
    onClose: () => void;
}