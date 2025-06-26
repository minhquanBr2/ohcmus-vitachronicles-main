import { BaseComponentProps, ImageResponse } from 'types';

export type CardImageProps = Omit<BaseComponentProps, 'children'> & {
    /** images maximum used to show on card is only first 3 images in list */
    images: (ImageResponse & {
        reaction?: 'like' | 'dislike';
        selected: boolean;
        original: boolean;
    })[];
    title?: string;
    subtitle?: string;
    /** the single mode will show one image, the grid mode will show 3 image. But the grid mode only work for size big. */
    display?: 'single' | 'grid';
    /** size small only have zoom button */
    size?: 'small' | 'big';
    /** onclick on the area of the card */
    onClick?: (imageId: string, imageName: string) => void;
    /** like button onclick */
    onLike?: (imageId: string) => void;
    /** delete button onclick */
    onDislike?: (imageId: string) => void;
    /** view timeline */
    onViewTimeline?: (imageId: string, imageName: string, location: string, date: string, time: string) => void;
    /** zoom image button */
    onZoom?: (index: number) => void;
};
