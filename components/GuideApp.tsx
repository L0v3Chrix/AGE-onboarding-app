"use client";
import { useState, useEffect, useCallback } from "react";
import { steps, Step, Section } from "@/lib/steps";

// ── Copy button ──────────────────────────────────────────────────────
function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className={`copy-btn ${copied ? "copied" : ""}`} onClick={copy}>
      {copied ? "✓ Copied!" : label}
    </button>
  );
}

// ── Link button ──────────────────────────────────────────────────────
function LinkButton({ href, buttonText, buttonNote }: { href: string; buttonText: string; buttonNote?: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          background: "linear-gradient(135deg, var(--accent), #4f46e5)",
          color: "#fff",
          padding: "0.65rem 1.25rem",
          borderRadius: "8px",
          fontSize: "0.9rem",
          fontWeight: 700,
          textDecoration: "none",
          width: "fit-content",
          transition: "opacity 0.2s"
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
        onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
      >
        {buttonText}
        <span style={{ fontSize: "0.75rem", opacity: 0.8 }}>↗</span>
      </a>
      {buttonNote && (
        <span style={{ fontSize: "0.78rem", color: "var(--muted)", paddingLeft: "0.25rem" }}>
          {buttonNote}
        </span>
      )}
    </div>
  );
}

// ── Visual step ──────────────────────────────────────────────────────
function VisualStep({ stepNumber, stepTitle, stepBody }: { stepNumber?: string; stepTitle?: string; stepBody?: string }) {
  const isWarning = stepNumber === "!";
  return (
    <div style={{
      display: "flex",
      gap: "1rem",
      alignItems: "flex-start",
      background: "#09090f",
      border: `1px solid ${isWarning ? "var(--amber-border)" : "var(--border)"}`,
      borderRadius: "12px",
      padding: "1rem 1.25rem"
    }}>
      <div style={{
        width: "2rem",
        height: "2rem",
        borderRadius: "50%",
        background: isWarning ? "var(--amber-bg)" : "var(--accent-glow)",
        border: `1.5px solid ${isWarning ? "var(--amber-border)" : "var(--accent)"}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontSize: "0.8rem",
        fontWeight: 800,
        color: isWarning ? "var(--amber)" : "var(--accent-light)"
      }}>
        {stepNumber}
      </div>
      <div style={{ flex: 1 }}>
        {stepTitle && (
          <div style={{ fontWeight: 700, color: "#fff", marginBottom: "0.4rem", fontSize: "0.95rem" }}>
            {stepTitle}
          </div>
        )}
        {stepBody && (
          <div style={{ color: "#a0a0c0", fontSize: "0.9rem", lineHeight: 1.7, whiteSpace: "pre-line" }}>
            {stepBody}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Terminal explainer ───────────────────────────────────────────────
function TerminalExplainer() {
  return (
    <div style={{
      background: "#07070f",
      border: "1px solid var(--border)",
      borderRadius: "10px",
      overflow: "hidden"
    }}>
      {/* Fake titlebar */}
      <div style={{
        background: "#0e0e20",
        borderBottom: "1px solid var(--border)",
        padding: "0.5rem 0.9rem",
        display: "flex",
        alignItems: "center",
        gap: "0.4rem"
      }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }} />
        <span style={{ marginLeft: "0.5rem", color: "#555", fontSize: "0.8rem" }}>Terminal</span>
      </div>
      {/* Fake terminal content */}
      <div style={{ padding: "1rem 1.25rem", fontFamily: "'SF Mono', 'Fira Code', monospace", fontSize: "0.85rem" }}>
        <div style={{ color: "#555" }}>Last login: Today at 9:00am</div>
        <div style={{ color: "#888", marginTop: "0.5rem" }}>
          yourname@MacBook ~ % <span style={{ color: "#c4b5fd" }}>node --version</span>
        </div>
        <div style={{ color: "#6ee7b7" }}>v24.0.0</div>
        <div style={{ color: "#888", marginTop: "0.25rem" }}>
          yourname@MacBook ~ % <span style={{ color: "#c4b5fd" }}>_</span>
        </div>
      </div>
      <div style={{
        background: "#0c0c1a",
        borderTop: "1px solid var(--border)",
        padding: "0.6rem 1.25rem",
        fontSize: "0.78rem",
        color: "#555"
      }}>
        ↑ You type a command after the % symbol and press Enter. That's it.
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

// ── Success box ──────────────────────────────────────────────────────
function SuccessBox({ text }: { text: string }) {
  return (
    <div style={{
      background: "var(--green-bg)",
      border: "1px solid var(--green-border)",
      borderRadius: "10px",
      padding: "1rem 1.25rem",
      display: "flex",
      gap: "0.75rem",
      alignItems: "flex-start"
    }}>
      <span style={{ fontSize: "1.25rem", flexShrink: 0 }}>✅</span>
      <div>
        <div style={{ fontWeight: 700, color: "#6ee7b7", marginBottom: "0.25rem", fontSize: "0.88rem" }}>Success looks like:</div>
        <div style={{ color: "#6ee7b7", lineHeight: 1.6, fontSize: "0.95rem", whiteSpace: "pre-line" }}>{text}</div>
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

// ── Section renderer ─────────────────────────────────────────────────
function SectionRenderer({
  section, platform, checks, onCheck, stepId
}: {
  section: Section; platform: "mac" | "win"; checks: Record<string, boolean>; onCheck: (k: string) => void; stepId: string;
}) {
  switch (section.type) {
    case "text":
      return <p style={{ color: "#c4c4d4", lineHeight: 1.75 }}>{section.text}</p>;

    case "why":
      return (
        <div style={{
          background: "#0c0c1a",
          borderLeft: "3px solid var(--accent)",
          borderRadius: "0 10px 10px 0",
          padding: "0.9rem 1.25rem"
        }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--accent-light)", marginBottom: "0.4rem" }}>
            Why you're doing this
          </div>
          <p style={{ color: "#c4c4d4", lineHeight: 1.7, fontSize: "0.95rem" }}>{section.text}</p>
        </div>
      );

    case "heading":
      return (
        <h3 style={{ fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent-light)", paddingTop: "0.5rem" }}>
          {section.title}
        </h3>
      );

    case "code":
      return <CodeBlock code={section.code!} codeLabel={section.codeLabel} />;

    case "link-button":
      return <LinkButton href={section.href!} buttonText={section.buttonText!} buttonNote={section.buttonNote} />;

    case "visual-step":
      return <VisualStep stepNumber={section.stepNumber} stepTitle={section.stepTitle} stepBody={section.stepBody} />;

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
          <div style={{ lineHeight: 1.65, whiteSpace: "pre-line" }}>{section.text}</div>
        </div>
      );
    }

    case "checklist":
      return (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {section.items?.map((item, i) => {
            const key = `${stepId}-chk-${i}-${item.slice(0, 15)}`;
            return <CheckItem key={key} text={item} checked={!!checks[key]} onToggle={() => onCheck(key)} />;
          })}
        </div>
      );

    case "substep":
      return (
        <div style={{ background: "#0a0a18", border: "1px solid var(--border)", borderRadius: "10px", padding: "1rem 1.25rem" }}>
          <div style={{ fontWeight: 700, color: "#fff", fontSize: "0.95rem", marginBottom: section.text ? "0.65rem" : 0 }}>
            {section.title}
          </div>
          {section.text && (
            <div style={{ color: "#a0a0c0", fontSize: "0.9rem", lineHeight: 1.7, whiteSpace: "pre-line" }}>{section.text}</div>
          )}
        </div>
      );

    case "terminal-explainer":
      return <TerminalExplainer />;

    case "platform-split":
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {(platform === "mac" ? section.mac : section.win)?.map((sub, i) => (
            <SectionRenderer key={i} section={sub} platform={platform} checks={checks} onCheck={onCheck} stepId={stepId} />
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
function StepCard({ step, platform, checks, onCheck, isActive }: {
  step: Step; platform: "mac" | "win"; checks: Record<string, boolean>; onCheck: (k: string) => void; isActive: boolean;
}) {
  return (
    <div id={step.id} style={{ scrollMarginTop: "5rem" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "2rem" }}>
        <div style={{
          width: "3.5rem", height: "3.5rem", borderRadius: "14px",
          background: isActive ? "linear-gradient(135deg, #14103a, #1a1040)" : "var(--surface)",
          border: isActive ? "1.5px solid #2a1a5e" : "1px solid var(--border)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.6rem", flexShrink: 0, transition: "all 0.3s"
        }}>
          {step.emoji}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem", flexWrap: "wrap" }}>
            {step.number > 0 && (
              <span style={{
                fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em",
                color: "var(--accent-light)", background: "var(--accent-glow)", padding: "0.15rem 0.5rem",
                borderRadius: "4px", border: "1px solid #2a1a5e"
              }}>
                Step {step.number} of {steps.filter(s => s.number > 0).length}
              </span>
            )}
            <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>⏱ {step.time}</span>
          </div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: "0.25rem", letterSpacing: "-0.02em" }}>
            {step.title}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>{step.subtitle}</p>
        </div>
      </div>
      <div style={{ paddingLeft: "4.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {step.sections.map((section, i) => (
          <SectionRenderer key={i} section={section} platform={platform} checks={checks} onCheck={onCheck} stepId={step.id} />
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
  const progress = Math.min(Math.round((doneChecks / Math.max(totalChecks, 24)) * 100), 100);
  const timeRemaining = Math.max(0, Math.round(120 * (1 - progress / 100)));

  useEffect(() => {
    if (navigator.userAgent.includes("Win")) setPlatform("win");
    try {
      const saved = localStorage.getItem("age-guide-v2-checks");
      if (saved) setChecks(JSON.parse(saved));
    } catch {}
  }, []);

  const handleCheck = useCallback((key: string) => {
    setChecks(prev => {
      const next = { ...prev, [key]: !prev[key] };
      try { localStorage.setItem("age-guide-v2-checks", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    const handler = () => {
      steps.forEach((step, i) => {
        const el = document.getElementById(step.id);
        if (el && el.getBoundingClientRect().top < 200) setActiveStep(i);
      });
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>

      {/* Sticky bar */}
      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(8,8,16,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ padding: "0.85rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)", borderRadius: "8px", padding: "0.3rem 0.55rem", fontWeight: 900, fontSize: "0.82rem", color: "#fff", letterSpacing: "0.05em" }}>
              AGE
            </div>
            <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Agent Setup Guide</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ display: "flex", gap: "0.35rem" }}>
              <button className={`platform-btn ${platform === "mac" ? "active" : ""}`} onClick={() => setPlatform("mac")}>🍎 Mac</button>
              <button className={`platform-btn ${platform === "win" ? "active" : ""}`} onClick={() => setPlatform("win")}>🪟 Windows</button>
            </div>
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
        <div style={{ padding: "0 1.5rem 0.85rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
              {doneChecks > 0 ? `${doneChecks} items completed` : "Ready to start"}
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
              {timeRemaining > 0 ? `~${timeRemaining} min remaining` : "Almost there! 🎉"}
            </span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: "linear-gradient(180deg, #0e0820 0%, #080810 100%)", padding: "5rem 1.5rem 4rem", textAlign: "center", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "660px", margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#7c3aed15", border: "1px solid #7c3aed40", borderRadius: "100px", padding: "0.4rem 1rem", fontSize: "0.8rem", color: "var(--accent-light)", fontWeight: 600, marginBottom: "1.75rem" }}>
            <span>🦞</span>
            <span>Powered by OpenClaw + Claude (Anthropic)</span>
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: "1.1rem", letterSpacing: "-0.03em" }}>
            Set Up Your<br />
            <span style={{ color: "var(--accent-light)" }}>Personal AI Agent</span>
          </h1>
          <p style={{ fontSize: "1.05rem", color: "#8888aa", lineHeight: 1.7, marginBottom: "2.25rem" }}>
            Step-by-step guide for non-developers. Every command has a copy button.
            Every link is clickable. Every step explains why before asking you to do anything.
          </p>
          <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2rem" }}>
            {[
              { icon: "⏱", text: "~2 hours" },
              { icon: "🧠", text: "Claude-powered" },
              { icon: "🎮", text: "Discord included" },
              { icon: "📋", text: "Every step explained" },
              { icon: "🙋", text: "Stuck? Claude helps" },
            ].map(b => (
              <div key={b.text} style={{ display: "flex", alignItems: "center", gap: "0.35rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", padding: "0.4rem 0.8rem", fontSize: "0.82rem", color: "#9090b8" }}>
                <span>{b.icon}</span><span>{b.text}</span>
              </div>
            ))}
          </div>
          <button
            style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)", color: "#fff", border: "none", padding: "0.85rem 2.25rem", borderRadius: "10px", fontSize: "1rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
            onClick={() => document.getElementById("before-you-start")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start Setup ↓
          </button>
        </div>
      </div>

      {/* Steps */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "3.5rem 1.5rem 6rem" }}>
        {steps.map((step, idx) => (
          <div key={step.id}>
            <StepCard step={step} platform={platform} checks={checks} onCheck={handleCheck} isActive={idx === activeStep} />
            {idx < steps.length - 1 && (
              <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, var(--border), transparent)", margin: "3.5rem 0" }} />
            )}
          </div>
        ))}

        {/* Footer */}
        <div style={{ marginTop: "4rem", background: "linear-gradient(135deg, #14103a, #0e0e1a)", border: "1px solid #2a1a5e", borderRadius: "18px", padding: "2.5rem", textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🎉</div>
          <h3 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#fff", marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>
            Your agent is live.
          </h3>
          <p style={{ color: "#8888aa", lineHeight: 1.7, maxWidth: "460px", margin: "0 auto 2rem" }}>
            Talk to it in Discord or your dashboard. It gets smarter every time you use it.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://discord.gg/nuTXRnsAWs" target="_blank" rel="noopener noreferrer" style={{ background: "var(--accent)", color: "#fff", padding: "0.65rem 1.5rem", borderRadius: "8px", fontSize: "0.9rem", fontWeight: 700, textDecoration: "none" }}>Join the AGE Server</a>
            <a href="https://docs.openclaw.ai" target="_blank" rel="noopener noreferrer" style={{ background: "var(--surface)", color: "#fff", padding: "0.65rem 1.5rem", borderRadius: "8px", fontSize: "0.9rem", fontWeight: 700, textDecoration: "none", border: "1px solid var(--border)" }}>OpenClaw Docs</a>
            <a href="https://raiizethevibe.com" target="_blank" rel="noopener noreferrer" style={{ background: "transparent", color: "var(--accent-light)", padding: "0.65rem 1.5rem", borderRadius: "8px", fontSize: "0.9rem", fontWeight: 700, textDecoration: "none", border: "1px solid #2a1a5e" }}>Raize The Vibe</a>
          </div>
        </div>
      </div>
    </div>
  );
}
