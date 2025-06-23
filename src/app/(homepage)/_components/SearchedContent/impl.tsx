'use client';
import { useHomepage } from '@contexts';
import { CardImage, Loading } from '@shared-components';
import { SearchedContentTitle } from './SearchedContentTitle';
import './styles.sass';
import { SearchedContentProps } from './types';
import { QAPopUp } from '../QAPopUp';

export function SearchedContent({ items, className, style }: SearchedContentProps) {
    const { displayType, setDisplayType } = useHomepage();
    const { loading } = useHomepage();

    return <div className={`searched-content ${className || ''}`} style={style} >
        <div className='searched-content__title'>
            <SearchedContentTitle
                items={items}
                viewValue={displayType}
                onChangeViewValue={setDisplayType}
            />
        </div>
        {
            loading ?
                <Loading /> :
                <>
                    <div className='searched-content__list-item-wrapper'>
                        <div className='searched-content__list-item-wrapper__items'>
                            {Array.isArray(items) && items.length > 0 ?
                                <>
                                    {items.map((item, index) => (
                                        <CardImage
                                            key={index}
                                            {...item}
                                        />
                                    ))
                                    }
                                    <br />
                                    <p className='searched-content__list-item-wrapper__items__no-more-item'>
                                        No more images!
                                    </p>
                                </>
                                : <p className='searched-content__list-item-wrapper__items__no-item'>
                                    No images!
                                </p>
                            }
                        </div>

                    </div>
                </>
        }
        <QAPopUp />
    </div >
}