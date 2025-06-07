'use client';
import { useHomepage } from '@contexts';
import { ResetSearchFilterPopUp } from '@shared-components';
import { useCallback, useState } from 'react';
import './styles.sass';

export function ResetButton() {
    const { setDislikeImages, setLikeImages, setSelectedImages, onRemoveAllAdvancedSearches, setSearch, setSearchResult, setNotSearchYet} = useHomepage();
    const [open, setOpen] = useState(false);
    const onClose = useCallback(() => {
        setOpen(false);

    }, []);
    const onOpen = useCallback(() => setOpen(true), []);
    const onReset = useCallback(() => {
        setDislikeImages([]);
        setLikeImages([]);
        setSelectedImages([]);
        setSearch('');
        onRemoveAllAdvancedSearches();
        if (setSearchResult){
            setSearchResult(undefined)
        }
        if (setNotSearchYet){
            setNotSearchYet(true);
        }
        onClose();
    }, [setDislikeImages, setSelectedImages, setLikeImages, setSearch]);

    return (
        <>
            <button className={`reset-button`} onClick={onOpen}>
                <svg width="15" height="21" viewBox="0 0 15 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.5 5.04545V7.77273L11.25 4.13636L7.5 0.5V3.22727C3.35625 3.22727 0 6.48182 0 10.5C0 11.9273 0.43125 13.2545 1.1625 14.3727L2.53125 13.0455C2.10937 12.2909 1.875 11.4182 1.875 10.5C1.875 7.49091 4.39687 5.04545 7.5 5.04545ZM13.8375 6.62727L12.4687 7.95455C12.8812 8.71818 13.125 9.58182 13.125 10.5C13.125 13.5091 10.6031 15.9545 7.5 15.9545V13.2273L3.75 16.8636L7.5 20.5V17.7727C11.6438 17.7727 15 14.5182 15 10.5C15 9.07273 14.5688 7.74545 13.8375 6.62727Z" fill="#323232" />
                </svg>
                <span>
                    Clear Search
                </span>
            </button>
            <ResetSearchFilterPopUp open={open} onClose={onClose} onReset={onReset} onCancel={onClose} />
        </>
    )
}