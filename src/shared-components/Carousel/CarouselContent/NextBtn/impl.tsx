'use client';
import './styles.sass';

import { NextBtnProps } from "./types";

export function NextBtn({ onNext, disabled, className, style }: NextBtnProps) {
    return (
        <button
            className={`next-btn ${className || ''}`}
            style={style}
            onClick={onNext}
            disabled={disabled}
        >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 27L24 18L15 9" stroke="#323232" strokeWidth="5" strokeLinecap="round" />
            </svg>
        </button>
    );
}