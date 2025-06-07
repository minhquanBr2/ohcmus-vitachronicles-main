import { useMemo } from 'react';
import './styles.sass';
import { InputDropdownMenuItemProps } from './types';

export function InputDropdownMenuItem({
  value,
  onChange,
  name,
  option
}: InputDropdownMenuItemProps) {
  const selected = useMemo(
    () => value === option.value,
    [option.value, value],
  );

  return (
    <li className='input-dropdown-menu-item' role='menuitemradio'>
      <input
        className="input-dropdown-menu-item__input"
        type='radio'
        id={option.value}
        name={name}
        value={option.value}
        checked={selected}
        onChange={(e) => onChange(e.target.checked, option)}
      />
      <label htmlFor={option.value} className="input-dropdown-menu-item__label">
        {
          option.prefix && <span className='input-dropdown-menu-item__label__prefix'>{option.prefix}</span>
        }
        <span className='input-dropdown-menu-item__label__text'>{option.label}</span>
        {
          option.suffix && <span className='input-dropdown-menu-item__label__suffix'>{option.suffix}</span>
        }
      </label>
    </li>
  );
}
