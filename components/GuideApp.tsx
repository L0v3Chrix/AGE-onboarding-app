"use client";
import { useState, useEffect, useCallback } from "react";
import { steps, Step, Section } from "@/lib/steps";

// ── Copy button ──────────────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className={`copy-btn ${copied ? "copied" : ""}`} onClick={copy}>
      {copied ? "✓ Copied!" : "Copy"}
    </button>
  );
}

// ── Terminal explainer ───────────────────────────────────────────────
function TerminalExplainer() {
  return (
    <div className="screenshot-box">
      <div className="screenshot-titlebar">
        <div className="dot-red" />
        <div className="dot-yellow" />
        <div className="dot-green" />
        <span style={{ marginLeft: "0.5rem", color: "#666", fontSize: "0.8rem" }}>Terminal — bash</span>
      </div>
      <div style={{ color: "#888", marginBottom: "0.25rem" }}>Last login: Today</div>
      <div style={{ color: "#888" }}>
        yourname@MacBook-Pro ~ % <span style={{ color: "#c4b5fd" }}>_</span>
      </div>
      <div style={{ marginTop: "1rem", color: "#666", fontSize: "0.8rem", borderTop: "1px solid #1a1a2e", paddingTop: "0.75rem" }}>
        ↑ The blinking cursor means Terminal is ready for a command.<br />
        You type a command and press Enter. That's it.
      </div>
    </div>
  );
}

// ── Stuck button ─────────────────────────────────────────────────────
function StuckButton({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
      <button className="stuck-btn" onClick={copy}>
        {copied ? "✓ Copied to clipboard!" : "🙋 I'm stuck — copy Claude prompt"}
      </button>
      {copied && (
        <span style={{ fontSize: "0.8rem", color: "#fcd34d" }}>
          Paste this into Claude desktop to get help
        </span>
      )}
    </div>
  );
}

// ── Code block ───────────────────────────────────────────────────────
function CodeBlock({ code, codeLabel }: { code: string; codeLabel?: string }) {
  return (
    <div className="code-block-wrap">
      {codeLabel && (
        <div className="code-label">
          <span>⌨</span>
          {codeLabel}
        </div>
      )}
      <CopyButton text={code} />
      <div className="code-body">{code}</div>
    </div>
  );
}

// ── Success state ────────────────────────────────────────────────────
function SuccessBox({ text }: { text: string }) {
  return (
    <div style={{
      background: "var(--green-bg)",
      border: "1px solid var(--green-border)",
      borderRadius: "10px",
      padding: "1rem 1.25rem",
      display: "flex",
      alignItems: "flex-start",
      gap: "0.75rem"
    }}>
      <span style={{ fontSize: "1.25rem", flexShrink: 0 }}>✅</span>
      <div>
        <div style={{ fontWeight: 700, color: "#6ee7b7", marginBottom: "0.25rem", fontSize: "0.88rem" }}>
          Success looks like:
        </div>
        <div style={{ color: "#6ee7b7", lineHeight: 1.6, fontSize: "0.95rem" }}>{text}</div>
      </div>
    </div>
  );
}

// ── Checklist item ───────────────────────────────────────────────────
function CheckItem({ text, checked, onToggle }: { text: string; checked: boolean; onToggle: () => void }) {
  return (
    <div className="check-item" onClick={onToggle}>
      <div className={`check-box ${checked ? "checked" : ""}`}>
        {checked && <span style={{ color: "#fff", fontSize: "0.7rem", fontWeight: 900 }}>✓</span>}
      </div>
      <div className={`check-text ${checked ? "checked" : ""}`}>{text}</div>
    </div>
  );
}

