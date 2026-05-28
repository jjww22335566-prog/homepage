import { type ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function SectionWrapper({ id, title, description, children }: Props) {
  return (
    <section
      id={id}
      style={{
        marginBottom: "var(--space-8)",
        scrollMarginTop: "var(--space-4)",
      }}
    >
      <div
        style={{
          marginBottom: "var(--space-5)",
          paddingBottom: "var(--space-3)",
          borderBottom: "1px solid var(--color-border-light)",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-en-display)",
            fontSize: 28,
            fontWeight: 700,
            color: "var(--color-text-primary)",
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
            margin: 0,
          }}
        >
          {title}
        </h2>
        {description && (
          <p
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 13,
              color: "var(--color-text-muted)",
              marginTop: 4,
              marginBottom: 0,
            }}
          >
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

export function SubSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div style={{ marginBottom: "var(--space-6)" }}>
      <h3
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 13,
          fontWeight: 600,
          color: "var(--color-text-muted)",
          marginBottom: "var(--space-3)",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          margin: "0 0 var(--space-3) 0",
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

export function TokenLabel({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        color: "var(--color-text-muted)",
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </span>
  );
}
