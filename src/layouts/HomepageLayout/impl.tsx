"use client";
import { HomepageBody } from "./HomepageBody";
import { HomepageHeader } from "./HomepageHeader";
import "./styles.sass";
import { HomepageLayoutProps } from "./types";

export function HomepageLayout({ children }: HomepageLayoutProps) {
  return <div className="homepage-layout">
    <HomepageHeader />
    <HomepageBody>{children}</HomepageBody>
  </div>;
}
