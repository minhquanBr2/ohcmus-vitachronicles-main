"use client";
import { AuthProvider, NotificationProvider } from "@contexts";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "./styles.sass";
import { BaseLayoutProps } from "./types";

export function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <NotificationProvider>
      
      <AuthProvider>
        <div className="base-layout">
          {children}
        </div>
      </AuthProvider>

      <ToastContainer
        hideProgressBar
        newestOnTop
        closeButton={false}
        closeOnClick={false}
        theme="light"
        limit={4}
        position="bottom-right"
        autoClose={4000}
        style={{
          pointerEvents: "none",
          userSelect: "none",
        }}
      />
    </NotificationProvider>
  );
}
