import './styles.sass';
import { HeaderMenuItemProps } from './types';

export function HeaderMenuItem({
  prefix,
  children,
  suffix
}: HeaderMenuItemProps) {
  return <li className='header-menu-item'>
    <span className='header-menu-item__prefix'>{prefix}</span>
    <span className='header-menu-item__children'>{children}</span>
    <span className='header-menu-item__suffix'>{suffix}</span>
  </li>;
}
