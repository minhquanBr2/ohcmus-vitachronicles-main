import { ImageLoaderProps } from "next/image";


export function nextLoadImage ({ src, width, quality }: ImageLoaderProps): string {
    return `${src}?w=${width}&q=${quality || 75}`;
}
