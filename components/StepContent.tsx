"use client";
import { StepSection } from "@/lib/steps";

export function StepContent({ sections }: { sections: StepSection[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {sections.map((section, i) => {
        switch (section.type) {
          case "text":
            return (
              <p key={i} style={{ color: "#c4c4d4", lineHeight: 1.75, fontSize: "1rem" }}>
                {section.text}
              </p>
            );

          case "heading":
            return (
              <h3 key={i} style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--accent-light)",
                marginTop: "0.5rem"
              }}>
                {section.title}
              </h3>
            );

          case "code":
            return (
              <div key={i} className="code-block">
                <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                  {section.code}
                </pre>
              </div>
            );

          case "callout-tip":
          case "callout-warn":
          case "callout-info":
            return (
              <div key={i} className={`callout-${section.type.split("-")[1]}`}>
                {section.label && (
                  <div style={{ fontWeight: 700, marginBottom: "0.4rem", fontSize: "0.9rem" }}>
                    {section.label}
                  </div>
                )}
                <div style={{ lineHeight: 1.65 }}>{section.text}</div>
              </div>
            );

          case "checklist":
            return (
              <ul key={i} style={{ display: "flex", flexDirection: "column", gap: "0.6rem", listStyle: "none" }}>
                {section.items?.map((item, j) => (
                  <li key={j} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", color: "#c4c4d4" }}>
                    <span style={{
                      width: "1.25rem",
                      height: "1.25rem",
                      borderRadius: "50%",
                      border: "1.5px solid var(--accent)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "0.1rem",
                      fontSize: "0.65rem",
                      color: "var(--accent-light)"
                    }}>
                      ✓
                    </span>
                    <span style={{ lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            );

          case "substep":
            return (
              <div key={i} style={{
                background: "#0a0a18",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "1rem 1.25rem"
              }}>
                <div style={{
                  fontWeight: 700,
                  color: "#fff",
                  fontSize: "0.9rem",
                  marginBottom: section.text ? "0.6rem" : 0
                }}>
                  {section.title}
                </div>
                {section.text && (
                  <div style={{ color: "#a0a0c0", fontSize: "0.9rem", lineHeight: 1.65, whiteSpace: "pre-line" }}>
                    {section.text}
                  </div>
                )}
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
