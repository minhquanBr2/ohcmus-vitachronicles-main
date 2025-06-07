import { BaseComponentProps, HistoryProps } from 'types';

export type HistorySearchProps = Omit<BaseComponentProps, 'children'> & {
    history?: HistoryProps[];
    numberItemsShown?: number;
    onClick?: (itemIndex: number) => void;
    onRemove?: (itemIndex: number) => void;
};
