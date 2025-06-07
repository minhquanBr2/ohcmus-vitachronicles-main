'use client';

import './styles.sass';
import { BackBtnProps } from "./types";

export function BackBtn({ onBack, disabled, className, style }: BackBtnProps) {
    return (
        <button
            className={`back-btn ${className || ''}`}
            style={style}
            onClick={onBack}
            disabled={disabled}
        >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 27L12 18L21 9" stroke="#323232" strokeWidth="5" strokeLinecap="round" />
            </svg>
        </button>
    );
}