import { steps } from "@/lib/steps";
import { StepContent } from "@/components/StepContent";

export default function Home() {
  const totalTime = "~90 min";

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>

      {/* Nav */}
      <nav style={{
        borderBottom: "1px solid var(--border)",
        padding: "1rem 1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        background: "rgba(8,8,16,0.95)",
        backdropFilter: "blur(10px)",
        zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{
            background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
            borderRadius: "8px",
            padding: "0.35rem 0.6rem",
            fontWeight: 900,
            fontSize: "0.85rem",
            color: "#fff",
            letterSpacing: "0.05em"
          }}>
            AGE
          </div>
          <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            Agent Setup Guide
          </span>
        </div>
        <a
          href="https://raiizethevibe.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "var(--muted)",
            fontSize: "0.8rem",
            textDecoration: "none"
          }}
        >
          Raize The Vibe →
        </a>
      </nav>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(180deg, #0e0820 0%, #080810 100%)",
        padding: "5rem 1.5rem 4rem",
        textAlign: "center",
        borderBottom: "1px solid var(--border)"
      }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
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
            <span>Powered by OpenClaw + Anthropic Claude</span>
          </div>

          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.15,
            marginBottom: "1.25rem",
            letterSpacing: "-0.03em"
          }}>
            Set Up Your Personal<br />
            <span style={{ color: "var(--accent-light)" }}>AI Agent</span>
          </h1>

          <p style={{
            fontSize: "1.1rem",
            color: "#8888aa",
            lineHeight: 1.65,
            marginBottom: "2.5rem"
          }}>
            A step-by-step guide to installing OpenClaw and connecting Claude —
            your AI agent that works 24/7, knows who you are, and gets smarter over time.
            No coding experience required.
          </p>

          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { icon: "⏱", text: totalTime + " total" },
              { icon: "🧠", text: "Claude-powered" },
              { icon: "🔒", text: "Your data, your machine" },
              { icon: "💻", text: "Mac + Windows" },
            ].map((b) => (
              <div key={b.text} style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "0.45rem 0.85rem",
                fontSize: "0.85rem",
                color: "#9090b8"
              }}>
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Steps */}
      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "3rem 1.5rem 6rem" }}>

        {/* Progress overview */}
        <div style={{
          display: "flex",
          gap: "0.35rem",
          marginBottom: "3rem",
          flexWrap: "wrap"
        }}>
          {steps.map((s) => (
            <div key={s.id} style={{
              flex: 1,
              minWidth: "2rem",
              height: "4px",
              borderRadius: "2px",
              background: s.number === 0 ? "var(--accent)" : "var(--border)"
            }} />
          ))}
        </div>

        {/* Each step */}
        {steps.map((step, idx) => (
          <div
            key={step.id}
            id={step.id}
            style={{
              marginBottom: idx < steps.length - 1 ? "3.5rem" : 0,
              scrollMarginTop: "5rem"
            }}
          >
            {/* Step header */}
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "1rem",
              marginBottom: "1.5rem"
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "3rem",
                height: "3rem",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #14103a, #0e0e1a)",
                border: "1px solid #2a1a5e",
                fontSize: "1.5rem",
                flexShrink: 0
              }}>
                {step.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
                  {step.number > 0 && (
                    <span style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--accent-light)",
                      background: "var(--accent-glow)",
                      padding: "0.15rem 0.5rem",
                      borderRadius: "4px"
                    }}>
                      Step {step.number}
                    </span>
                  )}
                  <span style={{
                    fontSize: "0.75rem",
                    color: "var(--muted)"
                  }}>
                    {step.time}
                  </span>
                </div>
                <h2 style={{
                  fontSize: "1.4rem",
                  fontWeight: 800,
                  color: "#fff",
                  lineHeight: 1.2,
                  marginBottom: "0.25rem"
                }}>
                  {step.title}
                </h2>
                <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
                  {step.subtitle}
                </p>
              </div>
            </div>

            {/* Step content */}
            <div style={{ paddingLeft: "4rem" }}>
              <StepContent sections={step.content} />
            </div>

            {/* Divider (not after last) */}
            {idx < steps.length - 1 && (
              <div style={{
                height: "1px",
                background: "linear-gradient(90deg, transparent, var(--border), transparent)",
                marginTop: "3rem"
              }} />
            )}
          </div>
        ))}

        {/* Footer CTA */}
        <div style={{
          marginTop: "4rem",
          background: "linear-gradient(135deg, #14103a, #0e0e1a)",
          border: "1px solid #2a1a5e",
          borderRadius: "16px",
          padding: "2.5rem",
          textAlign: "center"
        }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>🎉</div>
          <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#fff", marginBottom: "0.75rem" }}>
            Your agent is live.
          </h3>
          <p style={{ color: "#8888aa", lineHeight: 1.65, maxWidth: "480px", margin: "0 auto 1.5rem" }}>
            This is just the beginning. Your agent will get smarter the more you use it and
            the more context you give it. Questions? Your Raize The Vibe team is here.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://docs.openclaw.ai"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--accent)",
                color: "#fff",
                padding: "0.65rem 1.5rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 700,
                textDecoration: "none"
              }}
            >
              OpenClaw Docs
            </a>
            <a
              href="https://discord.com/invite/clawd"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--surface)",
                color: "#fff",
                padding: "0.65rem 1.5rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 700,
                textDecoration: "none",
                border: "1px solid var(--border)"
              }}
            >
              Community Discord
            </a>
            <a
              href="https://raiizethevibe.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--surface)",
                color: "var(--accent-light)",
                padding: "0.65rem 1.5rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 700,
                textDecoration: "none",
                border: "1px solid #2a1a5e"
              }}
            >
              Raize The Vibe
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
