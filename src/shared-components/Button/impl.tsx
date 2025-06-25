"use client";

import React, { useMemo, forwardRef } from "react";
import { ButtonProps } from "./types";
import "./styles.sass";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      prefixElm,
      children,
      suffixElm,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const suffix = useMemo(() => {
      switch (suffixElm) {
        case "submit":
          return (
            <svg
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.33516 9.66484L15.5246 1.47541M7.43467 9.92071L9.48445 15.1916C9.66503 15.6559 9.75531 15.8881 9.88541 15.9559C9.99819 16.0146 10.1325 16.0147 10.2454 15.9561C10.3756 15.8885 10.4661 15.6564 10.6472 15.1923L15.7874 2.02075C15.9509 1.60178 16.0326 1.39229 15.9879 1.25843C15.949 1.14218 15.8578 1.05095 15.7416 1.01212C15.6077 0.9674 15.3982 1.04915 14.9793 1.21265L1.80773 6.35276C1.34361 6.53388 1.11154 6.62444 1.04391 6.75462C0.985287 6.86746 0.985366 7.00181 1.04413 7.11459C1.11191 7.24469 1.34408 7.33497 1.80841 7.51555L7.07929 9.56533C7.17354 9.60199 7.22067 9.62032 7.26035 9.64862C7.29553 9.67371 7.32629 9.70447 7.35138 9.73965C7.37968 9.77933 7.39801 9.82646 7.43467 9.92071Z"
                stroke="#323232"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          );

        default:
          return suffixElm;
      }
    }, [suffixElm]);

    return (
      <button
        ref={ref} // ✅ this now works
        className={`button ${className || ""}`}
        style={style}
        {...props}
      >
        <div className="button__content">
          {prefixElm && (
            <div className="button__content__prefix">{prefixElm}</div>
          )}
          <div className="button__content__children">{children}</div>
        </div>
        {suffix && <div className="button__suffix">{suffix}</div>}
      </button>
    );
  }
);