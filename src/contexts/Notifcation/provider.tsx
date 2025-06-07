"use client";
import { useCallback, } from "react";
import { toast, ToastContent, ToastOptions } from "react-toastify";
import { NotificationContext } from "./context";

type NotificationProviderProps = {
  children: React.ReactNode;
};

export function NotificationProvider({ children }: NotificationProviderProps) {

  const notify = useCallback(
    (
      content: ToastContent<unknown>,
      type?: "default" | "warn" | "success" | "info" | "error",
      options?: ToastOptions<unknown>
    ) => {
      switch (type) {
        case "warn":
          toast.warn(content, options ?? {
            style: {
              pointerEvents: "none"
            }
          });
          break;
        case "success":
          toast.success(content, options ?? {
            style: {
              pointerEvents: "none"
            }
          });
          break;
        case "info":
          toast.info(content, options ?? {
            style: {
              pointerEvents: "none"
            }
          });
          break;
        case "error":
          toast.error(content, options ?? {
            style: {
              pointerEvents: "none"
            }
          });
          break;
        default:
          toast(content, options ?? {
            style: {
              pointerEvents: "none"
            }
          });
          break;
      }
    },
    []
  );

  return (
    <NotificationContext.Provider
      value={{
        notify
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
