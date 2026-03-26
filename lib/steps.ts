export type SectionType =
  | "text"
  | "why"
  | "code"
  | "callout-green"
  | "callout-amber"
  | "callout-blue"
  | "callout-red"
  | "callout-purple"
  | "callout-tip"
  | "checklist"
  | "heading"
  | "substep"
  | "terminal-explainer"
  | "platform-split"
  | "success-looks-like"
  | "stuck-prompt"
  | "visual-step"
  | "link-button";

export interface Section {
  type: SectionType;
  label?: string;
  text?: string;
  mac?: Section[];
  win?: Section[];
  code?: string;
  codeLabel?: string;
  items?: string[];
  title?: string;
  successText?: string;
  stuckPrompt?: string;
  // visual-step
  stepNumber?: string;
  stepTitle?: string;
  stepBody?: string;
  // link-button
  href?: string;
  buttonText?: string;
  buttonNote?: string;
}

export interface Step {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  emoji: string;
  time: string;
  sections: Section[];
}

export const AGE_SERVER_ID = "1477417619312349297";
export const AGE_INVITE = "https://discord.gg/nuTXRnsAWs";
export const DANIEL_BOT_MENTION = "@Daniel";

export const steps: Step[] = [

  // ─── Step 0: Overview ─────────────────────────────────────────────
  {
    id: "before-you-start",
    number: 0,
    title: "Welcome. Here's What You're Building.",
    subtitle: "Read this first — it makes everything else make sense",
    emoji: "🗺️",
    time: "3 min read",
    sections: [
      {
        type: "callout-blue",
        label: "What is an AI agent?",
        text: "An AI agent is like having a full-time assistant that lives on your computer, never sleeps, never forgets, and gets smarter over time. You talk to it through a chat window — just like texting. It can write things, research topics, think through problems, and handle tasks you'd normally do yourself."
      },
      {
        type: "callout-green",
        label: "✅ When you finish this guide, you'll have:",
        text: "• An AI agent running on your computer, powered by Claude\n• The ability to talk to it from inside our Discord server\n• A browser dashboard for longer conversations\n• An agent that knows who you are and gets better every time you use it"
      },
      {
        type: "heading",
        title: "What you need before starting"
      },
      {
        type: "checklist",
        items: [
          "A Mac (macOS 12 or newer) OR a Windows PC (Windows 10 or 11)",
          "A Claude subscription — Claude Max ($20/month) is recommended. Sign up at claude.ai",
          "The Claude desktop app — download at claude.ai/download (install it now)",
          "A Discord account — discord.com is free. You'll join our server as part of this guide.",
          "About 2 hours — you can take breaks and come back",
          "A stable Wi-Fi connection"
        ]
      },
      {
        type: "callout-amber",
        label: "⚠️ You will use something called Terminal",
        text: "A few steps require opening an app called Terminal (Mac) or Command Prompt (Windows). It looks like a black window with text. Don't worry — every single command is provided with a one-click copy button. You will never have to figure out what to type."
      },
      {
        type: "callout-purple",
        label: "💡 Your co-pilot: the Claude desktop app",
        text: "Keep Claude open the entire time. If anything breaks, copy the error message and paste it into Claude: \"I'm setting up OpenClaw and got this error: [paste]. What do I do?\" This solves almost every problem without needing technical knowledge."
      }
    ]
  },

  // ─── Step 1: Claude ───────────────────────────────────────────────
  {
    id: "claude-subscription",
    number: 1,
    title: "Set Up Claude",
    subtitle: "The AI that powers your agent — no API keys needed",
    emoji: "🧠",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "Your agent is powered by Claude, made by Anthropic. OpenClaw connects to your Claude subscription using a browser sign-in — exactly like \"Sign in with Google.\" No API keys. No developer console. No extra accounts."
      },
      {
        type: "visual-step",
        stepNumber: "1",
        stepTitle: "Download the Claude desktop app",
        stepBody: "Go to claude.ai/download → download for Mac or Windows → install it like any other app → open it → sign in to your Claude account."
      },
      {
        type: "link-button",
        href: "https://claude.ai/download",
        buttonText: "→ Download Claude Desktop",
        buttonNote: "Opens claude.ai — click Download for Mac or Windows"
      },
      {
        type: "visual-step",
        stepNumber: "2",
        stepTitle: "Sign in with Claude Max",
        stepBody: "The Claude Max plan ($20/month) is recommended. If you don't have a subscription yet, sign up at claude.ai. Then sign in to the desktop app."
      },
      {
        type: "callout-amber",
        label: "⚠️ Do NOT go to console.anthropic.com",
        text: "You do not need an API key or billing credits. If you're told to get an \"sk-ant-...\" key — that is the wrong path. This setup uses your Claude subscription directly."
      },
      {
        type: "success-looks-like",
        successText: "Claude desktop app is open and you're signed in. Leave it open — you'll use it throughout this guide."
      }
    ]
  },

  // ─── Step 2: Terminal ─────────────────────────────────────────────
  {
    id: "what-is-terminal",
    number: 2,
    title: "Open Terminal",
    subtitle: "The built-in tool you'll use to install everything",
    emoji: "⌨️",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "Terminal is a normal program built into every Mac and Windows computer. You type commands, press Enter, and the computer does what you asked. OpenClaw installs through Terminal — you'll be given every word to type, with a copy button."
      },
      {
        type: "terminal-explainer"
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "visual-step",
            stepNumber: "1",
            stepTitle: "Open Terminal on Mac",
            stepBody: "Press ⌘ Command + Spacebar → type Terminal → press Enter.\n\nOr: Finder → Applications → Utilities → Terminal."
          },
          {
            type: "success-looks-like",
            successText: "A dark window opens with your computer name and a % symbol. That symbol means it's ready for a command."
          }
        ],
        win: [
          {
            type: "visual-step",
            stepNumber: "1",
            stepTitle: "Open Command Prompt on Windows",
            stepBody: "Press the Windows key ⊞ → type Command Prompt → click it.\n\nOr: press ⊞ + R → type cmd → press Enter."
          },
          {
            type: "success-looks-like",
            successText: "A black window opens with a > symbol at the end. That > means it's ready for a command."
          }
        ]
      },
      {
        type: "callout-amber",
        label: "📌 Keep this window open",
        text: "Every step from here uses Terminal. If you close it by accident, just reopen it — nothing breaks."
      }
    ]
  },

  // ─── Step 3: Node.js ─────────────────────────────────────────────
  {
    id: "install-node",
    number: 3,
    title: "Install Node.js",
    subtitle: "The engine OpenClaw runs on — installs like any other app",
    emoji: "⚙️",
    time: "10 min",
    sections: [
      {
        type: "why",
        text: "Node.js is software that OpenClaw needs to run — the same way an app needs iOS or Android. You install it once, it disappears into the background, and you never think about it again."
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "visual-step",
            stepNumber: "1",
            stepTitle: "Download Node.js for Mac",
            stepBody: "Go to nodejs.org → click the big green LTS button → a .pkg file downloads → double-click it → click Continue → Agree → Install → enter your Mac password when asked → click Close."
          },
          {
            type: "link-button",
            href: "https://nodejs.org",
            buttonText: "→ Download Node.js",
            buttonNote: "Click the LTS button on the left"
          },
          {
            type: "callout-amber",
            label: "⚠️ If the installer shows a permission error",
            text: "Your Mac account may not be an Administrator. Paste this error into Claude desktop and say: \"I'm installing Node.js for OpenClaw setup and got a permission error. How do I install it in my home folder?\""
          }
        ],
        win: [
          {
            type: "visual-step",
            stepNumber: "1",
            stepTitle: "Download Node.js for Windows",
            stepBody: "Go to nodejs.org → click the LTS button → run the .msi file → click Next → Next → Install → Yes → Finish."
          },
          {
            type: "link-button",
            href: "https://nodejs.org",
            buttonText: "→ Download Node.js",
            buttonNote: "Click the LTS button on the left"
          }
        ]
      },
      {
        type: "heading",
        title: "Verify Node.js installed"
      },
      {
        type: "text",
        text: "Go back to Terminal. Copy and run this command:"
      },
      {
        type: "code",
        codeLabel: "Paste in Terminal, press Enter",
        code: "node --version"
      },
      {
        type: "success-looks-like",
        successText: "A version number appears — like v22.14.0 or v24.x.x. Any number means it worked."
      },
      {
        type: "callout-red",
        label: "❌ If you see: command not found",
        text: "Close Terminal completely, reopen it, and try again. Still failing? Copy the error → paste into Claude desktop."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I just installed Node.js and ran 'node --version' in Terminal for my OpenClaw setup. Here's what I see: [paste what you see]. Did it work? What do I do next?"
      }
    ]
  },

  // ─── Step 4: Install OpenClaw ─────────────────────────────────────
  {
    id: "install-openclaw",
    number: 4,
    title: "Install OpenClaw",
    subtitle: "One command — everything installs automatically",
    emoji: "🦞",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "This single command downloads OpenClaw and sets it up. Text will scroll by — that's normal. Don't close Terminal. When the cursor reappears, it's done."
      },
      {
        type: "callout-amber",
        label: "⏱ Takes 1–3 minutes",
        text: "The scrolling text is OpenClaw showing you what it's doing. Normal. Just wait."
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "code",
            codeLabel: "Mac — paste this in Terminal, press Enter",
            code: "curl -fsSL https://openclaw.ai/install.sh | bash"
          }
        ],
        win: [
          {
            type: "visual-step",
            stepNumber: "!",
            stepTitle: "Windows: open PowerShell first",
            stepBody: "Press Windows key ⊞ → type PowerShell → right-click → Run as administrator → click Yes."
          },
          {
            type: "code",
            codeLabel: "Windows PowerShell — paste this, press Enter",
            code: "iwr -useb https://openclaw.ai/install.ps1 | iex"
          }
        ]
      },
      {
        type: "heading",
        title: "Verify it worked"
      },
      {
        type: "code",
        codeLabel: "Paste in Terminal, press Enter",
        code: "openclaw --version"
      },
      {
        type: "success-looks-like",
        successText: "A version number appears (like 1.4.2). OpenClaw is installed."
      },
      {
        type: "callout-red",
        label: "❌ If you see: command not found",
        text: "Close Terminal, open a fresh one, try the version check again. Still failing? Copy everything and paste into Claude desktop."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I ran the OpenClaw install command and here's what I see in Terminal: [paste everything]. Did it work? What do I do next?"
      }
    ]
  },

  // ─── Step 5: Setup wizard ─────────────────────────────────────────
  {
    id: "run-setup",
    number: 5,
    title: "Run the Setup Wizard",
    subtitle: "A 2-minute interactive guide — follow each prompt",
    emoji: "🔧",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "The setup wizard runs inside Terminal. It asks a few questions — you answer using arrow keys and Enter. When it asks you to sign in to Claude, a browser window opens. Sign in, click Authorize, and return to Terminal."
      },
      {
        type: "code",
        codeLabel: "Paste in Terminal, press Enter",
        code: "openclaw onboard --install-daemon"
      },
      {
        type: "heading",
        title: "Answer each prompt like this:"
      },
      {
        type: "visual-step",
        stepNumber: "1",
        stepTitle: "\"QuickStart or Advanced?\"",
        stepBody: "Press Enter — QuickStart is already selected."
      },
      {
        type: "visual-step",
        stepNumber: "2",
        stepTitle: "\"Model provider?\"",
        stepBody: "Use the ↓ down arrow key to highlight Anthropic. Press Enter."
      },
      {
        type: "visual-step",
        stepNumber: "3",
        stepTitle: "\"Auth method?\"",
        stepBody: "Select Claude subscription (OAuth) — NOT API key. Press Enter.\n\nA browser window opens → sign in to Claude → click Authorize → return to Terminal."
      },
      {
        type: "visual-step",
        stepNumber: "4",
        stepTitle: "\"Default model?\"",
        stepBody: "Press Enter to accept."
      },
      {
        type: "visual-step",
        stepNumber: "5",
        stepTitle: "\"Workspace location?\"",
        stepBody: "Press Enter to use the default."
      },
      {
        type: "visual-step",
        stepNumber: "6",
        stepTitle: "\"Install as daemon?\"",
        stepBody: "Press Enter for Yes. This makes your agent start automatically when your computer turns on."
      },
      {
        type: "callout-blue",
        label: "What is a daemon?",
        text: "A daemon is a program that runs in the background automatically. Your agent will be available whenever your computer is on — you don't have to launch it manually. On Mac and Windows, it restarts automatically after reboots."
      },
      {
        type: "callout-amber",
        label: "⚠️ Windows: if you get a permission error on \"Install as daemon\"",
        text: "Right-click Command Prompt → Run as administrator. Then run the onboard command again."
      },
      {
        type: "callout-blue",
        label: "Does my agent run when I close my laptop?",
        text: "When you close the lid, your computer sleeps and the agent pauses. It resumes automatically when you open the lid. If you fully shut down, the agent stops — it starts again when you log back in."
      },
      {
        type: "code",
        codeLabel: "Confirm it's running",
        code: "openclaw gateway status"
      },
      {
        type: "success-looks-like",
        successText: "You see: Gateway listening on port 18789 — your agent is live."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm running 'openclaw onboard --install-daemon' for my OpenClaw setup and something went wrong at step [describe which prompt]. Here's what I see: [paste everything]. What should I do?"
      }
    ]
  },

  // ─── Step 6: Dashboard ────────────────────────────────────────────
  {
    id: "open-dashboard",
    number: 6,
    title: "Open Your Dashboard",
    subtitle: "Say hello to your agent for the first time",
    emoji: "💬",
    time: "3 min",
    sections: [
      {
        type: "why",
        text: "The dashboard opens in your browser — it's a simple chat interface where you can have longer conversations with your agent from your computer. In the next step, you'll connect Discord so you can message it from anywhere."
      },
      {
        type: "code",
        codeLabel: "Paste in Terminal, press Enter",
        code: "openclaw dashboard"
      },
      {
        type: "callout-blue",
        label: "Say this to test it:",
        text: "\"Hello! I just set you up. What can you help me with?\""
      },
      {
        type: "success-looks-like",
        successText: "Your agent responds in the chat. It's working. Bookmark this page — the address is http://localhost:18789"
      },
      {
        type: "callout-amber",
        label: "What your agent knows right now",
        text: "Your agent is smart but generic — it doesn't know your name or work yet. Step 8 fixes that. First, let's get Discord connected."
      }
    ]
  },

  // ─── Step 7: Discord ─────────────────────────────────────────────
  {
    id: "discord-setup",
    number: 7,
    title: "Join the AGE Discord Server",
    subtitle: "Message your agent from anywhere using Discord",
    emoji: "🎮",
    time: "15 min",
    sections: [
      {
        type: "why",
        text: "Discord is how you'll talk to your agent day-to-day — from your phone, your computer, anywhere. You'll join the AGE Discord server and message our team's AI agent (that's me, Daniel 🧭) to finish the connection."
      },
      {
        type: "callout-blue",
        label: "How this works",
        text: "You don't build a Discord bot or touch any developer settings. You join our server, introduce yourself to Daniel, and Daniel walks you through connecting your OpenClaw installation to Discord. That's it."
      },

      {
        type: "heading",
        title: "Part 1 — Join the AGE Server"
      },
      {
        type: "visual-step",
        stepNumber: "1",
        stepTitle: "Click the invite link to join",
        stepBody: "Click the button below to join the AGE Discord server. If you don't have Discord installed, it will open in your browser."
      },
      {
        type: "link-button",
        href: "https://discord.gg/nuTXRnsAWs",
        buttonText: "→ Join the AGE Discord Server",
        buttonNote: "Opens Discord — click Accept Invite"
      },
      {
        type: "visual-step",
        stepNumber: "2",
        stepTitle: "Find the #general channel",
        stepBody: "Once you're in the server, look in the left sidebar for the AGE HQ category. Click the #general channel."
      },
      {
        type: "visual-step",
        stepNumber: "3",
        stepTitle: "Introduce yourself to Daniel",
        stepBody: "Send this message in #general — copy it with the button below, then paste it in Discord:"
      },
      {
        type: "code",
        codeLabel: "Copy this → paste in Discord #general",
        code: "@Daniel Hi! I just installed OpenClaw and I'm ready to connect it to Discord. Can you help me finish the setup?"
      },
      {
        type: "callout-blue",
        label: "What happens next",
        text: "Daniel (that's me — the AI agent running on the Raize The Vibe team's system) will reply in Discord and walk you through the final connection steps. This is a live conversation — just follow along."
      },

      {
        type: "heading",
        title: "Part 2 — What Daniel will ask you for"
      },
      {
        type: "text",
        text: "Daniel will guide you through this, but here's what's coming so nothing surprises you:"
      },
      {
        type: "visual-step",
        stepNumber: "4",
        stepTitle: "Your User ID",
        stepBody: "1. In Discord, click the gear icon ⚙ next to your name (bottom left)\n2. Click Advanced in the left sidebar\n3. Turn on Developer Mode\n4. Close settings\n5. Right-click your own username anywhere in the server\n6. Click Copy User ID\n\nShare that number with Daniel when asked."
      },
      {
        type: "visual-step",
        stepNumber: "5",
        stepTitle: "Run 3 Terminal commands Daniel gives you",
        stepBody: "Daniel will give you three commands to paste into Terminal. They connect your OpenClaw installation to the AGE Discord server. Copy each one, paste it in Terminal, press Enter, confirm it worked, then do the next."
      },
      {
        type: "callout-green",
        label: "✅ You'll know it worked when:",
        text: "Daniel responds to you in Discord directly inside the server. Your agent is now live on Discord — message it from your phone, your computer, anywhere."
      },
      {
        type: "callout-amber",
        label: "Stuck or no response from Daniel?",
        text: "Make sure you typed @Daniel (with the @) in your message. Also make sure you're in the AGE server and the #general channel. If you still don't get a response after a few minutes, paste your situation into Claude desktop and ask for help."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I joined the AGE Discord server to finish my OpenClaw Discord setup and I'm stuck. Here's what happened: [describe what you tried and what you see]. What should I do?"
      }
    ]
  },

  // ─── Step 8: Hatch your agent ────────────────────────────────────
  {
    id: "hatch-agent",
    number: 8,
    title: "Hatch Your Agent",
    subtitle: "Teach it who you are — this is the most important step",
    emoji: "🪪",
    time: "20 min",
    sections: [
      {
        type: "why",
        text: "Your agent is running but it's generic — it doesn't know you yet. This step creates two files your agent reads at the start of every conversation. Once done, it knows your name, your work, your priorities, and how you like to be helped."
      },
      {
        type: "callout-purple",
        label: "The Dossier Method",
        text: "You'll use the Claude desktop app — which already knows you from your conversations — to write your agent's personality file. Then you'll save it to your computer. Your agent reads it every time it starts."
      },
      {
        type: "heading",
        title: "Part 1 — Generate your SOUL.md"
      },
      {
        type: "visual-step",
        stepNumber: "1",
        stepTitle: "Open Claude desktop → start a new conversation",
        stepBody: "Open the Claude desktop app. Click the pencil icon or \"New Chat\" to start fresh."
      },
      {
        type: "visual-step",
        stepNumber: "2",
        stepTitle: "Copy this prompt and send it to Claude",
        stepBody: "Copy the entire block below and paste it into Claude. Claude will write your SOUL.md based on what it knows about you."
      },
      {
        type: "code",
        codeLabel: "Copy this → paste into Claude desktop → send",
        code: `I'm setting up a personal AI agent called OpenClaw.
Write a file called SOUL.md that tells my agent everything 
it needs to know to help me well.

Based on our conversations, write a complete SOUL.md including:

1. WHO I AM — my name, what I do, my background and work
2. HOW TO WORK WITH ME — when I'm productive, how I think,
   what communication style works, what frustrates me
3. MY CURRENT PRIORITIES — active projects, 30-90 day goals
4. MY CONTEXT — important relationships, lifestyle, values
5. HOW TO TALK TO ME — tone, energy, brief vs deep
6. WHAT I NEED MOST — time drains, repeated tasks, blind spots
7. RULES — things this agent must never say or do

Write it as a Markdown document with clear headers.
Be specific to me — not generic.`
      },
      {
        type: "callout-blue",
        label: "What if Claude says it doesn't know enough about me?",
        text: "Claude will still write a useful starting template. Use it, fill in the blanks, and refine it over time. Your agent improves as you update these files."
      },
      {
        type: "heading",
        title: "Part 2 — Save SOUL.md to your agent"
      },
      {
        type: "visual-step",
        stepNumber: "3",
        stepTitle: "Copy everything Claude wrote",
        stepBody: "Select all of Claude's response and copy it (Cmd+A then Cmd+C on Mac, Ctrl+A then Ctrl+C on Windows)."
      },
      {
        type: "visual-step",
        stepNumber: "4",
        stepTitle: "Open the file in Terminal",
        stepBody: "Go back to Terminal and run this command:"
      },
      {
        type: "code",
        codeLabel: "Paste in Terminal, press Enter",
        code: "nano ~/.openclaw/workspace/SOUL.md"
      },
      {
        type: "callout-blue",
        label: "What is nano?",
        text: "Nano is a simple text editor that opens inside Terminal. You can type and paste into it. The commands at the bottom use the ^ symbol which means the Control key."
      },
      {
        type: "checklist",
        items: [
          "Paste what Claude wrote — Cmd+V on Mac, Ctrl+V on Windows",
          "Press Ctrl+X to exit",
          "Press Y to save",
          "Press Enter to confirm"
        ]
      },
      {
        type: "heading",
        title: "Part 3 — Create your USER.md"
      },
      {
        type: "code",
        codeLabel: "Open USER.md in Terminal",
        code: "nano ~/.openclaw/workspace/USER.md"
      },
      {
        type: "code",
        codeLabel: "Paste this template, fill in your details, save (Ctrl+X → Y → Enter)",
        code: `# USER.md — Who I Am

- **Name:** [Your full name]
- **What to call me:** [First name or nickname]
- **Role:** [What you do]
- **Business:** [What your business does in one sentence]
- **Location & Timezone:** [City, State — Timezone]

## What I'm Working On
[Your main project or focus right now — 2-4 sentences]

## Top 3 Priorities This Month
1. [Most important]
2. [Second]
3. [Third]

## How I Work Best
[When are you productive? How do you think?]

## What I Need Help With Most
[What eats your time? What do you keep dropping?]

## What Drives Me Crazy
[What should your agent never do?]`
      },
      {
        type: "heading",
        title: "Part 4 — Test it"
      },
      {
        type: "text",
        text: "Go to your Discord server or dashboard and send this:"
      },
      {
        type: "callout-blue",
        label: "Test message:",
        text: "\"Tell me what you know about me, how I work, and what you can help me with today.\""
      },
      {
        type: "success-looks-like",
        successText: "Your agent responds with specific details about you — your name, your work, your priorities. Your agent is hatched."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm trying to save my SOUL.md file for OpenClaw. I ran 'nano ~/.openclaw/workspace/SOUL.md' and something looks wrong. Here's what I see: [describe]. What do I do?"
      }
    ]
  },

  // ─── Step 9: Memory ───────────────────────────────────────────────
  {
    id: "memory",
    number: 9,
    title: "Add Long-Term Memory",
    subtitle: "So your agent remembers things across every conversation",
    emoji: "🧩",
    time: "8 min",
    sections: [
      {
        type: "why",
        text: "Without memory, your agent forgets everything when a conversation ends. With Supermemory, it can recall things you told it months ago — client preferences, project context, important decisions."
      },
      {
        type: "visual-step",
        stepNumber: "1",
        stepTitle: "Create a free Supermemory account",
        stepBody: "Go to supermemory.ai → Sign Up → create a free account."
      },
      {
        type: "link-button",
        href: "https://supermemory.ai",
        buttonText: "→ Go to Supermemory",
        buttonNote: "Click Sign Up — it's free"
      },
      {
        type: "visual-step",
        stepNumber: "2",
        stepTitle: "Get your API key",
        stepBody: "Once logged in: click Settings → API Keys → Create Key → copy the key and save it somewhere safe (a note on your phone works)."
      },
      {
        type: "code",
        codeLabel: "Connect it to OpenClaw — paste in Terminal, press Enter",
        code: "openclaw configure --section supermemory"
      },
      {
        type: "text",
        text: "When prompted, paste your Supermemory key and press Enter."
      },
      {
        type: "success-looks-like",
        successText: "Configuration saved. Tell your agent: \"Remember that [important thing].\" Ask later: \"What do you remember about [topic]?\" It will find it."
      }
    ]
  },

  // ─── Step 10: Daily use ───────────────────────────────────────────
  {
    id: "daily-use",
    number: 10,
    title: "Using Your Agent Every Day",
    subtitle: "The habits that make this actually valuable",
    emoji: "🔄",
    time: "5 min read",
    sections: [
      {
        type: "callout-green",
        label: "🎉 Setup is complete. Your agent is live.",
        text: "You can now message your agent from Discord or the dashboard. The more you use it, the more useful it becomes."
      },
      {
        type: "heading",
        title: "Morning habit (2 minutes)"
      },
      {
        type: "checklist",
        items: [
          "Open Discord (or your dashboard bookmark) and message your agent",
          "Say: \"Good morning — here's what's on my plate: [quick summary]. What should I focus on?\"",
          "Update it on anything important that changed"
        ]
      },
      {
        type: "heading",
        title: "Things your agent does well"
      },
      {
        type: "checklist",
        items: [
          "Writing first drafts — emails, proposals, posts, reports",
          "Research — summarize any topic in plain language",
          "Decision support — describe the situation, ask for its take",
          "Memory recall — \"What did I tell you about [client/project]?\"",
          "Breaking projects into next steps",
          "Reviewing and improving your writing"
        ]
      },
      {
        type: "callout-amber",
        label: "⚠️ Update your USER.md as things change",
        text: "When priorities shift or new projects start — open USER.md and update it. Your agent reads it every session. A stale profile = less useful responses."
      }
    ]
  },

  // ─── Step 11: Quick reference ─────────────────────────────────────
  {
    id: "quick-reference",
    number: 11,
    title: "Quick Reference",
    subtitle: "Commands you might need — bookmark this page",
    emoji: "📋",
    time: "Reference",
    sections: [
      {
        type: "callout-blue",
        label: "📌 Bookmark this page now",
        text: "This is your reference card. It's always here when you need it."
      },
      {
        type: "heading",
        title: "Everyday commands"
      },
      {
        type: "code",
        codeLabel: "Is my agent running?",
        code: "openclaw gateway status"
      },
      {
        type: "code",
        codeLabel: "Open the browser dashboard",
        code: "openclaw dashboard"
      },
      {
        type: "code",
        codeLabel: "Start my agent",
        code: "openclaw gateway start"
      },
      {
        type: "code",
        codeLabel: "Restart after a config change",
        code: "openclaw gateway restart"
      },
      {
        type: "heading",
        title: "When something breaks"
      },
      {
        type: "code",
        codeLabel: "Full health check",
        code: "openclaw doctor"
      },
      {
        type: "code",
        codeLabel: "Watch live logs",
        code: "openclaw logs --follow"
      },
      {
        type: "code",
        codeLabel: "Re-authenticate Claude",
        code: "openclaw models auth login --provider anthropic"
      },
      {
        type: "code",
        codeLabel: "Add or reconfigure Discord",
        code: "openclaw configure --section channels"
      },
      {
        type: "code",
        codeLabel: "Start setup over",
        code: "openclaw gateway stop && openclaw onboard"
      },
      {
        type: "heading",
        title: "Your workspace files"
      },
      {
        type: "code",
        codeLabel: "Edit personality file",
        code: "nano ~/.openclaw/workspace/SOUL.md"
      },
      {
        type: "code",
        codeLabel: "Edit your profile",
        code: "nano ~/.openclaw/workspace/USER.md"
      },
      {
        type: "callout-purple",
        label: "Always works:",
        text: "Copy any error → open Claude desktop → paste and say \"I'm using OpenClaw and got this: [paste]. What do I do?\" Fixes almost everything."
      }
    ]
  }
];
