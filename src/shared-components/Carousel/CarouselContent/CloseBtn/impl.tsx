'use client';
import './styles.sass';

import { CloseBtnProps } from "./types";

export function CloseBtn({ onClose, disabled, className, style }: CloseBtnProps) {
    return (
        <button
            className={`close-btn ${className || ''}`}
            style={style}
            onClick={onClose}
            disabled={disabled}
        >
            <svg width="20" height="28" viewBox="0 0 20 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.4795 6.13569L17.5176 4.17383L9.73975 11.9517L1.96186 4.17383L0 6.13569L7.77789 13.9136L0 21.6915L1.96186 23.6533L9.73975 15.8754L17.5176 23.6533L19.4795 21.6915L11.7016 13.9136L19.4795 6.13569Z" fill="white" />
            </svg>
        </button>
    );
}