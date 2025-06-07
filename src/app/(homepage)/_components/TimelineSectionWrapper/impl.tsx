'use client';
import { useHomepage } from '@contexts';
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
import { TimelineSection } from '@shared-components';
import { useCallback, useRef } from 'react';
import './styles.sass';
import { TimelineSectionWrapperProps } from './types';

export function TimelineSectionWrapper({
    open,
    onClose,
    ...props
}: TimelineSectionWrapperProps) {
    const describedById = useId();
    const labeledById = useId();
    const timelineSectionWrapperRef = useRef<HTMLDivElement>(null);
    const { setSelectedImagesTimeline } = useHomepage();
    const onOpenChange = useCallback(
        (open: boolean) => {
            if (!open) {
                onClose();
                setSelectedImagesTimeline([]);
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
        common: {
            transformOrigin: 'bottom',
        },
    });

    return (
        isMounted && (
            <FloatingPortal>
                <FloatingOverlay
                    className='timeline-section-wrapper-overlay'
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
                            className="timeline-section-wrapper-container"
                            ref={refs.setFloating}
                            {...getFloatingProps()}
                        >
                            <div
                                ref={timelineSectionWrapperRef}
                                className='timeline-section-wrapper'
                                aria-describedby={describedById}
                                aria-label={labeledById}
                                style={styles}
                            >
                                <TimelineSection {...props} />
                            </div>
                        </div>
                    </FloatingFocusManager>

                    <button
                        className='timeline-section-wrapper-overlay__close'
                        type='button'
                        onClick={onClose}
                    >
                        <svg width="20" height="28" viewBox="0 0 20 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19.4795 6.13618L17.5176 4.17432L9.73975 11.9522L1.96186 4.17432L0 6.13618L7.77789 13.9141L0 21.692L1.96186 23.6538L9.73975 15.8759L17.5176 23.6538L19.4795 21.692L11.7016 13.9141L19.4795 6.13618Z" fill="white" />
                        </svg>
                    </button>
                </FloatingOverlay>
            </FloatingPortal>
        )
    );
}