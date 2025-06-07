import React from 'react';
import { HeaderMenuFooter } from './HeaderMenuFooter';
import { HeaderMenuHeader } from './HeaderMenuHeader';
import { HeaderMenuItem } from './HeaderMenuItem';
import { HelpCirclePrefix, SettingPrefix, ZapPrefix } from './Prefixes';
import './styles.sass';
import { HeaderMenuFloatingElmProps } from './types';

export const HeaderMenuFloatingElm = React.forwardRef<HTMLDivElement, HeaderMenuFloatingElmProps>(
  function HeaderMenuFloatingElm({ open, className, style }: HeaderMenuFloatingElmProps, ref) {

    return <div
      className={`
      header-menu-floating-elm 
      ${open && 'header-menu-floating-elm--open'} 
      ${className || ''}
    `}
      style={style}
      ref={ref}
      tabIndex={1}
    >
      <ul className='header-menu-floating-elm__content'>
        <HeaderMenuHeader />
        {/* <HeaderMenuItem
          prefix={<SettingPrefix />}
          suffix='⌘S'
        >
          Settings
        </HeaderMenuItem>
        <HeaderMenuItem
          prefix={<ZapPrefix />}
          suffix='?'
        >
          Keyboard shortcuts
        </HeaderMenuItem>
        <HeaderMenuItem
          prefix={<HelpCirclePrefix />}
          suffix='⌘/'
        >
          Support/Help
        </HeaderMenuItem> */}
        <HeaderMenuFooter />
      </ul>
    </div>
  });
