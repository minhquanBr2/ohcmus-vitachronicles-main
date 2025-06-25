"use client";
import { useHomepage } from "@contexts";
import {
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
  useClick,
  useDismiss,
  useFloating,
  useId,
  useInteractions,
  useRole,
  useTransitionStyles,
} from "@floating-ui/react";
import { Button, SearchField } from "@shared-components";
import { useEffect, useRef } from "react";
import "./styles.sass";

export function QAPopUp() {
  const { openQAPopUp, setOpenQAPopUp, qa, setQa, submit, qaButtonRef } = useHomepage();

  const describedById = useId();
  const labeledById = useId();

  const { refs, context } = useFloating({
    open: openQAPopUp,
    onOpenChange: setOpenQAPopUp,
    placement: "top-start", // anchored below the button
  });

  // 🔧 Manually bind the reference on mount
  useEffect(() => {
    if (qaButtonRef?.current) {
      refs.setReference(qaButtonRef.current);
    }
  }, [qaButtonRef, refs]);

  const click = useClick(context);
  const dismiss = useDismiss(context, {
    outsidePressEvent: "mousedown",
    escapeKey: true,
  });
  const role = useRole(context, { role: "dialog" });

  const { getFloatingProps } = useInteractions([click, dismiss, role]);
  const { isMounted, styles } = useTransitionStyles(context, {
    duration: 200,
    initial: {
      opacity: 0,
      transform: "translateY(10px)",
    },
    close: {
      opacity: 0,
      transform: "translateY(10px)",
    },
    common: {
      transformOrigin: "top",
    },
  });

  if (!isMounted) return null;

  console.log("QAPopUp rendered");

  return (
    <div
      ref={refs.setFloating}
      className="qa"
      style={styles}
      {...getFloatingProps()}
      aria-describedby={describedById}
      aria-label={labeledById}
    >
      <p className="qa__title">Q/A Submission</p>
      <SearchField
        placeholder="Enter text"
        className="qa__input-field"
        value={qa}
        onChange={setQa}
      />
      <Button
        className="qa__login-btn"
        onClick={() => submit("qa", true)}
        suffixElm="submit"
        disabled={qa === ""}
      >
        Submit
      </Button>
    </div>
  );
}
