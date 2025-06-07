'use client';

import './styles.sass';
import { HistorySearchProps } from './types';

export function HistorySearch({
    history = [],
    numberItemsShown = 4,
    onClick,
    onRemove,
    className,
    style,
}: HistorySearchProps) {
    return (
        <div
            className={`history-search ${className || ''}`}
            style={style}
        >
            {history?.slice(0, numberItemsShown).map((item, index) => (
                <div
                    key={`history-search-item-${index}`}
                    className='history-search__item'
                    onClick={(e) => {
                        e.preventDefault();
                        onClick?.(index)
                    }}
                    tabIndex={1}
                >
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        className='history-search__item__icon'
                    >
                        <path stroke='none' d='M0 0h24v24H0z' fill='none' />
                        <path d='M12 8l0 4l2 2' />
                        <path d='M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5' />
                    </svg>
                    <p className='history-search__item__text'>
                        {item.text} <i>{item.location?.map(c => c + ' ')} {item.timeline?.map(c => c + ' ')} {item.ocr?.map(c => c + ' ')} {item.concept?.map(c => c + ' ')}</i>
                    </p>
                    <button
                        className='history-search__item__remove-btn'
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onRemove?.(index);
                        }}
                    >
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            className='history-search__item__remove-btn__icon'
                        >
                            <path stroke='none' d='M0 0h24v24H0z' fill='none' />
                            <path d='M18 6l-12 12' />
                            <path d='M6 6l12 12' />
                        </svg>
                    </button>
                </div>
            ))}
        </div>
    );
}
