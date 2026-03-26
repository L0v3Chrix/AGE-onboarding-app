export interface Step {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  emoji: string;
  time: string;
  content: StepSection[];
}

export interface StepSection {
  type: "text" | "code" | "callout-tip" | "callout-warn" | "callout-info" | "checklist" | "heading" | "substep";
  label?: string;
  text?: string;
  code?: string;
  items?: string[];
  title?: string;
}

export const steps: Step[] = [
  {
    id: "before-you-start",
    number: 0,
    title: "Before You Start",
    subtitle: "What you're building and what you need",
    emoji: "🗺️",
    time: "2 min read",
    content: [
      {
        type: "text",
        text: "You're about to set up OpenClaw — a personal AI agent that lives on your computer, knows who you are, remembers what matters, and works for you around the clock. Once it's running, you talk to it through a simple chat interface, just like texting."
      },
      {
        type: "callout-info",
        label: "What you're building",
        text: "An AI agent powered by Claude (Anthropic's AI) that: runs in the background on your Mac or PC, knows your name, your work, and your preferences, remembers things across conversations, and can be messaged from anywhere."
      },
      {
        type: "heading",
        title: "What you need before starting"
      },
      {
        type: "checklist",
        items: [
          "A Mac (macOS 12 or newer) or a Windows PC — either works",
          "An Anthropic Claude subscription ($20/mo Max plan recommended — more on this in Step 2)",
          "About 90 minutes of uninterrupted time",
          "Wi-Fi connection",
          "The Claude desktop app open on your computer (download it at claude.ai/download)"
        ]
      },
      {
        type: "callout-tip",
        label: "💡 The Claude Co-Pilot Method",
        text: "Keep the Claude desktop app open the entire time. Any time something doesn't work, copy the error message and paste it into Claude: \"I'm setting up OpenClaw and got this error: [paste]. What do I do?\" Claude will walk you through the fix. This resolves 95% of issues without needing any technical knowledge."
      }
    ]
  },
  {
    id: "claude-subscription",
    number: 1,
    title: "Set Up Your Claude Subscription",
    subtitle: "The AI brain that powers your agent",
    emoji: "🧠",
    time: "5 min",
    content: [
      {
        type: "text",
        text: "Your agent runs on Claude — Anthropic's AI. You'll need an API key, which is different from your regular Claude subscription. Think of it like a separate \"developer access\" token that lets OpenClaw connect to Claude on your behalf."
      },
      {
        type: "callout-warn",
        label: "⚠️ Important: Two different things",
        text: "Claude.ai (the website and desktop app) is separate from the Claude API. You need BOTH: the Claude desktop app for your co-pilot, and an API key for OpenClaw to use Claude. We'll set up the API key now."
      },
      {
        type: "substep",
        title: "Get your Claude API key",
        text: "1. Go to console.anthropic.com and sign up (or sign in)\n2. Click \"API Keys\" in the left menu\n3. Click \"Create Key\" — name it \"OpenClaw\"\n4. Copy the key that starts with sk-ant-... and save it somewhere safe (like a note on your phone)\n5. You'll need it in Step 4"
      },
      {
        type: "substep",
        title: "Add credits to your API account",
        text: "API usage is separate from your Claude.ai subscription. Go to console.anthropic.com → Billing → Add $20 to start. This covers months of normal agent usage. You'll get usage alerts so you never get surprised."
      },
      {
        type: "callout-tip",
        label: "💡 Recommended setup",
        text: "Claude Max ($20/mo on claude.ai) + $20 API credits = ~$40/mo total. The Max subscription is for your Claude desktop app co-pilot. The API credits are what your agent consumes. Most people spend less than $5/mo in API credits once set up."
      }
    ]
  },
  {
    id: "install-node",
    number: 2,
    title: "Install Node.js",
    subtitle: "The engine that runs OpenClaw",
    emoji: "⚙️",
    time: "10 min",
    content: [
      {
        type: "text",
        text: "Node.js is a piece of software that OpenClaw needs to run. You don't need to know what it does — just install it. It takes about 5 minutes."
      },
      {
        type: "callout-info",
        label: "What is Node.js?",
        text: "Think of it like installing a game engine before you can run a game. Node.js is the runtime that OpenClaw is built on. Once installed, you never have to think about it again."
      },
      {
        type: "substep",
        title: "Mac — Install Node.js",
        text: "1. Go to nodejs.org\n2. Click the big green button that says \"LTS\" (Long Term Support)\n3. Download the .pkg file and double-click it\n4. Click through the installer (all defaults are fine)\n5. When it finishes, open Terminal (press Cmd+Space, type \"Terminal\", press Enter)"
      },
      {
        type: "substep",
        title: "Verify Node.js installed correctly",
        text: "In Terminal, type exactly this and press Enter:"
      },
      {
        type: "code",
        code: "node --version"
      },
      {
        type: "text",
        text: "You should see something like v22.x.x or v24.x.x. If you do — ✅ you're good. If you see \"command not found\" — copy that error and paste it into Claude desktop."
      },
      {
        type: "substep",
        title: "Windows — Install Node.js",
        text: "1. Go to nodejs.org\n2. Download the Windows installer (.msi file)\n3. Run it and click through (all defaults are fine)\n4. After installing, search for \"Command Prompt\" in the Start menu and open it\n5. Type node --version and press Enter — you should see a version number"
      }
    ]
  },
  {
    id: "install-openclaw",
    number: 3,
    title: "Install OpenClaw",
    subtitle: "Your agent's home base",
    emoji: "🦞",
    time: "5 min",
    content: [
      {
        type: "text",
        text: "Now you'll install OpenClaw itself. This is a one-line command that downloads and sets everything up automatically."
      },
      {
        type: "substep",
        title: "Mac / Linux — paste this into Terminal"
      },
      {
        type: "code",
        code: "curl -fsSL https://openclaw.ai/install.sh | bash"
      },
      {
        type: "substep",
        title: "Windows — paste this into PowerShell (search \"PowerShell\" in Start menu)"
      },
      {
        type: "code",
        code: "iwr -useb https://openclaw.ai/install.ps1 | iex"
      },
      {
        type: "text",
        text: "Wait for it to finish. You'll see text scrolling — that's normal. When it stops, type this to confirm it worked:"
      },
      {
        type: "code",
        code: "openclaw --version"
      },
      {
        type: "callout-tip",
        label: "✅ Success looks like",
        text: "A version number like 1.x.x appears. Anything else — copy the output and paste it into Claude desktop: \"I'm installing OpenClaw and this happened: [paste]. What do I do?\""
      }
    ]
  },
  {
    id: "connect-claude",
    number: 4,
    title: "Connect Claude to OpenClaw",
    subtitle: "Link your API key and run setup",
    emoji: "🔗",
    time: "5 min",
    content: [
      {
        type: "text",
        text: "Now you'll connect your Claude API key to OpenClaw and run the guided setup wizard. This takes about 2-3 minutes and walks you through everything."
      },
      {
        type: "substep",
        title: "Run the setup wizard"
      },
      {
        type: "code",
        code: "openclaw onboard --install-daemon"
      },
      {
        type: "text",
        text: "A text menu will appear in your terminal. Here's how to answer each prompt:"
      },
      {
        type: "checklist",
        items: [
          "QuickStart or Advanced? → Press Enter to choose QuickStart",
          "Model provider? → Use arrow keys to select Anthropic, press Enter",
          "API Key? → Paste the sk-ant-... key you saved in Step 1, press Enter",
          "Default model? → Press Enter to accept the default (claude-sonnet-4-6 or similar)",
          "Workspace location? → Press Enter to use the default",
          "Install as daemon? → Press Enter for Yes"
        ]
      },
      {
        type: "substep",
        title: "Confirm it's running"
      },
      {
        type: "code",
        code: "openclaw gateway status"
      },
      {
        type: "callout-tip",
        label: "✅ Success looks like",
        text: "Gateway listening on port 18789 — your agent is now running in the background."
      }
    ]
  },
  {
    id: "open-dashboard",
    number: 5,
    title: "Open the Dashboard & Say Hello",
    subtitle: "Your first conversation with your agent",
    emoji: "💬",
    time: "3 min",
    content: [
      {
        type: "text",
        text: "Your agent is running. Now open the web dashboard — this is where you'll chat with it from your computer."
      },
      {
        type: "code",
        code: "openclaw dashboard"
      },
      {
        type: "text",
        text: "A browser window opens with a chat interface. Type this and press Enter:"
      },
      {
        type: "callout-info",
        label: "Try saying:",
        text: "\"Hello! What can you help me with?\""
      },
      {
        type: "text",
        text: "Your agent will respond. It's live. 🎉 Right now it's a smart assistant but it doesn't know anything about you yet. The next steps fix that."
      },
      {
        type: "callout-tip",
        label: "💡 Keep the dashboard tab open",
        text: "Bookmark this tab. This is where you'll talk to your agent from your computer. In a later step, you can also set it up to respond to you on WhatsApp or iMessage."
      }
    ]
  },
  {
    id: "teach-your-agent",
    number: 6,
    title: "Teach Your Agent Who You Are",
    subtitle: "The dossier method — your agent's memory files",
    emoji: "🪪",
    time: "15 min",
    content: [
      {
        type: "text",
        text: "Right now your agent is smart but knows nothing about you. These next steps are the most important — they turn a generic AI into YOUR agent. This is called hatching."
      },
      {
        type: "callout-info",
        label: "How it works",
        text: "Your agent reads a set of files every time a conversation starts. These files contain who you are, how you work, what you're building, and how you want to be helped. The more specific they are, the more useful your agent becomes."
      },
      {
        type: "substep",
        title: "Step 1 — Generate your SOUL.md using Claude desktop",
        text: "Open Claude desktop (the app on your computer — not the browser). Start a new conversation and paste this entire prompt:"
      },
      {
        type: "code",
        code: `I'm setting up a local AI agent called OpenClaw on my computer.
I want to create a SOUL.md file that defines my agent's personality and operating instructions.

Based on everything you know about me from our conversations together, 
write a complete SOUL.md file for my personal AI assistant. Include:

1. WHO I AM — my name, what I do, my background, my business
2. MY WORKING STYLE — when I'm productive, how I think, what frustrates me, 
   how I prefer information delivered
3. MY CURRENT PRIORITIES — what I'm actively working on right now
4. MY PERSONAL CONTEXT — family, lifestyle, values (only what's relevant 
   to being a better assistant)
5. HOW TO TALK TO ME — tone, energy level, directness, formality
6. WHAT I NEED MOST — my biggest bottlenecks and where I need help
7. RULES — things this agent should NEVER do or say

Format the entire thing as a Markdown file with clear headers.
Make it specific, not generic. Use what you actually know about me.`
      },
      {
        type: "text",
        text: "Claude will generate a personalized dossier based on your chat history together. Copy everything it writes."
      },
      {
        type: "substep",
        title: "Step 2 — Save it as SOUL.md",
        text: "In your terminal, type this exactly:"
      },
      {
        type: "code",
        code: "nano ~/.openclaw/workspace/SOUL.md"
      },
      {
        type: "text",
        text: "A text editor opens in the terminal. Paste what Claude wrote. To save: press Ctrl+X, then Y, then Enter."
      },
      {
        type: "substep",
        title: "Step 3 — Create your USER.md",
        text: "This is the factual reference file. Open it with:"
      },
      {
        type: "code",
        code: "nano ~/.openclaw/workspace/USER.md"
      },
      {
        type: "text",
        text: "Paste and fill in this template:"
      },
      {
        type: "code",
        code: `# USER.md — About Me

- **Name:** [Your full name]
- **What to call me:** [Nickname or first name]
- **What I do:** [Your role / business in 1-2 sentences]
- **Location / Timezone:** [City, State, Timezone]

## My Business
[Describe what you're building or working on]

## Current Top Priorities
1. [Most important thing right now]
2. [Second priority]
3. [Third priority]

## My Working Style
[When do you work best? How do you process information?
What communication style works for you?]

## What I Need Help With Most
[What are your biggest time drains or bottlenecks?]

## What NOT To Do
[What frustrates you? What should this agent avoid?]`
      },
      {
        type: "text",
        text: "Save with Ctrl+X → Y → Enter."
      },
      {
        type: "substep",
        title: "Step 4 — Verify your agent knows you",
        text: "Go back to the OpenClaw dashboard tab and type:"
      },
      {
        type: "callout-info",
        label: "Test message:",
        text: "\"Tell me what you know about me and how you can help.\""
      },
      {
        type: "text",
        text: "Your agent should respond with personalized details. If it does — your agent is hatched. ✅"
      }
    ]
  },
  {
    id: "memory",
    number: 7,
    title: "Set Up Memory",
    subtitle: "So your agent remembers across conversations",
    emoji: "🧩",
    time: "5 min",
    content: [
      {
        type: "text",
        text: "By default, your agent writes daily notes in your workspace. But you can also install Supermemory — a searchable, long-term memory system. Think of it like a smart notebook your agent can search instantly."
      },
      {
        type: "substep",
        title: "Get a Supermemory API key (free)",
        text: "1. Go to supermemory.ai\n2. Click Sign Up → create an account\n3. Go to Settings → API Keys → Create Key\n4. Copy the key"
      },
      {
        type: "substep",
        title: "Connect it to OpenClaw"
      },
      {
        type: "code",
        code: "openclaw configure --section supermemory"
      },
      {
        type: "text",
        text: "Paste your key when prompted. Now when you tell your agent to remember something, it stores it in a searchable format."
      },
      {
        type: "callout-tip",
        label: "How to use it:",
        text: "Say \"Remember that [important thing].\" Your agent will store it. Next session, it can search for it. You can also say \"What do you remember about [topic]?\" and it will pull up relevant memories."
      }
    ]
  },
  {
    id: "daily-use",
    number: 8,
    title: "How to Use Your Agent Daily",
    subtitle: "Building the habit and getting real value",
    emoji: "🔄",
    time: "5 min read",
    content: [
      {
        type: "text",
        text: "Your agent is set up. Now the question is how to make it genuinely useful every day. The key is treating it like a real assistant, not a search engine."
      },
      {
        type: "heading",
        title: "Things to do every morning"
      },
      {
        type: "checklist",
        items: [
          "Open the dashboard and say \"Good morning — what should I focus on today?\"",
          "Tell it anything important that happened or changed",
          "Ask it to remind you of anything you logged yesterday"
        ]
      },
      {
        type: "heading",
        title: "Things to do throughout the day"
      },
      {
        type: "checklist",
        items: [
          "\"Draft a reply to this email: [paste email]\"",
          "\"Research [topic] and summarize what I need to know\"",
          "\"Remember that [important thing] — I'll need this later\"",
          "\"Write a first draft of [document/email/post]\"",
          "\"What's the best way to handle [situation]?\""
        ]
      },
      {
        type: "callout-tip",
        label: "💡 The more context you give, the better",
        text: "Your agent already knows who you are from your SOUL.md and USER.md. But every time you add context in conversation — \"I'm trying to close a deal with a client who is hesitant about price\" — it uses that to give you sharper answers."
      },
      {
        type: "callout-warn",
        label: "🔁 Update your files as your life changes",
        text: "When your priorities shift, your projects change, or something important happens — update your USER.md. A stale profile means a less useful agent. Take 5 minutes every few weeks to review and update it."
      }
    ]
  },
  {
    id: "quick-reference",
    number: 9,
    title: "Quick Reference",
    subtitle: "Commands you'll actually use",
    emoji: "📋",
    time: "Reference",
    content: [
      {
        type: "heading",
        title: "Essential commands"
      },
      {
        type: "code",
        code: `# Check if your agent is running
openclaw gateway status

# Start it (if it stopped)
openclaw gateway start

# Open the dashboard
openclaw dashboard

# Restart after a config change
openclaw gateway restart`
      },
      {
        type: "heading",
        title: "If something breaks"
      },
      {
        type: "code",
        code: `# Full health check
openclaw doctor

# View logs
openclaw logs --follow

# Re-run authentication
openclaw models auth login --provider anthropic

# Nuclear option — start setup over
openclaw gateway stop && openclaw onboard`
      },
      {
        type: "heading",
        title: "Your workspace files"
      },
      {
        type: "code",
        code: `~/.openclaw/workspace/
├── SOUL.md        ← Your agent's personality (edit this)
├── USER.md        ← Who you are (keep this updated)
├── MEMORY.md      ← Long-term curated memories
├── learnings.md   ← Lessons your agent has learned
└── memory/        ← Daily session logs (auto-created)`
      },
      {
        type: "callout-tip",
        label: "Always available:",
        text: "Paste any error into Claude desktop and say \"I'm setting up OpenClaw and got this: [error]. What do I do?\" — Claude knows this setup flow and will walk you through any fix."
      }
    ]
  },
  {
    id: "next-steps",
    number: 10,
    title: "What's Next",
    subtitle: "Where to go from here",
    emoji: "🚀",
    time: "Reference",
    content: [
      {
        type: "text",
        text: "You've hatched your agent. Here's how to keep leveling it up:"
      },
      {
        type: "heading",
        title: "This week"
      },
      {
        type: "checklist",
        items: [
          "Use your agent every day for at least one real task",
          "Refine your SOUL.md — add anything that felt off",
          "Tell it to \"remember\" 3-5 important things from your life or work",
          "Try asking it to write something: a draft, a summary, a plan"
        ]
      },
      {
        type: "heading",
        title: "Next level — connect more channels"
      },
      {
        type: "checklist",
        items: [
          "Message your agent on WhatsApp (setup guide: docs.openclaw.ai/channels/whatsapp)",
          "Connect iMessage so it responds in your regular message threads (Mac only)",
          "Install skills for weather, Apple Notes, Apple Reminders, and web search"
        ]
      },
      {
        type: "heading",
        title: "Power user features"
      },
      {
        type: "checklist",
        items: [
          "Build workflows — saved prompts that run complex tasks on command",
          "Set up cron jobs — automated tasks on a schedule",
          "Connect to Supabase for storing structured data your agent can read and write"
        ]
      },
      {
        type: "callout-info",
        label: "Need help?",
        text: "Your setup was provided by Raize The Vibe. For questions, custom agent builds, or to go deeper — reach out to your Raize The Vibe contact or visit raiizethevibe.com"
      }
    ]
  }
];
