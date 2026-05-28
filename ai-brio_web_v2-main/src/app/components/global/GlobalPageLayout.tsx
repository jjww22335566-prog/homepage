import { useRef, type ReactNode } from "react";
import { GlobalFooter } from "./GlobalFooter";
import { FloatingCSButton } from "./FloatingCSButton";
import { GlobalHeader } from "./GlobalHeader";
import type { SectionType } from "./types";

export function GlobalPageLayout({
  children,
  currentSection = "landing",
}: {
  children: ReactNode;
  currentSection?: SectionType;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const currentPath =
    typeof window !== "undefined" ? window.location.pathname : "/";

  return (
    <div className="aibrio" style={{ background: "var(--color-bg)" }}>
      <GlobalHeader
        currentSection={currentSection}
        currentPath={currentPath}
      />
      <main id="main-content" role="main">
        {children}
      </main>
      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection={currentSection}
        currentPath={currentPath}
        footerRef={footerRef}
      />
    </div>
  );
}
