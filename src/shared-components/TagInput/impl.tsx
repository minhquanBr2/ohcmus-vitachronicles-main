"use client";

import { useCallback, useEffect, useRef } from "react";
import { CloseIcon, TimelineIcon } from "./Icons";
import "./styles.sass";
import { TagInputProps } from "./types";

export function TagInput({
  id,
  prefixElm = undefined,
  value,
  onChange,
  tagInputType,
  onRemove,
  className,
  style,
}: TagInputProps) {
  // const [localValue, setLocalValue] = useState("");
  const inputSearchRef = useRef<HTMLInputElement>(null);

  // onChange function for search input
  const onChangeSearchText = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange(id, event.target.value);
    },
    [inputSearchRef],
  );
  const onClickTag = useCallback(() => inputSearchRef.current?.focus(), []);

  useEffect(() => {
    if (inputSearchRef.current) {
      inputSearchRef.current.style.width =
        (value.length + 1) * 8 + 'px';
    }
  }, [value]);

  // useEffect(() => {
  //   onClickTag();
  // }, []);

  return (
    <button
      className={`tag-input tag-input--${tagInputType} ${className || ""}`}
      style={style}
      onClick={onClickTag}
      tabIndex={1}
    >
      {prefixElm ? prefixElm : <TimelineIcon />}
      <input
        type="text"
        value={value}
        onChange={onChangeSearchText}
        ref={inputSearchRef}
        style={{ width: '4px' }}
      />
      <div className="tag-input__close-btn" onClick={() => onRemove(id)} >
        <CloseIcon />
      </div>
    </button>
  );
}
