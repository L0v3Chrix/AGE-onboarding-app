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
  | "stuck-prompt";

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

export const steps: Step[] = [
  // ─── Step 0: Before you start ───────────────────────────────────
  {
    id: "before-you-start",
    number: 0,
    title: "Before You Start",
    subtitle: "What you're building, why it matters, and what you need",
    emoji: "🗺️",
    time: "3 min read",
    sections: [
      {
        type: "text",
        text: "You're about to set up your very own AI agent. Not an app you log into — an agent that lives on your computer, knows who you are, remembers your conversations, and is ready to help anytime you need it."
      },
      {
        type: "callout-blue",
        label: "What is an AI agent?",
        text: "Think of it like hiring a very capable assistant who never sleeps, never forgets, and learns your preferences over time. You talk to it through a simple chat window — just like texting. It can write things for you, research topics, help you think through problems, and handle tasks you'd normally do yourself."
      },
      {
        type: "callout-green",
        label: "✅ What you'll have when this is done:",
        text: "An AI agent running on your computer, powered by Claude (one of the world's most capable AI systems). It will know your name, your work, your priorities — and will get smarter the more you use it."
      },
      {
        type: "heading",
        title: "What you need before starting"
      },
      {
        type: "checklist",
        items: [
          "A Mac (macOS 12 or newer) OR a Windows PC (Windows 10 or 11)",
          "An Anthropic account — we'll set this up in Step 1 (takes 5 minutes)",
          "The Claude desktop app downloaded on your computer — get it at claude.ai/download",
          "About 90 minutes of uninterrupted time — you can do it in sections",
          "A stable Wi-Fi connection",
          "A place to save a password or \"key\" — like a note in your phone or a sticky note"
        ]
      },
      {
        type: "callout-amber",
        label: "⚠️ Important — read this before continuing",
        text: "This guide will ask you to open an application called \"Terminal\" (on Mac) or \"Command Prompt\" (on Windows). These are normal programs that come with every computer. They look scary but they're just a text-based way to talk to your computer. You'll always be given the exact words to type — you never have to figure anything out yourself. We'll explain Terminal in detail in Step 2."
      },
      {
        type: "callout-purple",
        label: "💡 Your secret weapon: Claude desktop",
        text: "Keep the Claude desktop app open the entire time you follow this guide. If anything goes wrong, copy the error message you see on screen and paste it into Claude: \"I'm setting up OpenClaw and got this error: [paste your error here]. What should I do?\" Claude will walk you through the exact fix. This is how you troubleshoot without needing any technical experience."
      }
    ]
  },

  // ─── Step 1: Claude subscription ────────────────────────────────
  {
    id: "claude-subscription",
    number: 1,
    title: "Set Up Your Claude Account",
    subtitle: "The AI brain that will power your agent",
    emoji: "🧠",
    time: "10 min",
    sections: [
      {
        type: "why",
        text: "Your agent is powered by Claude — one of the most advanced AI systems available, made by a company called Anthropic. You'll need two things: a Claude account (like a regular subscription), and an \"API key\" — think of it as a secret password that lets your agent use Claude automatically behind the scenes."
      },
      {
        type: "callout-blue",
        label: "What's the difference between Claude.ai and the API?",
        text: "Claude.ai (the website and desktop app) is where you chat with Claude yourself. The API is a separate connection that lets software — like your agent — use Claude automatically without you clicking anything. You need both. The desktop app is your co-pilot for this setup. The API key is how your agent will think."
      },
      {
        type: "substep",
        title: "Part A — Get a Claude.ai account (the desktop app)",
        text: "1. Go to claude.ai/download on your computer\n2. Download and install the Claude desktop app — it installs just like any other app\n3. Open it and create an account, or sign in if you already have one\n4. The Claude Max plan ($20/month) is recommended — it gives you the best experience as your personal co-pilot during setup and daily use\n\nLeave the Claude desktop app open. You'll use it throughout this guide."
      },
      {
        type: "substep",
        title: "Part B — Create your Anthropic API account and get your API key",
        text: "This is a separate account from your Claude.ai login. Think of it as the \"developer side\" of Anthropic."
      },
      {
        type: "text",
        text: "Follow these steps exactly:"
      },
      {
        type: "checklist",
        items: [
          "Go to console.anthropic.com in your web browser",
          "Click \"Sign Up\" and create an account (you can use the same email as your Claude.ai account)",
          "Once logged in, click \"API Keys\" in the left sidebar",
          "Click the \"+ Create Key\" button",
          "Give it a name — type \"OpenClaw\" so you remember what it's for",
          "A long code will appear that starts with sk-ant- followed by many letters and numbers",
          "IMPORTANT: Copy this code RIGHT NOW and save it somewhere safe — a note in your phone, a sticky note, a document. You can only see it once. If you lose it, you'll have to make a new one."
        ]
      },
      {
        type: "substep",
        title: "Part C — Add credits to your API account",
        text: "The API usage is separate from your Claude.ai subscription. It's like a prepaid phone — you add money and it gets used as you go. Usage is very low for normal agent activity.\n\n1. In console.anthropic.com, click \"Billing\" in the left sidebar\n2. Click \"Add Credits\" and add $20 to start\n3. This will last most people 3-6 months of normal agent usage"
      },
      {
        type: "callout-green",
        label: "💰 What this costs",
        text: "Claude Max plan: $20/month (optional but recommended for the desktop co-pilot). API credits: ~$20 to start, lasts months. Most people spend less than $3-5/month in API credits once set up."
      }
    ]
  },

  // ─── Step 2: What is Terminal ────────────────────────────────────
  {
    id: "what-is-terminal",
    number: 2,
    title: "Open the Terminal (or Command Prompt)",
    subtitle: "A normal part of every computer — not as scary as it looks",
    emoji: "⌨️",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "Terminal (on Mac) and Command Prompt (on Windows) are built-in programs that let you talk to your computer by typing text instead of clicking icons. They've been part of every computer since the 1980s. They look intimidating but they work simply: you type a command, press Enter, and the computer does what you asked."
      },
      {
        type: "callout-blue",
        label: "Why can't I just click a button to install this?",
        text: "OpenClaw is a developer tool — it's designed to be flexible and powerful, which means it installs through Terminal rather than an app store. Think of it like the difference between ordering from a menu (clicking) versus cooking yourself (Terminal). You have more control, and we'll give you every line to type word for word. You won't need to improvise anything."
      },
      {
        type: "terminal-explainer"
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "substep",
            title: "How to open Terminal on Mac",
            text: "Method 1 — Spotlight Search (fastest):\n1. Press the Command key (⌘) and the Spacebar at the same time\n2. A search bar appears at the top of your screen\n3. Type: Terminal\n4. Press Enter when Terminal appears in the results\n\nMethod 2 — Applications folder:\n1. Click the Finder icon in your dock (the smiley face)\n2. Click \"Applications\" in the left sidebar\n3. Open the \"Utilities\" folder\n4. Double-click \"Terminal\""
          },
          {
            type: "callout-green",
            label: "✅ You'll know it worked when:",
            text: "A window opens with a dark background and a blinking cursor. It will show your username followed by a % or $ symbol. That symbol just means \"ready for your next command.\""
          }
        ],
        win: [
          {
            type: "substep",
            title: "How to open Command Prompt on Windows",
            text: "Method 1 — Start Menu (easiest):\n1. Click the Windows button (⊞) in the bottom-left corner of your screen\n2. Type: Command Prompt\n3. Click \"Command Prompt\" when it appears\n\nMethod 2 — Run dialog:\n1. Press the Windows key (⊞) and the letter R at the same time\n2. A small box appears — type: cmd\n3. Press Enter"
          },
          {
            type: "callout-green",
            label: "✅ You'll know it worked when:",
            text: "A black window opens with white text showing your username and a > symbol. That > just means \"ready for your next command.\""
          }
        ]
      },
      {
        type: "callout-amber",
        label: "📌 Keep this window open",
        text: "Don't close Terminal or Command Prompt. Every step from here uses it. If you accidentally close it, just reopen it using the same steps above — nothing will break."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm trying to open Terminal on my Mac / Command Prompt on my Windows PC to set up OpenClaw. Can you walk me through finding and opening it?"
      }
    ]
  },

  // ─── Step 3: Install Node.js ─────────────────────────────────────
  {
    id: "install-node",
    number: 3,
    title: "Install Node.js",
    subtitle: "The engine that makes OpenClaw run",
    emoji: "⚙️",
    time: "10 min",
    sections: [
      {
        type: "why",
        text: "Node.js is a piece of software that OpenClaw needs to run — like how Microsoft Word needs Windows or macOS to work. You install it once and never have to think about it again. It doesn't show up in your regular apps — it just runs quietly in the background."
      },
      {
        type: "callout-blue",
        label: "What exactly is Node.js?",
        text: "Node.js is a \"runtime environment\" — software that lets your computer run certain kinds of programs. OpenClaw is built with it. You're not learning programming, you're just installing a tool that OpenClaw needs. Installing it takes about 5 minutes and involves clicking through a standard installer."
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "substep",
            title: "Install Node.js on Mac",
            text: "1. Go to nodejs.org in your web browser\n2. You'll see a big green download button — click the one that says \"LTS\" (Long Term Support). LTS means it's the stable, recommended version.\n3. A file ending in .pkg will download\n4. Double-click that file to open it\n5. Click through the installer — click Continue, Agree, Install on each screen\n6. It will ask for your Mac password — this is normal and required for installing software\n7. Click Close when the installation finishes"
          }
        ],
        win: [
          {
            type: "substep",
            title: "Install Node.js on Windows",
            text: "1. Go to nodejs.org in your web browser\n2. Click the big green download button labeled \"LTS\" (Long Term Support)\n3. A file ending in .msi will download\n4. Double-click that file to run it\n5. Click Next through the installer screens — all default settings are correct\n6. Click Install — Windows may ask for permission, click Yes\n7. Click Finish when done"
          }
        ]
      },
      {
        type: "heading",
        title: "Verify the installation worked"
      },
      {
        type: "text",
        text: "Now go back to the Terminal window you opened in Step 2. Type exactly this and press Enter:"
      },
      {
        type: "code",
        codeLabel: "Type this in Terminal, then press Enter",
        code: "node --version"
      },
      {
        type: "callout-green",
        label: "✅ Success looks like:",
        text: "A version number appears on the next line, like: v22.14.0 or v24.1.0 — the exact number doesn't matter, as long as something appears. Your computer is now ready for OpenClaw."
      },
      {
        type: "callout-red",
        label: "❌ If you see: command not found",
        text: "Close Terminal completely and reopen it (the installer sometimes needs a fresh start). Try the command again. Still not working? Copy the error and paste it into Claude desktop."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I just installed Node.js and ran the command 'node --version' in Terminal on my [Mac/Windows]. Here's what I see: [paste what you see]. Am I done correctly? What should I do next?"
      }
    ]
  },

  // ─── Step 4: Install OpenClaw ─────────────────────────────────────
  {
    id: "install-openclaw",
    number: 4,
    title: "Install OpenClaw",
    subtitle: "One command does everything",
    emoji: "🦞",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "Now you'll install OpenClaw itself. This is done with a single line of text that you paste into Terminal. What happens when you run it: your computer connects to the OpenClaw website, downloads the software, and sets it up automatically. You don't have to understand how it works — just paste it and let it run."
      },
      {
        type: "callout-amber",
        label: "⏱ This will take 1-3 minutes",
        text: "You'll see a lot of text scrolling by. That's completely normal — it's just showing you what it's doing. Don't close Terminal while this is running. When it stops scrolling and shows your cursor again, it's done."
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "code",
            codeLabel: "Mac — paste this into Terminal, then press Enter",
            code: "curl -fsSL https://openclaw.ai/install.sh | bash"
          },
          {
            type: "callout-blue",
            label: "What does this command do?",
            text: "curl is a tool that downloads files. fsSL are settings that make the download quiet and safe. https://openclaw.ai/install.sh is the install script from OpenClaw's official website. | bash means \"run whatever you just downloaded.\" This is the standard way developer software installs on Mac."
          }
        ],
        win: [
          {
            type: "substep",
            title: "Windows users — open PowerShell first",
            text: "For Windows, you need to use PowerShell instead of Command Prompt for this step.\n\n1. Click the Windows button (⊞)\n2. Type: PowerShell\n3. Right-click on \"Windows PowerShell\" and click \"Run as administrator\"\n4. Click Yes if Windows asks for permission"
          },
          {
            type: "code",
            codeLabel: "Windows PowerShell — paste this, then press Enter",
            code: "iwr -useb https://openclaw.ai/install.ps1 | iex"
          },
          {
            type: "callout-blue",
            label: "What does this command do?",
            text: "iwr downloads a file from the internet. -useb makes the download secure. https://openclaw.ai/install.ps1 is OpenClaw's official Windows install script. | iex means \"run what you just downloaded.\" This is the standard way software installs on Windows via PowerShell."
          }
        ]
      },
      {
        type: "heading",
        title: "Confirm OpenClaw installed correctly"
      },
      {
        type: "text",
        text: "When the text stops scrolling, type this and press Enter:"
      },
      {
        type: "code",
        codeLabel: "Type this, press Enter",
        code: "openclaw --version"
      },
      {
        type: "success-looks-like",
        successText: "A version number appears, like 1.4.2 or similar. OpenClaw is installed."
      },
      {
        type: "callout-red",
        label: "❌ If you see: command not found",
        text: "Close Terminal completely and open a fresh one. Run the version check again. If it still fails, copy everything you see and paste it into Claude desktop — describe what step you're on."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I just ran the OpenClaw install command on my [Mac/Windows] and here's what I see in Terminal: [paste everything you see]. Did it work? What should I do next?"
      }
    ]
  },

  // ─── Step 5: Run setup wizard ─────────────────────────────────────
  {
    id: "run-setup",
    number: 5,
    title: "Run the Setup Wizard",
    subtitle: "Connect Claude and configure your agent",
    emoji: "🔧",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "Now you'll run OpenClaw's setup wizard. This is an interactive guide that runs inside Terminal — it will ask you a series of questions and you'll answer them by pressing arrow keys and Enter. We'll walk through every prompt so you know exactly what to do."
      },
      {
        type: "callout-amber",
        label: "📋 Get your API key ready",
        text: "In Step 1, you saved an API key that starts with sk-ant-... — find that now. You'll be asked to paste it during this step."
      },
      {
        type: "code",
        codeLabel: "Type this in Terminal, press Enter",
        code: "openclaw onboard --install-daemon"
      },
      {
        type: "text",
        text: "The wizard will start. Here's exactly what you'll see and what to do for each prompt:"
      },
      {
        type: "checklist",
        items: [
          "\"QuickStart or Advanced?\" → Press Enter to select QuickStart (it's already highlighted)",
          "\"Model provider?\" → Use the down arrow key to highlight Anthropic, then press Enter",
          "\"API Key?\" → Paste your sk-ant-... key here (right-click to paste, or Cmd+V on Mac / Ctrl+V on Windows), then press Enter",
          "\"Default model?\" → Press Enter to accept the suggested model",
          "\"Workspace location?\" → Press Enter to use the default location",
          "\"Install as daemon?\" → Press Enter to select Yes — this makes your agent start automatically"
        ]
      },
      {
        type: "callout-blue",
        label: "What is a daemon?",
        text: "A daemon (pronounced \"dee-mon\") is a program that runs quietly in the background. By installing OpenClaw as a daemon, your agent will start automatically every time your computer turns on — you won't need to launch it manually."
      },
      {
        type: "heading",
        title: "Confirm your agent is running"
      },
      {
        type: "code",
        codeLabel: "Type this, press Enter",
        code: "openclaw gateway status"
      },
      {
        type: "success-looks-like",
        successText: "You see: Gateway listening on port 18789 — your agent is live and running."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm running the OpenClaw setup wizard with the command 'openclaw onboard --install-daemon' and something went wrong. Here's what I see in Terminal: [paste everything you see]. What should I do?"
      }
    ]
  },

  // ─── Step 6: Open dashboard ───────────────────────────────────────
  {
    id: "open-dashboard",
    number: 6,
    title: "Open Your Agent's Dashboard",
    subtitle: "Your home base for talking to your agent",
    emoji: "💬",
    time: "3 min",
    sections: [
      {
        type: "why",
        text: "Your agent is running, but you need a way to talk to it. The dashboard is a web page that opens in your browser — it looks just like a chat app. You type messages, your agent responds. That's it."
      },
      {
        type: "code",
        codeLabel: "Type this in Terminal, press Enter",
        code: "openclaw dashboard"
      },
      {
        type: "text",
        text: "Your web browser will open automatically to a dark-themed chat interface. This is your agent's home. Type a greeting and press Enter:"
      },
      {
        type: "callout-blue",
        label: "Try saying:",
        text: "\"Hello! I just finished setting you up. What can you help me with?\""
      },
      {
        type: "success-looks-like",
        successText: "Your agent responds in the chat window. It's working. You now have a running AI agent."
      },
      {
        type: "callout-green",
        label: "📌 Bookmark this page",
        text: "Add this page to your browser bookmarks right now. The address is usually http://localhost:18789 — this is how you'll open your agent from your computer going forward. You don't need to type that Terminal command again — just open the bookmark."
      },
      {
        type: "callout-amber",
        label: "What your agent knows right now",
        text: "Not much about you yet. It's intelligent and capable, but it doesn't know your name, your work, or your preferences. The next step fixes that — and it's the most important step of all."
      }
    ]
  },

  // ─── Step 7: Hatch your agent ────────────────────────────────────
  {
    id: "hatch-agent",
    number: 7,
    title: "Hatch Your Agent",
    subtitle: "Turn a generic AI into YOUR personal assistant",
    emoji: "🪪",
    time: "20 min",
    sections: [
      {
        type: "why",
        text: "Right now your agent is like a brand new employee who's incredibly smart but knows nothing about you or your work. This step is how you onboard them. You'll create two files that your agent reads at the start of every conversation — so it always knows who it's working with."
      },
      {
        type: "callout-purple",
        label: "The Dossier Method",
        text: "Instead of filling out a form, you're going to use Claude (the desktop app) to write your agent's \"personality file\" for you — based on everything Claude already knows about you from your conversations together. Then you'll paste it into a file on your computer. Your agent reads that file every time it wakes up."
      },
      {
        type: "substep",
        title: "Part 1 — Generate your SOUL.md using Claude desktop",
        text: "Open the Claude desktop app on your computer. Start a new conversation. Copy the prompt below and paste the whole thing into Claude."
      },
      {
        type: "code",
        codeLabel: "Copy this entire prompt → paste it into Claude desktop",
        code: `I'm setting up a personal AI agent on my computer called OpenClaw.
I need you to create a file called SOUL.md that defines how my agent 
should behave and what it should know about me.

Based on everything you know about me from our conversations, write 
a complete SOUL.md file that includes:

1. WHO I AM
   - My name, what I do, my background
   - My business or work situation

2. HOW TO WORK WITH ME
   - When I'm most productive and how I think
   - How I prefer information delivered (brief or detailed? bullets or paragraphs?)
   - What communication style works best for me
   - What frustrates or slows me down

3. MY CURRENT PRIORITIES
   - What I'm actively working on right now
   - What I'm trying to achieve in the next 30-90 days

4. MY CONTEXT
   - Important relationships, family situation, lifestyle
   - Values that should guide how the agent helps me

5. HOW TO TALK TO ME
   - Tone: formal or casual?
   - Energy: match my mood or stay steady?
   - When to be brief vs when to go deep

6. WHAT I NEED MOST
   - My biggest bottlenecks
   - Tasks I repeat often that could be automated
   - Things I always forget or let slip

7. RULES — NEVER DO THESE
   - Things that would annoy, frustrate, or be unhelpful for me specifically

Make it specific and personal — not generic. Write it as a Markdown 
document with clear headers. This file will be read by my AI agent 
at the start of every conversation.`
      },
      {
        type: "callout-blue",
        label: "What Claude will do",
        text: "Claude will write a personalized dossier based on your actual conversation history together. If you're new to Claude, it will still write a solid starting template — you can edit it after. Either way, copy everything Claude writes."
      },
      {
        type: "substep",
        title: "Part 2 — Save SOUL.md to your agent's workspace",
        text: "Go back to Terminal. Type this and press Enter:"
      },
      {
        type: "code",
        codeLabel: "Open SOUL.md for editing",
        code: "nano ~/.openclaw/workspace/SOUL.md"
      },
      {
        type: "callout-blue",
        label: "What just happened?",
        text: "A text editor called nano opened inside Terminal. It looks different but works simply: you can type and paste, and there are commands at the bottom shown with the ^ symbol (which means the Control key on your keyboard)."
      },
      {
        type: "text",
        text: "Paste everything Claude wrote (Cmd+V on Mac, Ctrl+V on Windows). Then save and close:"
      },
      {
        type: "checklist",
        items: [
          "Press Ctrl+X (hold Control, press X) — nano asks if you want to save",
          "Press Y to say yes",
          "Press Enter to confirm the filename"
        ]
      },
      {
        type: "substep",
        title: "Part 3 — Create your USER.md",
        text: "This is a shorter \"fact sheet\" about you. Open it for editing:"
      },
      {
        type: "code",
        codeLabel: "Open USER.md for editing",
        code: "nano ~/.openclaw/workspace/USER.md"
      },
      {
        type: "text",
        text: "Copy the template below, paste it into the editor, and fill in your real information:"
      },
      {
        type: "code",
        codeLabel: "Paste this template → fill in your details → save",
        code: `# USER.md — Who I Am

- **Name:** [Your full name]
- **What to call me:** [First name or nickname]
- **Role:** [Your job title or what you do]
- **Business:** [What your business does in one sentence]
- **Location & Timezone:** [City, State — Timezone, e.g. Austin TX — CST]

## What I'm Working On Right Now
[Describe your main project or focus — 2-4 sentences]

## My Top 3 Priorities This Month
1. [Most important thing]
2. [Second most important]
3. [Third]

## How I Work Best
[1-2 sentences about when you're productive and how you think]

## What I Need Help With Most
[What tasks eat your time? What do you keep forgetting?]

## What Drives Me Crazy
[What should your agent avoid doing or saying?]`
      },
      {
        type: "text",
        text: "Save and close: Ctrl+X → Y → Enter"
      },
      {
        type: "substep",
        title: "Part 4 — Test that it worked",
        text: "Go to your agent's dashboard (the browser tab you bookmarked). Type this:"
      },
      {
        type: "callout-blue",
        label: "Test message:",
        text: "\"Tell me what you know about me, how I work, and what you can help me with today.\""
      },
      {
        type: "success-looks-like",
        successText: "Your agent responds with specific details about you — your name, your work, your priorities. If it does this, your agent is fully hatched. This is the moment everything clicks."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm setting up my AI agent's SOUL.md file in OpenClaw. I ran 'nano ~/.openclaw/workspace/SOUL.md' in Terminal but something seems wrong. Here's what I see: [describe or paste what you see]. What should I do?"
      }
    ]
  },

  // ─── Step 8: Memory ───────────────────────────────────────────────
  {
    id: "memory",
    number: 8,
    title: "Add Long-Term Memory",
    subtitle: "So your agent remembers things across conversations",
    emoji: "🧩",
    time: "8 min",
    sections: [
      {
        type: "why",
        text: "By default, your agent writes notes about your conversations in a file on your computer. But there's a better option: Supermemory — a searchable memory system that lets your agent find and recall important things from months ago, not just recent sessions."
      },
      {
        type: "callout-blue",
        label: "What is Supermemory?",
        text: "Imagine a searchable notebook that your agent can flip through instantly. When you tell your agent \"remember that my biggest client is ABC Company and they care about price above everything\" — Supermemory stores that. Six months from now, when you're working on something related, your agent can find and use that memory automatically."
      },
      {
        type: "substep",
        title: "Get your free Supermemory API key",
        text: "1. Go to supermemory.ai in your browser\n2. Click Sign Up and create a free account\n3. Once logged in, click Settings → API Keys\n4. Click Create Key\n5. Copy the key that appears and save it (same as you did with the Claude key)"
      },
      {
        type: "substep",
        title: "Connect Supermemory to OpenClaw",
        text: "Go back to Terminal and type this:"
      },
      {
        type: "code",
        codeLabel: "Type this, press Enter",
        code: "openclaw configure --section supermemory"
      },
      {
        type: "text",
        text: "A prompt will appear asking for your Supermemory API key. Paste the key you just saved and press Enter."
      },
      {
        type: "callout-green",
        label: "✅ Done. Here's how to use it:",
        text: "Tell your agent: \"Remember that [important thing].\" It will store it. Later you can ask: \"What do you remember about [topic]?\" and it will search and surface the relevant memory. You can also say \"Remember everything we discussed about [project]\" and it will store a summary of your conversation."
      }
    ]
  },

  // ─── Step 9: Daily use ────────────────────────────────────────────
  {
    id: "daily-use",
    number: 9,
    title: "Using Your Agent Every Day",
    subtitle: "Building the habit that makes this actually valuable",
    emoji: "🔄",
    time: "5 min read",
    sections: [
      {
        type: "text",
        text: "The setup is done. Now the most important thing: building the habit of actually using it. Your agent gets more valuable the more you interact with it — it learns your patterns, preferences, and the context of your work over time."
      },
      {
        type: "heading",
        title: "Morning habits (takes 2 minutes)"
      },
      {
        type: "checklist",
        items: [
          "Open your agent dashboard (use the bookmark you saved)",
          "Say: \"Good morning — here's what happened yesterday: [quick summary]. What should I focus on today?\"",
          "Update it on anything important that changed since your last conversation"
        ]
      },
      {
        type: "heading",
        title: "Things your agent is great at"
      },
      {
        type: "checklist",
        items: [
          "Writing first drafts — emails, proposals, social posts, reports",
          "Researching topics and summarizing what you need to know",
          "Thinking through decisions — just describe the situation and ask for input",
          "Reminding you of things — \"What did I tell you about my client ABC Company?\"",
          "Breaking down big projects into smaller steps",
          "Reviewing and improving writing you've already done",
          "Answering questions about anything — business, technical, personal"
        ]
      },
      {
        type: "callout-amber",
        label: "⚠️ Update your USER.md as your life changes",
        text: "When your priorities shift, new projects start, or something important changes — open your USER.md and update it. Your agent reads it every session. A stale profile = less useful answers. Plan on refreshing it every few weeks."
      },
      {
        type: "callout-tip",
        label: "💡 The more context, the better",
        text: "Your agent already knows you from SOUL.md and USER.md. But every time you add context in conversation — \"The client I'm working on is nervous about committing because of their Q3 budget\" — it uses that to give you sharper, more relevant responses."
      } as Section
    ]
  },

  // ─── Step 10: Quick reference ────────────────────────────────────
  {
    id: "quick-reference",
    number: 10,
    title: "Quick Reference",
    subtitle: "Commands you might need — save this page",
    emoji: "📋",
    time: "Reference",
    sections: [
      {
        type: "callout-blue",
        label: "💡 Bookmark this page",
        text: "This reference page is always here when you need it. Save it to your browser bookmarks so you can find it anytime."
      },
      {
        type: "heading",
        title: "Everyday commands"
      },
      {
        type: "code",
        codeLabel: "Check if your agent is running",
        code: "openclaw gateway status"
      },
      {
        type: "code",
        codeLabel: "Open the dashboard in your browser",
        code: "openclaw dashboard"
      },
      {
        type: "code",
        codeLabel: "Start your agent if it stopped",
        code: "openclaw gateway start"
      },
      {
        type: "code",
        codeLabel: "Restart after making changes",
        code: "openclaw gateway restart"
      },
      {
        type: "heading",
        title: "If something breaks"
      },
      {
        type: "code",
        codeLabel: "Run a full health check",
        code: "openclaw doctor"
      },
      {
        type: "code",
        codeLabel: "See what's happening in real time",
        code: "openclaw logs --follow"
      },
      {
        type: "code",
        codeLabel: "Fix a Claude authentication error",
        code: "openclaw models auth login --provider anthropic"
      },
      {
        type: "code",
        codeLabel: "Start setup over from scratch",
        code: "openclaw gateway stop && openclaw onboard"
      },
      {
        type: "heading",
        title: "Your important files"
      },
      {
        type: "code",
        codeLabel: "Edit your agent's personality file",
        code: "nano ~/.openclaw/workspace/SOUL.md"
      },
      {
        type: "code",
        codeLabel: "Edit your profile",
        code: "nano ~/.openclaw/workspace/USER.md"
      },
      {
        type: "callout-purple",
        label: "Remember: Claude desktop is always your co-pilot",
        text: "Copy any error. Paste it into Claude desktop. Say: \"I'm using OpenClaw and got this error: [paste]. What do I do?\" It will walk you through the fix."
      }
    ]
  }
];