// ── Render a section ─────────────────────────────────────────────────
function SectionRenderer({
  section,
  platform,
  checks,
  onCheck,
  stepId
}: {
  section: Section;
  platform: "mac" | "win";
  checks: Record<string, boolean>;
  onCheck: (key: string) => void;
  stepId: string;
}) {
  switch (section.type) {
    case "text":
      return <p style={{ color: "#c4c4d4", lineHeight: 1.75 }}>{section.text}</p>;

    case "why":
      return (
        <div style={{
          background: "#0c0c1a",
          border: "1px solid var(--border)",
          borderLeft: "3px solid var(--accent)",
          borderRadius: "0 10px 10px 0",
          padding: "1rem 1.25rem"
        }}>
          <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--accent-light)", marginBottom: "0.4rem" }}>
            Why you're doing this
          </div>
          <p style={{ color: "#c4c4d4", lineHeight: 1.7, fontSize: "0.95rem" }}>{section.text}</p>
        </div>
      );

    case "heading":
      return (
        <h3 style={{
          fontSize: "0.82rem",
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "var(--accent-light)",
          paddingTop: "0.5rem"
        }}>
          {section.title}
        </h3>
      );

    case "code":
      return <CodeBlock code={section.code!} codeLabel={section.codeLabel} />;

    case "callout-green":
    case "callout-amber":
    case "callout-blue":
    case "callout-red":
    case "callout-purple":
    case "callout-tip": {
      const color = section.type === "callout-green" ? "green"
        : section.type === "callout-amber" ? "amber"
        : section.type === "callout-blue" ? "blue"
        : section.type === "callout-red" ? "red"
        : "purple";
      return (
        <div className={`callout callout-${color}`}>
          {section.label && <div className="callout-label">{section.label}</div>}
          <div style={{ lineHeight: 1.65 }}>{section.text}</div>
        </div>
      );
    }

    case "checklist":
      return (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {section.items?.map((item, i) => {
            const key = `${stepId}-check-${i}-${item.slice(0, 20)}`;
            return (
              <CheckItem
                key={key}
                text={item}
                checked={!!checks[key]}
                onToggle={() => onCheck(key)}
              />
            );
          })}
        </div>
      );

    case "substep":
      return (
        <div style={{
          background: "#0a0a18",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          padding: "1rem 1.25rem"
        }}>
          <div style={{ fontWeight: 700, color: "#fff", fontSize: "0.95rem", marginBottom: section.text ? "0.65rem" : 0 }}>
            {section.title}
          </div>
          {section.text && (
            <div style={{ color: "#a0a0c0", fontSize: "0.9rem", lineHeight: 1.7, whiteSpace: "pre-line" }}>
              {section.text}
            </div>
          )}
        </div>
      );

    case "terminal-explainer":
      return <TerminalExplainer />;

    case "platform-split":
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {(platform === "mac" ? section.mac : section.win)?.map((sub, i) => (
            <SectionRenderer
              key={i}
              section={sub}
              platform={platform}
              checks={checks}
              onCheck={onCheck}
              stepId={stepId}
            />
          ))}
        </div>
      );

    case "success-looks-like":
      return <SuccessBox text={section.successText!} />;

    case "stuck-prompt":
      return <StuckButton prompt={section.stuckPrompt!} />;

    default:
      return null;
  }
}

// ── Step card ────────────────────────────────────────────────────────
function StepCard({
  step,
  platform,
  checks,
  onCheck,
  isActive
}: {
  step: Step;
  platform: "mac" | "win";
  checks: Record<string, boolean>;
  onCheck: (key: string) => void;
  isActive: boolean;
}) {
  return (
    <div id={step.id} style={{ scrollMarginTop: "5rem" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "2rem" }}>
        <div style={{
          width: "3.5rem",
          height: "3.5rem",
          borderRadius: "14px",
          background: isActive
            ? "linear-gradient(135deg, #14103a, #1a1040)"
            : "var(--surface)",
          border: isActive ? "1.5px solid #2a1a5e" : "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.6rem",
          flexShrink: 0,
          transition: "all 0.3s"
        }}>
          {step.emoji}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem", flexWrap: "wrap" }}>
            {step.number > 0 && (
              <span style={{
                fontSize: "0.7rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--accent-light)",
                background: "var(--accent-glow)",
                padding: "0.15rem 0.5rem",
                borderRadius: "4px",
                border: "1px solid #2a1a5e"
              }}>
                Step {step.number} of {steps.filter(s => s.number > 0).length}
              </span>
            )}
            <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
              ⏱ {step.time}
            </span>
          </div>
          <h2 style={{
            fontSize: "1.5rem",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.15,
            marginBottom: "0.3rem",
            letterSpacing: "-0.02em"
          }}>
            {step.title}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>{step.subtitle}</p>
        </div>
      </div>

      {/* Content */}
      <div style={{ paddingLeft: "4.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {step.sections.map((section, i) => (
          <SectionRenderer
            key={i}
            section={section}
            platform={platform}
            checks={checks}
            onCheck={onCheck}
            stepId={step.id}
          />
        ))}
      </div>
    </div>
  );
}

