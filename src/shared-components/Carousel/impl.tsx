'use client';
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
import { useCallback, useRef } from 'react';
import { CarouselContent } from './CarouselContent';
import './styles.sass';
import { CarouselProps } from "./types";

export function Carousel({
    items,
    onClose,
    open,
    className,
    currentIdx = 0
}: CarouselProps) {
    const describedById = useId();
    const labeledById = useId();
    const carouselRef = useRef<HTMLDivElement>(null);

    const onOpenChange = useCallback(
        (open: boolean) => {
            if (!open) {
                onClose();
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
        duration: {
            open: 200,
            close: 100,
        },
        initial: { opacity: 0, transform: 'translateY(100%) scale(0)' },
        close: {
            opacity: 0,
            transform: 'translate3d(0, 25%, 0) scale(0.75)',
        },
        common: {
            transformOrigin: 'center',
        },
    });

    return (
        isMounted && (
            <FloatingPortal>
                <FloatingOverlay
                    className='carousel-overlay'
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
                            className="carousel-wrapper"
                            ref={refs.setFloating}
                            {...getFloatingProps()}
                        >
                            <div
                                ref={carouselRef}
                                className={`
											carousel
											${className || ''}
										`}
                                aria-describedby={describedById}
                                aria-label={labeledById}
                                style={styles}
                            >
                                <CarouselContent currentIndex={currentIdx} items={items} onClose={onClose} />
                            </div>
                        </div>
                    </FloatingFocusManager>
                </FloatingOverlay>
            </FloatingPortal>
        )
    );
}