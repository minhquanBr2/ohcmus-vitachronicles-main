import { BaseComponentProps, ImageResponse } from "types";

export type CarouselItemProps = BaseComponentProps & {
    img: ImageResponse;
    onClick?: () => void;
}