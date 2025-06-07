"use client";

import { TimelineIcon } from "./Icons";
import "./styles.sass";
import { TagProps } from "./types";

export function Tag({
  prefixElm = undefined,
  tagType,
  children,
  className,
  style,
  ...props
}: TagProps) {

  return (

    <button
      className={`tag tag--${tagType} ${className || ""}`}
      style={style}
      {...props}
    >
      {prefixElm ? prefixElm : <TimelineIcon />}
      {
        children &&
        <span>
          {children}
        </span>
      }
    </button>
  );
}
