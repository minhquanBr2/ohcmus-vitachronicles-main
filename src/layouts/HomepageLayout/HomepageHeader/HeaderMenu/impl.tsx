'use client';
import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  safePolygon,
  size,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole
} from '@floating-ui/react';
import { useState } from 'react';
import { HeaderMenuFloatingElm } from './HeaderMenuFloatingElm';
import { HeaderMenuSelector } from './HeaderMenuSelector';
import './styles.sass';

export function HeaderMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    strategy: 'absolute',
    placement: 'bottom-end',
    transform: true,
    open: isOpen,
    onOpenChange: setIsOpen,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset({ mainAxis: 5 }),
      flip(),
      size({
        apply({ elements, availableWidth, availableHeight }) {
          Object.assign(elements.floating.style, {
            maxWidth: `${availableWidth}px`,
            maxHeight: `${availableHeight}px`,
          });
        },
        padding: 5,
      }),
    ],
  });

  const hover = useHover(context, {
    // Configure the delay for opening and closing separately.
    delay: {
      open: 50,
      close: 250,
    },
    handleClose: safePolygon(),
  });

  // Opens the floating element while the reference element has focus, like CSS :focus.
  const focus = useFocus(context);

  const dismiss = useDismiss(context);

  // Adds base screen reader props to the reference and floating elements for a given role.
  const role = useRole(context, {
    enabled: true,
    role: 'menu',
  });

  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, dismiss, role]);

  return (
    <div
      className='header-menu'
      ref={refs.setReference}
      {...getReferenceProps()}
    >
      {/* Selector */}
      <HeaderMenuSelector />

      {/* Dropdown options */}
      <FloatingPortal>
        <FloatingFocusManager context={context} modal={true} initialFocus={-1}>
          <HeaderMenuFloatingElm
            ref={refs.setFloating}
            open={isOpen}
            style={floatingStyles}
            {...getFloatingProps()}
          />
        </FloatingFocusManager>
      </FloatingPortal>
    </div>
  );
}
