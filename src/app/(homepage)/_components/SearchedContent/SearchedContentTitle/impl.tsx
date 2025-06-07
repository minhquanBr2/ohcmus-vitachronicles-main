'use client';
import { ActionButtons } from './ActionButtons';
import { ResetButton } from './ResetButton';
import './styles.sass';
import { SearchedContentTitleProps } from './types';

export function SearchedContentTitle({ items, viewValue, onChangeViewValue }: SearchedContentTitleProps) {
    return (
        <div className='searched-content-title'>
            <div className='searched-content-title__overviews'>
                <div className='searched-content-title__overviews__title'>
                    <p>
                        Images
                    </p>

                    <span>
                        {Array.isArray(items) ? items.length : 0}
                    </span>

                </div>
                <ResetButton />
            </div>
            <div className='searched-content-title__actions'>
                <ActionButtons viewValue={viewValue} onChangeViewValue={onChangeViewValue} />
            </div>
        </div>
    )
}