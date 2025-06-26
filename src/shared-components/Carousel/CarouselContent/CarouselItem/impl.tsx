'use client';
import Image from 'next/image';
import './styles.sass';

import { useHomepage } from '@contexts';
import { Loading } from '@shared-components/Loading';
import { useCallback, useMemo } from 'react';
import { CarouselItemProps } from "./types";

export function CarouselItem({ img, onClick, className, style }: CarouselItemProps) {
    
    const {
        setSelectedViewTimeline,
        setOpenCarousel,
        setOpenTimeline,
    } = useHomepage();

    // const imgUrl = useMemo(() => img ? `http://selab.nhtlongcs.com:20867/origin/${img.path}${img.id}.jpg` : null, [img]);
    const imgUrl = useMemo(() => img ? img.path : null, [img]);

    const onViewTimeline = useCallback(() => {
        setSelectedViewTimeline({
            id: img.id,
            name: img.name,
            location: img.location,
            date: img.date,
            time: img.time,
        });
        setOpenCarousel(false);
        setOpenTimeline(true);
    }, [img]);

    return (
        <div
            className={`carousel-item ${className}`}
            onClick={onClick}
            tabIndex={1}
            style={style}
        >
            {
                imgUrl ?
                    <Image
                        loader={() => imgUrl}
                        src={imgUrl}
                        alt={img ? img.name : 'placeholder'}
                        width={900}
                        height={550}
                        objectFit="cover"
                        quality={100}
                    />
                    : <Loading />
            }

            <svg
                width="60" height="50"
                viewBox="0 0 60 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className='carousel-item__view-timeline'
                onClick={onViewTimeline}
            >
                <path d="M0 0H48C54.6274 0 60 5.37258 60 12V50H0V0Z" fill="#7623B3" />
                <path d="M45 19.3333C45 20.8917 43.6909 22.1667 42.0909 22.1667C41.8291 22.1667 41.5818 22.1383 41.3491 22.0675L36.1709 27.0967C36.2436 27.3233 36.2727 27.5783 36.2727 27.8333C36.2727 29.3917 34.9636 30.6667 33.3636 30.6667C31.7636 30.6667 30.4545 29.3917 30.4545 27.8333C30.4545 27.5783 30.4836 27.3233 30.5564 27.0967L26.8473 23.4842C26.6145 23.555 26.3527 23.5833 26.0909 23.5833C25.8291 23.5833 25.5673 23.555 25.3345 23.4842L18.7164 29.9442C18.7891 30.1708 18.8182 30.4117 18.8182 30.6667C18.8182 32.225 17.5091 33.5 15.9091 33.5C14.3091 33.5 13 32.225 13 30.6667C13 29.1083 14.3091 27.8333 15.9091 27.8333C16.1709 27.8333 16.4182 27.8617 16.6509 27.9325L23.2836 21.4867C23.2109 21.26 23.1818 21.005 23.1818 20.75C23.1818 19.1917 24.4909 17.9167 26.0909 17.9167C27.6909 17.9167 29 19.1917 29 20.75C29 21.005 28.9709 21.26 28.8982 21.4867L32.6073 25.0992C32.84 25.0283 33.1018 25 33.3636 25C33.6255 25 33.8873 25.0283 34.12 25.0992L39.2836 20.0558C39.2109 19.8292 39.1818 19.5883 39.1818 19.3333C39.1818 17.775 40.4909 16.5 42.0909 16.5C43.6909 16.5 45 17.775 45 19.3333Z" fill="#323232" />
            </svg>
        </div>
    );
}