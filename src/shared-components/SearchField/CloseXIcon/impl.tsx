'use client';

import './styles.sass';
import { CloseXIconProps } from "./types";

export function CloseXIcon({ onErase }: CloseXIconProps) {
  return (
    <button className="search-field-close-x-icon" type='button' onClick={onErase}>
      <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M2.08824 0.990522C1.68291 0.585191 1.02574 0.585191 0.620405 0.990522C0.215073 1.39585 0.215073 2.05303 0.620405 2.45836L5.07607 6.91402L0.620405 11.3697C0.215073 11.775 0.215073 12.4322 0.620405 12.8375C1.02574 13.2429 1.68291 13.2429 2.08824 12.8375L6.54391 8.38186L10.9996 12.8375C11.4049 13.2429 12.0621 13.2429 12.4674 12.8375C12.8727 12.4322 12.8727 11.775 12.4674 11.3697L8.01174 6.91402L12.4674 2.45836C12.8727 2.05303 12.8727 1.39585 12.4674 0.990522C12.0621 0.585191 11.4049 0.585191 10.9996 0.990522L6.54391 5.44619L2.08824 0.990522Z" fill="#504B56" />
      </svg>
    </button>
  );
}