// ── Main app ─────────────────────────────────────────────────────────
export default function GuideApp() {
  const [platform, setPlatform] = useState<"mac" | "win">("mac");
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [activeStep, setActiveStep] = useState(0);
  const totalChecks = Object.keys(checks).length;
  const doneChecks = Object.values(checks).filter(Boolean).length;
  const progress = totalChecks > 0 ? Math.round((doneChecks / Math.max(totalChecks, 20)) * 100) : 0;

  // Detect platform
  useEffect(() => {
    if (navigator.userAgent.includes("Win")) setPlatform("win");
    // Load saved checks
    try {
      const saved = localStorage.getItem("age-guide-checks");
      if (saved) setChecks(JSON.parse(saved));
    } catch {}
  }, []);

  const handleCheck = useCallback((key: string) => {
    setChecks(prev => {
      const next = { ...prev, [key]: !prev[key] };
      try { localStorage.setItem("age-guide-checks", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  // Scroll spy
  useEffect(() => {
    const handler = () => {
      steps.forEach((step, i) => {
        const el = document.getElementById(step.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < 200) setActiveStep(i);
        }
      });
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const timeRemaining = Math.max(0, Math.round(90 * (1 - progress / 100)));

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>

      {/* Sticky top bar */}
      <div style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(8,8,16,0.97)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)"
      }}>
        {/* Nav */}
        <div style={{
          padding: "0.85rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.75rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              borderRadius: "8px",
              padding: "0.3rem 0.55rem",
              fontWeight: 900,
              fontSize: "0.82rem",
              color: "#fff",
              letterSpacing: "0.05em"
            }}>AGE</div>
            <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Agent Setup Guide</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            {/* Platform selector */}
            <div style={{ display: "flex", gap: "0.35rem" }}>
              <button
                className={`platform-btn ${platform === "mac" ? "active" : ""}`}
                onClick={() => setPlatform("mac")}
              >
                🍎 Mac
              </button>
              <button
                className={`platform-btn ${platform === "win" ? "active" : ""}`}
                onClick={() => setPlatform("win")}
              >
                🪟 Windows
              </button>
            </div>
            {/* Step dots */}
            <div style={{ display: "flex", gap: "0.35rem", alignItems: "center" }}>
              {steps.map((s, i) => (
                <button
                  key={s.id}
                  className={`step-dot ${i === activeStep ? "active" : i < activeStep ? "done" : ""}`}
                  onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
                  title={s.title}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ padding: "0 1.5rem 0.85rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
              {doneChecks > 0 ? `${doneChecks} items completed` : "Ready to start"}
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
              {timeRemaining > 0 ? `~${timeRemaining} min remaining` : "Almost done! 🎉"}
            </span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(180deg, #0e0820 0%, #080810 100%)",
        padding: "5rem 1.5rem 4rem",
        textAlign: "center",
        borderBottom: "1px solid var(--border)"
      }}>
        <div style={{ maxWidth: "660px", margin: "0 auto" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "#7c3aed15",
            border: "1px solid #7c3aed40",
            borderRadius: "100px",
            padding: "0.4rem 1rem",
            fontSize: "0.8rem",
            color: "var(--accent-light)",
            fontWeight: 600,
            marginBottom: "1.75rem"
          }}>
            <span>🦞</span>
            <span>Powered by OpenClaw + Claude (Anthropic)</span>
          </div>
          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.15,
            marginBottom: "1.1rem",
            letterSpacing: "-0.03em"
          }}>
            Set Up Your<br />
            <span style={{ color: "var(--accent-light)" }}>Personal AI Agent</span>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "#8888aa", lineHeight: 1.7, marginBottom: "2.25rem" }}>
            A complete, step-by-step guide written for people who aren't developers.
            Every command is explained. Every action has a reason.
            You'll have a working AI agent in about 90 minutes.
          </p>
          <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "1.25rem" }}>
            {[
              { icon: "⏱", text: "~90 minutes" },
              { icon: "🧠", text: "Claude-powered" },
              { icon: "🔒", text: "Your machine" },
              { icon: "📋", text: "Every step explained" },
              { icon: "🙋", text: "Stuck? Claude helps" },
            ].map(b => (
              <div key={b.text} style={{
                display: "flex", alignItems: "center", gap: "0.35rem",
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: "8px", padding: "0.4rem 0.8rem", fontSize: "0.82rem", color: "#9090b8"
              }}>
                <span>{b.icon}</span><span>{b.text}</span>
              </div>
            ))}
          </div>
          <button
            style={{
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              color: "#fff",
              border: "none",
              padding: "0.8rem 2rem",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit"
            }}
            onClick={() => document.getElementById("before-you-start")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start the Guide ↓
          </button>
        </div>
      </div>

      {/* Steps */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "3.5rem 1.5rem 6rem" }}>
        {steps.map((step, idx) => (
          <div key={step.id}>
            <StepCard
              step={step}
              platform={platform}
              checks={checks}
              onCheck={handleCheck}
              isActive={idx === activeStep}
            />
            {idx < steps.length - 1 && (
              <div style={{
                height: "1px",
                background: "linear-gradient(90deg, transparent, var(--border), transparent)",
                margin: "3.5rem 0"
              }} />
            )}
          </div>
        ))}

        {/* Completion footer */}
        <div style={{
          marginTop: "4rem",
          background: "linear-gradient(135deg, #14103a, #0e0e1a)",
          border: "1px solid #2a1a5e",
          borderRadius: "18px",
          padding: "2.5rem",
          textAlign: "center"
        }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🎉</div>
          <h3 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#fff", marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>
            Your agent is live.
          </h3>
          <p style={{ color: "#8888aa", lineHeight: 1.7, maxWidth: "460px", margin: "0 auto 2rem" }}>
            This is just the beginning. Your agent gets more useful every time you interact with it.
            Keep the Claude desktop app nearby — it's your co-pilot for everything.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://docs.openclaw.ai" target="_blank" rel="noopener noreferrer" style={{
              background: "var(--accent)", color: "#fff", padding: "0.65rem 1.5rem",
              borderRadius: "8px", fontSize: "0.9rem", fontWeight: 700, textDecoration: "none"
            }}>OpenClaw Docs</a>
            <a href="https://discord.com/invite/clawd" target="_blank" rel="noopener noreferrer" style={{
              background: "var(--surface)", color: "#fff", padding: "0.65rem 1.5rem",
              borderRadius: "8px", fontSize: "0.9rem", fontWeight: 700, textDecoration: "none",
              border: "1px solid var(--border)"
            }}>Community</a>
            <a href="https://raiizethevibe.com" target="_blank" rel="noopener noreferrer" style={{
              background: "transparent", color: "var(--accent-light)", padding: "0.65rem 1.5rem",
              borderRadius: "8px", fontSize: "0.9rem", fontWeight: 700, textDecoration: "none",
              border: "1px solid #2a1a5e"
            }}>Raize The Vibe</a>
          </div>
        </div>
      </div>
    </div>
  );
}
