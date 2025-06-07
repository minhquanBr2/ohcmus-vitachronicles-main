'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CloseXIcon } from "./CloseXIcon";
import { SearchPrefix } from "./Prefixes";
import { CalendarPrefix } from "./Prefixes/CalendarPrefix";
import { LocationPrefix } from "./Prefixes/LocationPrefix";
import './styles.sass';
import { SearchFieldProps } from "./types";

export function SearchField({
  title,
  subtitle,
  placeholder = "Search",
  value,
  onChange,
  prefix,
  type = "text",
  children,
  onChangeFocused,
  onClick,
  style,
  className,
}: SearchFieldProps) {
  const searchInputWrapperRef = useRef<HTMLDivElement>(null);
  const prefixRef = useRef<HTMLDivElement>(null);

  const [prefixWidth, setPrefixWidth] = useState(0);
  // const [localValue, setLocalValue] = useState("");
  const [focused, setFocused] = useState(false)

  const onFocus = useCallback(() => {
    setFocused(true);
    if (onChangeFocused){
      onChangeFocused(true);
    }
  }, []);
  
  const onBlur = useCallback(() => {
    setFocused(false);
    if (onChangeFocused) {
      onChangeFocused(false);
    }
  }, []);

  // const onErase = useCallback(() => setLocalValue(""), []);

  const prefixElement = useMemo(() => {
    switch (prefix) {
      case 'search':
        return <SearchPrefix />;
      case 'calendar':
        return <CalendarPrefix />;
      case 'location':
        return <LocationPrefix />;
      default:
        return prefix;
    }
  }, [prefix]);

  const placeholderText = useMemo(() => focused ? "" : placeholder, [focused, placeholder]);

  useEffect(() => {
    setPrefixWidth(prefixRef.current ? prefixRef.current.offsetWidth : 0);
  }, [prefixRef]);

  // useEffect(() => {
  //   if (onChange) {
  //     onChange(localValue);
  //   }
  //   else if (value !== undefined && value !== null) {
  //     setLocalValue(value);
  //   }
  // }, [onChange, value, localValue]);

  // console.log(focused);
  return (
    <div
      className={`
        search-field 
        ${className || ''} 
      `}
      onClick={onClick}
      ref={searchInputWrapperRef}
      style={style}
    >
      {
        (title || subtitle) &&
        <div className="search-field__text">

          {
            title &&
            <p className="search-field__text__title">
              {title}
            </p>
          }

          {
            subtitle &&
            <p className="search-field__text__subtitle">
              {subtitle}
            </p>
          }
        </div>
      }

      <div className="search-field__input">
        {
          prefixElement &&
          <div className="search-field__input__prefix" ref={prefixRef}>
            {prefixElement}
          </div>
        }

        <input
          type={type}
          placeholder={placeholderText}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          style={{
            paddingLeft: `calc(22px + ${prefixWidth.toString() + 'px'})`, paddingRight: '50px'
          }}
        />
        {children}
        {/* {
          focused &&
          <CloseXIcon onErase={onErase} />
        } */}
      </div>
    </div>
  );
}
