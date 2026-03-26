import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Get Started with Your AI Agent | AGE by Raize The Vibe",
  description:
    "Your step-by-step guide to setting up OpenClaw and Claude — your personal AI agent that works 24/7. Built for you by Raize The Vibe.",
  openGraph: {
    title: "Get Started with Your AI Agent | AGE",
    description: "Step-by-step setup guide for your personal AI agent. No coding experience required.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
