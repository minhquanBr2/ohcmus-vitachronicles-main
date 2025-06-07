'use client';
import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  size,
  useClick,
  useDismiss,
  useFloating,
  useFocus,
  useInteractions,
  useRole
} from '@floating-ui/react';
import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { InputDropdownMenu } from './InputDropdownMenu';
import { InputDropdownSelector } from './InputDropdownSelector';
import './styles.sass';
import { InputDropdownOption, InputDropdownProps } from './types';

export function InputDropdown({
  menuWidth = 'auto',
  options = [],
  value,
  onChange,
  defaultValue,
  className,
  style,
  showDefaultText = true,
}: InputDropdownProps) {
  const id = useId();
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
        apply({ rects, elements, availableWidth, availableHeight }) {
          Object.assign(elements.floating.style, {
            width: `${!menuWidth || menuWidth === 'auto' ? rects.reference.width : menuWidth}px`,
            maxWidth: `${availableWidth}px`,
            maxHeight: `${availableHeight}px`,
          });
        },
        padding: 5,
      }),
    ],
  });

  // Opens or closes the floating element when clicking the reference element.
  const click = useClick(context, {
    event: 'mousedown',
    // Whether to toggle the open state with repeated clicks.
    toggle: false,
    // Whether to add keyboard handlers (Enter and Space key functionality)
    // for non-button elements (to open/close the floating element via keyboard “click”).
    keyboardHandlers: false,
  });
  // Opens the floating element while the reference element has focus, like CSS :focus.
  const focus = useFocus(context);
  // Closes the floating element when a dismissal is requested — by default,
  // when the user presses the escape key or outside of the floating element.
  const dismiss = useDismiss(context);
  // Adds base screen reader props to the reference and floating elements for a given role.
  const role = useRole(context, {
    enabled: true,
    role: 'menu',
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([click, focus, dismiss, role]);

  const defaultSelectedValue = useMemo(
    () => defaultValue ?? options.length > 0 ? options[0].value : '',
    [defaultValue, options[0]]
  );

  // Logic
  const [localValue, setLocalValue] = useState<string>(defaultSelectedValue);
  const [showDefault, setShowDefault] = useState(false);

  const label = useMemo(() => {
    const val = options.find((element) => element.value === localValue);
    if (!val) {
      setLocalValue(options.length > 0 ? options[0].value : '')
      return options.length > 0 ? options[0].label : '';
    }
    return val.label;
  }, [options, localValue]);

  const onChangeValue = useCallback((checked: boolean, option: InputDropdownOption) => {
    setShowDefault(false);
    if (checked) {
      setLocalValue(option.value);
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    setShowDefault(showDefaultText && true);
  }, []);

  useEffect(() => {
    if (onChange) {
      onChange(localValue);
    }
    else if (value !== undefined && value !== null) {
      setLocalValue(value);
    }
  }, [onChange, value, localValue]);

  return (
    <div
      className={`input-dropdown ${className || ''}`}
      style={style}
      ref={refs.setReference}
      id={id}
      {...getReferenceProps()}
    >
      {/* Selector */}
      <InputDropdownSelector
        label={label}
        open={isOpen}
        displayDefault={showDefault}
      />

      {/* Dropdown options */}
      <FloatingPortal>
        <FloatingFocusManager context={context} modal={true} initialFocus={-1}>
          <InputDropdownMenu
            ref={refs.setFloating}
            inputName={id}
            open={isOpen}
            value={localValue}
            onChange={onChangeValue}
            options={options}
            style={floatingStyles}
            {...getFloatingProps()}
          />
        </FloatingFocusManager>
      </FloatingPortal>
    </div>
  );
}
