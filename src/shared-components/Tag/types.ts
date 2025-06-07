export type TagProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    prefixElm?: React.ReactNode;
    tagType?: 'location' | 'timeline' | 'ocr' | 'concept';
}