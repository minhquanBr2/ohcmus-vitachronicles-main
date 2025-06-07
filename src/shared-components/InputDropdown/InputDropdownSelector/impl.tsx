import React from 'react';
import './styles.sass';
import { InputDropdownSelectorProps } from './types';

export const InputDropdownSelector = React.forwardRef<HTMLDivElement, InputDropdownSelectorProps>(
  function InputDropdownSelector({ label, displayDefault, open }: InputDropdownSelectorProps, ref) {
    return (
      <div className='input-dropdown-selector' ref={ref}>
        <p className='input-dropdown-selector__label'>
          <span className='input-dropdown-selector__label__text'>{label}</span>
          {
            displayDefault &&
            <span className='input-dropdown-selector__label__default-text'>(Default)</span>
          }
        </p>
        
        <svg className='input-dropdown-selector__icon' width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  })
