'use client';

import { useMemo, useCallback } from 'react';
import Image from 'next/image';
import { useHomepage } from "@contexts";
import { nextLoadImage } from '@utils';
import { CardImageProps } from './types';
import './styles.sass';

export function CardImage({
    images,
    title,
    display = 'single',
    size = 'big',
    subtitle,
    onClick,
    onDislike,
    onLike,
    onZoom,
    onViewTimeline,
    className,
    style,
}: CardImageProps) {
    
    const { submitSingleImage } = useHomepage();

    const finalDisplayMode = useMemo(
        () => (display === 'grid' && size === 'small' ? 'single' : display),
        [display, size]
    );

    return (
        <div
            className={`
                card-image
                card-image--${finalDisplayMode}
                card-image--${size}
                ${className || ''}
            `}
            style={style}
        >
            <div className='card-image__image-section'>
                {Array.from({ length: finalDisplayMode === 'single' ? 1 : 3 }, (_, index) => (
                    <div className={`card-image__image-section__${finalDisplayMode}-item-wrapper`} key={index}>
                        {images[index] !== undefined && (<>
                            <div className={`
                                card-image__image-section__overlay-section
                                card-image__image-section__overlay-section--${images[index].reaction !== undefined ? images[index].reaction : 'none'}
                                card-image__image-section__overlay-section--${images[index].selected ? 'selected' : 'unselected'}
                                card-image__image-section__overlay-section--${images[index].original ? 'original' : 'not-original'}
                            `}>
                                <div className='card-image__image-section__overlay-section__btn-group' onClick={() => onClick?.(images[index].id, images[index].name)}>
                                    {size !== 'small' && (<>
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onViewTimeline?.(images[index].id, images[index].name, images[index].location, images[index].date, images[index].time);
                                            }}
                                            className='card-image__image-section__overlay-section__view-timeline'
                                        >
                                            <svg width="22" height="12" viewBox="0 0 22 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M22 2C22 3.1 21.1 4 20 4C19.82 4 19.65 3.98 19.49 3.93L15.93 7.48C15.98 7.64 16 7.82 16 8C16 9.1 15.1 10 14 10C12.9 10 12 9.1 12 8C12 7.82 12.02 7.64 12.07 7.48L9.52 4.93C9.36 4.98 9.18 5 9 5C8.82 5 8.64 4.98 8.48 4.93L3.93 9.49C3.98 9.65 4 9.82 4 10C4 11.1 3.1 12 2 12C0.9 12 0 11.1 0 10C0 8.9 0.9 8 2 8C2.18 8 2.35 8.02 2.51 8.07L7.07 3.52C7.02 3.36 7 3.18 7 3C7 1.9 7.9 1 9 1C10.1 1 11 1.9 11 3C11 3.18 10.98 3.36 10.93 3.52L13.48 6.07C13.64 6.02 13.82 6 14 6C14.18 6 14.36 6.02 14.52 6.07L18.07 2.51C18.02 2.35 18 2.18 18 2C18 0.9 18.9 0 20 0C21.1 0 22 0.9 22 2Z" fill="#323232"/>
                                            </svg>
                                        </button>
                                        <div className='card-image__image-section__overlay-section__btn-group__reaction'>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onLike?.(images[index].id);
                                                }}
                                                className='card-image__image-section__overlay-section__btn-group__reaction__like'
                                            >
                                                {images[index].reaction === 'like' ? (
                                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect width="32" height="32" rx="16" fill="#F8F9FC"/>
                                                        <path d="M19.4455 14.3H26V17.0526L22.989 24H13.4545V13.8788L18.9775 8.40338L19.3721 8.78926L18.4669 13.0942L18.2133 14.3H19.4455ZM8 15.2H9.63636V24H8V15.2Z" fill="#34C955" stroke="#34C955" strokeWidth="2"/>
                                                    </svg>
                                                ) : (
                                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect width="32" height="32" rx="16" fill="#F8F9FC"/>
                                                        <path d="M18.4455 13.3H25V16.0526L21.989 23H12.4545V12.8788L17.9775 7.40338L18.3721 7.78926L17.4669 12.0942L17.2133 13.3H18.4455ZM7 14.2H8.63636V23H7V14.2Z" stroke="#323232" strokeWidth="2"/>
                                                    </svg>
                                                )}
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onDislike?.(images[index].id);
                                                }}
                                                className='card-image__image-section__overlay-section__btn-group__reaction__dislike'
                                            >
                                                {images[index].reaction === 'dislike' ? (
                                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect width="32" height="32" rx="16" fill="#F8F9FC"/>
                                                        <path d="M13.5545 19.7H7V16.9474L10.011 10H19.5455V20.1212L14.0225 25.5966L13.6279 25.2107L14.5331 20.9058L14.7867 19.7H13.5545ZM23.3636 10H25V18.8H23.3636V10Z" fill="#FC3838" stroke="#FC3838" strokeWidth="2"/>
                                                    </svg>
                                                ) : (
                                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect width="32" height="32" rx="16" fill="#F8F9FC"/>
                                                        <path d="M13.5545 19.7H7V16.9474L10.011 10H19.5455V20.1212L14.0225 25.5966L13.6279 25.2107L14.5331 20.9058L14.7867 19.7H13.5545ZM23.3636 10H25V18.8H23.3636V10Z" stroke="#323232" strokeWidth="2"/>
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                    </>)}
                                    <div className='card-image__image-section__overlay-section__btn-group__zoom-wrapper'>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onZoom?.(index);
                                            }}
                                            className='card-image__image-section__overlay-section__btn-group__zoom'
                                        >
                                            <svg width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect y="0.169922" width="32" height="32" rx="16" fill="white"/>
                                                <path d="M19 7.16992L21.3 9.46992L18.41 12.3399L19.83 13.7599L22.7 10.8699L25 13.1699V7.16992H19ZM7 13.1699L9.3 10.8699L12.17 13.7599L13.59 12.3399L10.7 9.46992L13 7.16992H7V13.1699ZM13 25.1699L10.7 22.8699L13.59 19.9999L12.17 18.5799L9.3 21.4699L7 19.1699V25.1699H13ZM25 19.1699L22.7 21.4699L19.83 18.5799L18.41 19.9999L21.3 22.8699L19 25.1699H25V19.1699Z" fill="#323232"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <Image
                                loader={nextLoadImage}
                                // src={`http://selab.nhtlongcs.com:20867/origin/${images[index].path}${images[index].id}.jpg`}
                                src={images[index].path}
                                alt={title || ''}
                                quality={100}
                                width={0}
                                height={0}
                                loading='lazy'
                                className='card-image__image-section__image'
                            />
                        </>)}
                    </div>
                ))}
                
            </div>
            {(title || subtitle) && (
                <div className='card-image__content-wrapper'>
                    <div className='card-image__content-wrapper__content-section'>
                    {title && <p className='card-image__content-wrapper__content-section__title'>{title}</p>}
                    {subtitle && <p className='card-image__content-wrapper__content-section__subtitle'>{subtitle}</p>}
                    </div>
                    <div className='card-image__content-wrapper__button-suffix'
                        onClick={() => {
                            if (images[0]) {
                                submitSingleImage(images[0].name);
                            }
                        }}
                    >
                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.33516 9.66484L15.5246 1.47541M7.43467 9.92071L9.48445 15.1916C9.66503 15.6559 9.75531 15.8881 9.88541 15.9559C9.99819 16.0146 10.1325 16.0147 10.2454 15.9561C10.3756 15.8885 10.4661 15.6564 10.6472 15.1923L15.7874 2.02075C15.9509 1.60178 16.0326 1.39229 15.9879 1.25843C15.949 1.14218 15.8578 1.05095 15.7416 1.01212C15.6077 0.9674 15.3982 1.04915 14.9793 1.21265L1.80773 6.35276C1.34361 6.53388 1.11154 6.62444 1.04391 6.75462C0.985287 6.86746 0.985366 7.00181 1.04413 7.11459C1.11191 7.24469 1.34408 7.33497 1.80841 7.51555L7.07929 9.56533C7.17354 9.60199 7.22067 9.62032 7.26035 9.64862C7.29553 9.67371 7.32629 9.70447 7.35138 9.73965C7.37968 9.77933 7.39801 9.82646 7.43467 9.92071Z" stroke="#323232" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                        </svg>
                    </div>
                </div>
            )}
        </div>
    );
}
