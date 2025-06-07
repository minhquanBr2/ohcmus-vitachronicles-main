'use client';
import './styles.sass';

import { useCallback, useState } from "react";
import { BackBtn } from "./BackBtn";
import { CarouselItem } from './CarouselItem';
import { CloseBtn } from './CloseBtn';
import { NextBtn } from "./NextBtn";
import { CarouselContentProps } from "./types";

export function CarouselContent({ currentIndex, items, onClose }: CarouselContentProps) {
    const [curIdx, setCurIdx] = useState(currentIndex);
    const onBack = useCallback(() => setCurIdx(i => (i - 1)), []);
    const onNext = useCallback(() => setCurIdx(i => (i + 1)), []);

    return <div className="carousel-content">
        <BackBtn
            onBack={onBack}
            disabled={curIdx === 0}
            className="carousel-content__back-btn" />
        {
            items.map((item, idx) => (
                <CarouselItem
                    img={item}
                    key={`carousel-item-${idx}`}
                    onClick={
                        () => {
                            if(idx === curIdx - 1) {
                                onBack();
                            }
                            else if(idx === curIdx + 1) {
                                onNext();
                            }
                        }
                    }
                    className={`carousel-content__${idx === curIdx ? 'curr-img' :
                        idx === curIdx - 1 ? 'prev-img' :
                            idx === curIdx + 1 ? 'next-img' :
                                'none-img'}
                            `} />
            ))
        }
        <NextBtn
            onNext={onNext}
            disabled={curIdx === items.length - 1}
            className="carousel-content__next-btn" />

        <CloseBtn onClose={onClose} className='carousel-content__close-btn' />
    </div>;
}