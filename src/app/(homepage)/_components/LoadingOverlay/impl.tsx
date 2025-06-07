"use client";
import { useAuth, useHomepage } from "@contexts";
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
import { useRef } from "react";
import "./styles.sass";

export function LoadingOverlay() {
  const { loadingSubmit } = useHomepage();
  const { loadingLogout, loadingSignIn2, } = useAuth();

  const describedById = useId();
  const labeledById = useId();
  const loadingOverlay = useRef<HTMLDivElement>(null);

  const { refs, context } = useFloating({
    open: loadingLogout || loadingSignIn2 || loadingSubmit,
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

  return (
    isMounted && (
      <FloatingPortal>
        <FloatingOverlay
          className="loadding-overlay"
          lockScroll
          style={{
            overflow: "hidden",
          }}
        >
          <FloatingFocusManager modal={true} context={context} initialFocus={0}>
            <div
              className="loadding-wrapper"
              ref={refs.setFloating}
              {...getFloatingProps()}
            >
              <div
                ref={loadingOverlay}
                className={`loadding-content`}
                aria-describedby={describedById}
                aria-label={labeledById}
                style={styles}
              ></div>
              <p>
                {loadingLogout
                  ? "Signing out..."
                  : loadingSubmit
                    ? "Submitting..."
                    : loadingSignIn2 && "Signing in..."}
                <div className="loader"></div>
              </p>
            </div>
          </FloatingFocusManager>
        </FloatingOverlay>
      </FloatingPortal>
    )
  );
}
