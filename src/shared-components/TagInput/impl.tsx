"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import dayjs from "dayjs";
import { CloseIcon, TimelineIcon } from "./Icons";
import "react-datepicker/dist/react-datepicker.css";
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
  const inputSearchRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<"date" | "month">("month");

  const handleDateChange = (date: Date | null) => {
    const formatted =
      mode === "month"
        ? dayjs(date).format("YYYY-MM")
        : dayjs(date).format("YYYY-MM-DD");
    onChange(id, formatted);
  };

  const onClickTag = useCallback(() => inputSearchRef.current?.focus(), []);

  useEffect(() => {
    if (inputSearchRef.current && tagInputType !== "timeline") {
      inputSearchRef.current.style.width = (value.length + 1) * 8 + "px";
    }
  }, [value, tagInputType]);

  const selectedDate = value
    ? new Date(value + (mode === "month" && value.length === 7 ? "-01" : ""))
    : new Date("2019-09-01");

  return (
    <div
      className={`tag-input tag-input--${tagInputType} ${className || ""}`}
      style={style}
      onClick={onClickTag}
      tabIndex={1}
    >
      {prefixElm ? prefixElm : <TimelineIcon />}

      {tagInputType === "timeline" ? (
        <div className="tag-input__calendar-wrapper">
          <div className="tag-input__calendar-wrapper__mode-toggle">
            <button
              className={mode === "date" ? "active" : ""}
              onClick={(e) => {
                e.stopPropagation();
                setMode("date");
              }}
            >
              Date
            </button>
            <button
              className={mode === "month" ? "active" : ""}
              onClick={(e) => {
                e.stopPropagation();
                setMode("month");
              }}
            >
              Month
            </button>
          </div>
          <DatePicker
            selected={selectedDate}
            onChange={handleDateChange}
            dateFormat={mode === "month" ? "yyyy-MM" : "yyyy-MM-dd"}
            showMonthYearPicker={mode === "month"}
            placeholderText={mode === "month" ? "Select month" : "Select date"}
          />
        </div>
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(id, e.target.value)}
          ref={inputSearchRef}
          style={{ width: "4px" }}
        />
      )}

      <div className="tag-input__close-btn" onClick={() => onRemove(id)}>
        <CloseIcon />
      </div>
    </div>
  );
}
