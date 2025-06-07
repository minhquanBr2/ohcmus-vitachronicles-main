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
  const { openQAPopUp, setOpenQAPopUp, qa, setQa, submit } = useHomepage();

  const describedById = useId();
  const labeledById = useId();
  const qaPopUpRef = useRef<HTMLDivElement>(null);

  const { refs, context } = useFloating({
    open: openQAPopUp,
    onOpenChange: setOpenQAPopUp,
  });

  const click = useClick(context);
  const dismiss = useDismiss(context, {
    outsidePressEvent: "mousedown",
    escapeKey: true,
  });
  const role = useRole(context, {
    role: "dialog",
  });

  const { getFloatingProps } = useInteractions([click, dismiss, role]);
  const { isMounted, styles } = useTransitionStyles(context, {
    duration: 200,
    initial: {
      opacity: 0,
      transform: "translateY(100%)",
    },
    close: {
      opacity: 0,
      transform: "translateY(100%)",
    },
    common: {
      transformOrigin: "bottom",
    },
  });

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Enter" && openQAPopUp && qa !== "") {
        // qa(username, password);
        submit("qa", true);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
  }, []);

  return (
    isMounted && (
      <FloatingPortal>
        <FloatingOverlay
          className="qa-overlay"
          lockScroll
          style={{
            overflow: "hidden",
          }}
        >
          <FloatingFocusManager
            modal={true}
            context={context}
            initialFocus={-1}
          >
            <div
              className="qa-wrapper"
              ref={refs.setFloating}
              {...getFloatingProps()}
            >
              <div
                ref={qaPopUpRef}
                className={`qa`}
                aria-describedby={describedById}
                aria-label={labeledById}
                style={styles}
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
            </div>
          </FloatingFocusManager>
        </FloatingOverlay>
      </FloatingPortal>
    )
  );
}
