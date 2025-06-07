'use client';

import { useCallback, useRef } from 'react';
import {
    FloatingFocusManager,
    FloatingOverlay,
    FloatingPortal,
    useClick,
    useDismiss,
    useFloating,
    useId,
    useInteractions,
    useRole,
    useTransitionStyles,
} from '@floating-ui/react';
import { ResetSearchFilterPopUpProps } from './types';
import './styles.sass';

export function ResetSearchFilterPopUp({
    open,
    onClose,
    onCancel,
    onReset,
}: ResetSearchFilterPopUpProps) {
    const describedById = useId();
    const labeledById = useId();
    const resetSearchFilterPopUpRef = useRef<HTMLDivElement>(null);

    const onOpenChange = useCallback(
        (open: boolean) => {
            if (!open) {
                onClose?.();
            }
        },
        [onClose],
    );

    const { refs, context } = useFloating({
        open,
        onOpenChange,
    });

    const click = useClick(context);
    const dismiss = useDismiss(context, {
        outsidePressEvent: 'mousedown',
        escapeKey: true,
    });
    const role = useRole(context, {
        role: 'dialog',
    });

    const { getFloatingProps } = useInteractions([click, dismiss, role]);
    const { isMounted, styles } = useTransitionStyles(context, {
        duration: 200,
        initial: {
            opacity: 0,
            transform: 'translateY(100%)',
        },
        close: {
            opacity: 0,
            transform: 'translateY(100%)',
        },
        open: {
            opacity: 1,
            transform: 'translateY(0)',
        },
    });

    return (isMounted && (
        <FloatingPortal>
            <FloatingOverlay
                className='reset-search-filter-pop-up-overlay'
                lockScroll
                style={{
                    overflow: 'hidden'
                }}
            >
                <FloatingFocusManager
                    modal={true}
                    context={context}
                    initialFocus={-1}
                >
                    <div
                        className='reset-search-filter-pop-up-wrapper'
                        ref={refs.setFloating}
                        {...getFloatingProps()}
                    >
                        <div
                            className='reset-search-filter-pop-up'
                            ref={resetSearchFilterPopUpRef}
                            style={styles}
                            aria-labelledby={labeledById}
                            aria-describedby={describedById}
                        >
                            <button
                                className='reset-search-filter-pop-up__close-btn'
                                onClick={onClose}
                            >
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    strokeWidth='2'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    className='reset-search-filter-pop-up__close-btn__icon'
                                >
                                    <path stroke='none' d='M0 0h24v24H0z' fill='none' />
                                    <path d='M18 6l-12 12' />
                                    <path d='M6 6l12 12' />
                                </svg>
                            </button>
                            <div className='reset-search-filter-pop-up__content'>
                                <svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56' fill='none'>
                                    <rect x='4' y='4' width='48' height='48' rx='24' fill='#FEE4E2'/>
                                    <rect x='4' y='4' width='48' height='48' rx='24' stroke='#FEF3F2' strokeWidth='8'/>
                                    <path d='M28 24V28M28 32H28.01M38 28C38 33.5228 33.5228 38 28 38C22.4772 38 18 33.5228 18 28C18 22.4772 22.4772 18 28 18C33.5228 18 38 22.4772 38 28Z' stroke='#D92D20' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'/>
                                </svg>
                                <p className='reset-search-filter-pop-up__content__title'>Reset search filters</p>
                                <p className='reset-search-filter-pop-up__content__subtitle'>Are you sure you want to reset search and remove saved images? This action cannot be undone.</p>
                            </div>
                            <div className='reset-search-filter-pop-up__button-group'>
                                <button
                                    className='reset-search-filter-pop-up__button-group__cancel'
                                    onClick={onCancel}
                                >
                                    Cancel
                                </button>
                                <button
                                    className='reset-search-filter-pop-up__button-group__reset'
                                    onClick={onReset}
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>
                </FloatingFocusManager>
            </FloatingOverlay>
        </FloatingPortal>
    ));
}
