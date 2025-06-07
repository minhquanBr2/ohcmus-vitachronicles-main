import React from 'react';
import { InputDropdownMenuItem } from './InputDropdownMenuItem';
import './styles.sass';
import { InputDropdownMenuProps } from './types';

export const InputDropdownMenu = React.forwardRef<HTMLDivElement, InputDropdownMenuProps>(
  function InputDropdownMenu({ inputName, options, open, value, onChange, className, style }: InputDropdownMenuProps, ref) {
    return <div
      className={`
      input-dropdown-menu 
      ${open && 'input-dropdown-menu--open'} 
      ${className || ''}
    `}
      style={style}
      ref={ref}
      tabIndex={1}
    >
      <ul className='input-dropdown-menu__content' tabIndex={1}>
        {
          options.map((opt, idx) => (
            <InputDropdownMenuItem
              name={inputName}
              option={opt}
              key={idx}
              value={value}
              onChange={onChange}
            />
          ))
        }
      </ul>
    </div>
  });
