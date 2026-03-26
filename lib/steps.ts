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

  // ─── Step 0: Before you start ────────────────────────────────────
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
        text: "Think of it like hiring a very capable assistant who never sleeps, never forgets, and learns your preferences over time. You talk to it through a chat window or your Discord server — just like messaging. It can write things for you, research topics, help you think through problems, and handle tasks you'd normally do yourself."
      },
      {
        type: "callout-green",
        label: "✅ What you'll have when this is done:",
        text: "An AI agent running on your computer, powered by Claude. It will know your name, your work, and your priorities. You'll be able to chat with it from your computer dashboard and from inside your Discord server — and it will get smarter the more you use it."
      },
      {
        type: "heading",
        title: "What you need before starting"
      },
      {
        type: "checklist",
        items: [
          "A Mac (macOS 12 or newer) OR a Windows PC (Windows 10 or 11)",
          "A Claude subscription — the Claude Max plan ($20/month) is recommended. Sign up at claude.ai",
          "The Claude desktop app — download it at claude.ai/download",
          "A Discord account — discord.com (free). You'll also need your own Discord server (free to create)",
          "About 2 hours of uninterrupted time — you can do it in sections and come back",
          "A stable Wi-Fi connection",
          "Somewhere to temporarily save information — a note on your phone works fine"
        ]
      },
      {
        type: "callout-amber",
        label: "⚠️ This guide will ask you to use Terminal",
        text: "Several steps use an application called Terminal (on Mac) or Command Prompt (on Windows). These are normal programs built into every computer. You'll never have to figure out what to type — every command is provided word for word with a one-click copy button. We'll walk you through opening Terminal in Step 2."
      },
      {
        type: "callout-purple",
        label: "💡 Your co-pilot: Claude desktop app",
        text: "Keep the Claude desktop app open the entire time. When anything goes wrong, copy the error you see and paste it into Claude: \"I'm setting up OpenClaw and got this error: [paste]. What do I do?\" Claude will walk you through the fix. This resolves almost every issue without needing technical knowledge."
      }
    ]
  },

  // ─── Step 1: Claude subscription ─────────────────────────────────
  {
    id: "claude-subscription",
    number: 1,
    title: "Set Up Your Claude Subscription",
    subtitle: "The AI brain that powers your agent — no API key needed",
    emoji: "🧠",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "Your agent is powered by Claude, made by Anthropic. OpenClaw connects to your Claude subscription using a secure sign-in — exactly like clicking \"Sign in with Google\" on a website. You do not need to create API keys, visit any developer console, or add separate billing. Just a Claude subscription."
      },
      {
        type: "callout-green",
        label: "✅ How the connection works",
        text: "During the setup wizard (Step 5), OpenClaw will open a browser window and ask you to sign in to your Claude account. Once you do, the connection is made automatically. That's it. No codes to copy, no tokens to save."
      },
      {
        type: "callout-blue",
        label: "Which Claude plan do I need?",
        text: "The Claude Max plan ($20/month) is recommended. It gives you access to Claude's most capable model and serves as your co-pilot throughout setup and daily use. Sign up at claude.ai if you haven't yet."
      },
      {
        type: "substep",
        title: "Install the Claude desktop app",
        text: "1. Go to claude.ai/download in your web browser\n2. Download the app for your computer (Mac or Windows)\n3. Install it — it installs just like any other app\n4. Open it and sign in to your Claude account\n5. Leave it open — you'll use it throughout this entire guide"
      },
      {
        type: "callout-amber",
        label: "⚠️ Do NOT go to console.anthropic.com",
        text: "You do not need to visit the Anthropic developer console, create an API key, or add billing credits. That is a different, more technical path not required here. If someone told you to get an sk-ant-... key, that is not the correct SOP for this setup."
      },
      {
        type: "success-looks-like",
        successText: "Claude desktop app is installed, open, and you're signed in to your Claude account. That's all this step requires."
      }
    ]
  },

  // ─── Step 2: Terminal ─────────────────────────────────────────────
  {
    id: "what-is-terminal",
    number: 2,
    title: "Open Terminal (or Command Prompt)",
    subtitle: "The tool you'll use to install OpenClaw — not as scary as it looks",
    emoji: "⌨️",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "Terminal is a normal program that comes built into every Mac and Windows computer. Instead of clicking icons, you type commands. OpenClaw installs through Terminal because it's a powerful tool that needs more control than an app store can give. You'll always be given the exact words to type — you never have to figure anything out."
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
            text: "Fastest method — Spotlight:\n1. Press ⌘ (Command) and Spacebar at the same time\n2. Type: Terminal\n3. Press Enter when Terminal appears in the list\n\nAlternative:\n1. Open Finder → Applications → Utilities → double-click Terminal"
          },
          {
            type: "callout-green",
            label: "✅ It worked when:",
            text: "A dark window opens with your computer name and a % or $ symbol. That symbol means \"ready for your next command.\""
          }
        ],
        win: [
          {
            type: "substep",
            title: "How to open Command Prompt on Windows",
            text: "1. Press the Windows key (⊞)\n2. Type: Command Prompt\n3. Click it when it appears\n\nAlternative:\n1. Press ⊞ + R → type: cmd → press Enter"
          },
          {
            type: "callout-green",
            label: "✅ It worked when:",
            text: "A black window opens with a > symbol at the end. That > means \"ready for your next command.\""
          }
        ]
      },
      {
        type: "callout-amber",
        label: "📌 Keep this window open the entire time",
        text: "Every step from here uses Terminal. If you close it by accident, just reopen it — nothing breaks."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm trying to open Terminal on my Mac (or Command Prompt on Windows) to set up OpenClaw. Can you walk me through finding it and what it looks like when it's open?"
      }
    ]
  },

  // ─── Step 3: Node.js ─────────────────────────────────────────────
  {
    id: "install-node",
    number: 3,
    title: "Install Node.js",
    subtitle: "The engine OpenClaw runs on — takes 5 minutes",
    emoji: "⚙️",
    time: "10 min",
    sections: [
      {
        type: "why",
        text: "Node.js is software that OpenClaw is built on — like how an app needs iOS or Android to run. You install it once, it runs invisibly in the background, and you never need to touch it again. Installation is a standard download-and-click process."
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "substep",
            title: "Install Node.js on Mac",
            text: "1. Go to nodejs.org in your browser\n2. Click the big green LTS button (LTS = stable, recommended version)\n3. A .pkg file downloads — double-click it\n4. Click Continue → Agree → Install\n5. Enter your Mac password when asked — this is normal and required\n6. Click Close when the installer finishes"
          },
          {
            type: "callout-amber",
            label: "⚠️ If you see a permission error during install",
            text: "Your Mac account may not have Administrator access. If the installer fails, paste this error into Claude desktop and say \"I'm installing Node.js on a Mac without Admin access for OpenClaw setup. How do I install it in my home folder instead?\""
          }
        ],
        win: [
          {
            type: "substep",
            title: "Install Node.js on Windows",
            text: "1. Go to nodejs.org in your browser\n2. Click the big green LTS button to download\n3. Run the .msi file\n4. Click Next → Next → Install (all defaults are correct)\n5. Click Yes if Windows asks for permission\n6. Click Finish when done"
          }
        ]
      },
      {
        type: "heading",
        title: "Verify it worked"
      },
      {
        type: "code",
        codeLabel: "Type this in Terminal, press Enter",
        code: "node --version"
      },
      {
        type: "success-looks-like",
        successText: "A number appears like v22.14.0 or v24.x.x — exact number doesn't matter. Node.js is ready."
      },
      {
        type: "callout-red",
        label: "❌ If you see: command not found",
        text: "Close Terminal completely, reopen it, and try again. The installer sometimes needs a fresh Terminal session to take effect. Still failing? Copy the error and paste it into Claude desktop."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I just installed Node.js and ran 'node --version' in Terminal for OpenClaw setup. Here's what I see: [paste what you see]. Did it work? What do I do next?"
      }
    ]
  },

  // ─── Step 4: Install OpenClaw ─────────────────────────────────────
  {
    id: "install-openclaw",
    number: 4,
    title: "Install OpenClaw",
    subtitle: "One command downloads and sets up everything",
    emoji: "🦞",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "This single command connects to the OpenClaw website, downloads the software, and installs it automatically. You'll see text scrolling by — that's normal. Don't close Terminal while it runs. When the cursor reappears, it's done."
      },
      {
        type: "callout-amber",
        label: "⏱ Takes 1–3 minutes",
        text: "The scrolling text is OpenClaw showing you what it's doing. Normal. Don't close Terminal."
      },
      {
        type: "platform-split",
        mac: [
          {
            type: "code",
            codeLabel: "Mac — paste this into Terminal, press Enter",
            code: "curl -fsSL https://openclaw.ai/install.sh | bash"
          },
          {
            type: "callout-blue",
            label: "What this command does",
            text: "curl downloads a file. The address points to OpenClaw's official install script. | bash runs it. This is how nearly all developer tools install on Mac."
          }
        ],
        win: [
          {
            type: "substep",
            title: "Windows: switch to PowerShell for this step",
            text: "1. Press the Windows key (⊞)\n2. Type: PowerShell\n3. Right-click → Run as administrator\n4. Click Yes"
          },
          {
            type: "code",
            codeLabel: "Windows PowerShell — paste this, press Enter",
            code: "iwr -useb https://openclaw.ai/install.ps1 | iex"
          }
        ]
      },
      {
        type: "code",
        codeLabel: "Verify it installed — type this, press Enter",
        code: "openclaw --version"
      },
      {
        type: "success-looks-like",
        successText: "A version number appears (like 1.4.2). OpenClaw is installed."
      },
      {
        type: "callout-red",
        label: "❌ If you see: command not found",
        text: "Close Terminal, reopen it fresh, and try the version check again. If it still fails, copy everything you see and paste it into Claude desktop."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I ran the OpenClaw install command and here's what I see in Terminal: [paste everything]. Did it work? What should I do next?"
      }
    ]
  },

  // ─── Step 5: Setup wizard ─────────────────────────────────────────
  {
    id: "run-setup",
    number: 5,
    title: "Run the Setup Wizard",
    subtitle: "Connect Claude to OpenClaw — browser sign-in, no keys needed",
    emoji: "🔧",
    time: "5 min",
    sections: [
      {
        type: "why",
        text: "The setup wizard runs inside Terminal and asks you a few questions using arrow keys and Enter. At one point a browser window will open — you'll sign in to your Claude account. That's how the connection is made. Nothing to copy or save."
      },
      {
        type: "code",
        codeLabel: "Type this in Terminal, press Enter",
        code: "openclaw onboard --install-daemon"
      },
      {
        type: "text",
        text: "Follow each prompt exactly:"
      },
      {
        type: "checklist",
        items: [
          "\"QuickStart or Advanced?\" → Press Enter (QuickStart is already selected)",
          "\"Model provider?\" → Arrow down to Anthropic, press Enter",
          "\"Auth method?\" → Select Claude subscription (OAuth) — NOT API key — press Enter",
          "Browser window opens automatically → sign in with your Claude account → click Authorize",
          "Return to Terminal: \"Default model?\" → Press Enter",
          "\"Workspace location?\" → Press Enter (use the default)",
          "\"Install as daemon?\" → Press Enter for Yes"
        ]
      },
      {
        type: "callout-blue",
        label: "What is a daemon?",
        text: "A daemon is a program that runs quietly in the background. On Mac, this means your agent starts automatically when you log in. On Windows, this registers OpenClaw as a background service. Either way, your agent is always on — you don't have to launch it manually."
      },
      {
        type: "callout-amber",
        label: "⚠️ Windows users — daemon setup note",
        text: "On Windows, installing as a daemon requires Administrator permission. If you see a permission error, right-click Command Prompt → Run as administrator, then run the onboard command again."
      },
      {
        type: "code",
        codeLabel: "Verify your agent is running",
        code: "openclaw gateway status"
      },
      {
        type: "success-looks-like",
        successText: "You see: Gateway listening on port 18789 — your agent is live and running in the background."
      },
      {
        type: "callout-blue",
        label: "Does my agent keep running when I close my laptop?",
        text: "On Mac: when you close the lid, your Mac goes to sleep and the agent pauses. It resumes automatically when you open the lid. On Windows: same behavior. If your computer is fully shut down, the agent stops — it restarts automatically when you log back in. Your agent is always available when your computer is awake."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm running 'openclaw onboard --install-daemon' to set up OpenClaw and something went wrong. Here's what I see in Terminal: [paste everything]. What should I do?"
      }
    ]
  },

  // ─── Step 6: Dashboard ────────────────────────────────────────────
  {
    id: "open-dashboard",
    number: 6,
    title: "Open the Dashboard",
    subtitle: "Your first conversation with your agent",
    emoji: "💬",
    time: "3 min",
    sections: [
      {
        type: "why",
        text: "The dashboard opens in your browser and looks like a chat app. This is where you'll talk to your agent from your computer. In the next step you'll also connect Discord so you can message it from your phone or anywhere."
      },
      {
        type: "code",
        codeLabel: "Type this in Terminal, press Enter",
        code: "openclaw dashboard"
      },
      {
        type: "callout-blue",
        label: "Try saying:",
        text: "\"Hello! I just set you up. What can you help me with?\""
      },
      {
        type: "success-looks-like",
        successText: "Your agent responds in the chat. It's live. You now have a working AI agent."
      },
      {
        type: "callout-green",
        label: "📌 Bookmark this page",
        text: "The address is http://localhost:18789 — bookmark it now. This is how you open the dashboard going forward. No Terminal needed, just the bookmark."
      }
    ]
  },

  // ─── Step 7: Discord ─────────────────────────────────────────────
  {
    id: "discord-setup",
    number: 7,
    title: "Connect Discord",
    subtitle: "Message your agent from your Discord server",
    emoji: "💬",
    time: "20 min",
    sections: [
      {
        type: "why",
        text: "Discord lets you message your agent from anywhere — your phone, your computer, any device. Your agent shows up as a bot in your Discord server. You message it, it responds. This is the main way you'll interact with your agent day-to-day."
      },
      {
        type: "callout-blue",
        label: "What you need before starting this step",
        text: "A Discord account (free at discord.com) and your own Discord server. If you don't have a server yet, create one: open Discord → click the + button on the left sidebar → Create My Own → For me and my friends → give it a name → Create."
      },

      {
        type: "heading",
        title: "Part 1 — Create a Discord Application and Bot"
      },
      {
        type: "substep",
        title: "1. Go to the Discord Developer Portal",
        text: "Go to discord.com/developers/applications in your browser.\n\nYou must be logged in to your Discord account. If you see a sign-in page, sign in first."
      },
      {
        type: "substep",
        title: "2. Create a New Application",
        text: "1. Click the blue New Application button in the top right\n2. Give it a name — \"OpenClaw\" or whatever you want to call your agent\n3. Agree to the Terms of Service\n4. Click Create"
      },
      {
        type: "substep",
        title: "3. Set up the Bot",
        text: "1. In the left sidebar, click Bot\n2. You'll see a Username field — change it to whatever you want your agent called in Discord (like \"Daniel\" or \"My Agent\")\n3. Scroll down to Privileged Gateway Intents\n4. Turn ON all three of these switches:\n   • Message Content Intent — REQUIRED (without this, your bot can't read messages)\n   • Server Members Intent — REQUIRED (needed for the agent to know who's who)\n   • Presence Intent — turn this on too\n5. Click Save Changes at the bottom"
      },
      {
        type: "substep",
        title: "4. Get your Bot Token",
        text: "Still on the Bot page:\n1. Scroll back to the top\n2. Click the Reset Token button\n3. It may ask you to confirm with your Discord password — do that\n4. A long string of letters and numbers appears — this is your Bot Token\n5. Click Copy and immediately save it somewhere safe (a note on your phone)\n\nIMPORTANT: This token is like a password. Never share it with anyone. Never paste it into a chat message or email."
      },
      {
        type: "callout-red",
        label: "❌ If you don't see the token after clicking Reset Token",
        text: "The token only shows once. If you missed it, click Reset Token again to generate a new one. The old one stops working — use only the new one."
      },

      {
        type: "heading",
        title: "Part 2 — Add the Bot to Your Discord Server"
      },
      {
        type: "substep",
        title: "5. Generate the invite link",
        text: "1. In the left sidebar, click OAuth2\n2. Scroll down to OAuth2 URL Generator\n3. Under Scopes, check both of these boxes:\n   • bot\n   • applications.commands\n4. A Bot Permissions section appears below — check all of these:\n   • View Channels\n   • Send Messages\n   • Read Message History\n   • Embed Links\n   • Attach Files\n5. Scroll to the very bottom — you'll see a long Generated URL\n6. Click Copy"
      },
      {
        type: "substep",
        title: "6. Add the bot to your server",
        text: "1. Paste the URL you just copied into your browser and press Enter\n2. A Discord page opens asking which server to add the bot to\n3. Select your server from the dropdown\n4. Click Continue\n5. Click Authorize\n6. Complete any verification if asked"
      },
      {
        type: "success-looks-like",
        successText: "Open your Discord server — you should see your bot in the member list on the right side, shown as offline. That's correct for now."
      },

      {
        type: "heading",
        title: "Part 3 — Get Your Discord IDs"
      },
      {
        type: "substep",
        title: "7. Enable Developer Mode in Discord",
        text: "You need Developer Mode on to copy the IDs that OpenClaw needs.\n\n1. In Discord, click the gear icon (⚙) next to your username at the bottom left\n2. Click Advanced in the left sidebar\n3. Toggle on Developer Mode\n4. Close settings"
      },
      {
        type: "substep",
        title: "8. Copy your Server ID",
        text: "1. In Discord, right-click your server icon in the left sidebar\n2. Click Copy Server ID\n3. Save this number — it looks like: 1234567890123456789"
      },
      {
        type: "substep",
        title: "9. Copy your User ID",
        text: "1. In Discord, right-click your own profile picture or username anywhere in the server\n2. Click Copy User ID\n3. Save this number too"
      },
      {
        type: "callout-amber",
        label: "📋 You should now have 3 things saved:",
        text: "1. Bot Token (the long string from Step 4)\n2. Server ID (from Step 8)\n3. Your User ID (from Step 9)\n\nYou need all three for the next part."
      },

      {
        type: "heading",
        title: "Part 4 — Connect Discord to OpenClaw"
      },
      {
        type: "substep",
        title: "10. Allow DMs from server members",
        text: "For Discord to work correctly with OpenClaw, make sure DMs are enabled on your server:\n1. Right-click your server icon\n2. Click Privacy Settings\n3. Make sure Direct Messages is toggled ON"
      },
      {
        type: "substep",
        title: "11. Set your Bot Token in OpenClaw",
        text: "Go back to Terminal. You'll run three commands. Replace YOUR_BOT_TOKEN with the token you saved (paste it in, replacing that placeholder text)."
      },
      {
        type: "code",
        codeLabel: "Command 1 — set your token as an environment variable (replace YOUR_BOT_TOKEN)",
        code: "export DISCORD_BOT_TOKEN=\"YOUR_BOT_TOKEN\""
      },
      {
        type: "code",
        codeLabel: "Command 2 — register the token with OpenClaw",
        code: "openclaw config set channels.discord.token --ref-provider default --ref-source env --ref-id DISCORD_BOT_TOKEN"
      },
      {
        type: "code",
        codeLabel: "Command 3 — enable Discord",
        code: "openclaw config set channels.discord.enabled true --strict-json"
      },
      {
        type: "substep",
        title: "12. Finish setup with your Server ID and User ID",
        text: "Now tell your agent (in the browser dashboard) to finish the Discord connection. Copy this message, fill in your real IDs, and send it:"
      },
      {
        type: "code",
        codeLabel: "Send this in the dashboard chat (replace the IDs with your real numbers)",
        code: "I already set my Discord bot token in config. Please finish Discord setup with User ID [YOUR USER ID] and Server ID [YOUR SERVER ID]."
      },
      {
        type: "substep",
        title: "13. Restart the gateway",
        text: "After your agent confirms the setup, restart OpenClaw to apply everything:"
      },
      {
        type: "code",
        codeLabel: "Restart OpenClaw",
        code: "openclaw gateway restart"
      },
      {
        type: "success-looks-like",
        successText: "Go to your Discord server and send a message mentioning your bot (type @YourBotName hello). Your agent should respond. Your bot will also show as online in the member list."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm setting up Discord for OpenClaw. I'm on step [describe which step] and here's what happened: [describe the issue or paste what you see]. What should I do?"
      }
    ]
  },

  // ─── Step 8: Hatch your agent ────────────────────────────────────
  {
    id: "hatch-agent",
    number: 8,
    title: "Hatch Your Agent",
    subtitle: "Turn a generic AI into your personal assistant",
    emoji: "🪪",
    time: "20 min",
    sections: [
      {
        type: "why",
        text: "Right now your agent is smart but knows nothing about you. This step creates two files your agent reads at the start of every conversation — so it always knows who it's working with, how to talk to you, and what matters to you."
      },
      {
        type: "callout-purple",
        label: "The Dossier Method",
        text: "You'll use the Claude desktop app to write your agent's personality file — based on everything Claude already knows about you from your conversations together. Then paste it into a file on your computer. Your agent reads it every time it starts."
      },
      {
        type: "substep",
        title: "Part 1 — Generate your SOUL.md using Claude desktop",
        text: "Open the Claude desktop app. Start a new conversation. Copy the prompt below and paste the whole thing into Claude."
      },
      {
        type: "code",
        codeLabel: "Copy this prompt → paste it into Claude desktop → send it",
        code: `I'm setting up a personal AI agent on my computer called OpenClaw.
I need you to write a file called SOUL.md that defines how my agent 
should behave and what it should know about me.

Based on everything you know about me from our conversations, write 
a complete SOUL.md file that includes:

1. WHO I AM — my name, what I do, my background and work
2. HOW TO WORK WITH ME — when I'm productive, how I think, 
   what communication style works for me, what frustrates me
3. MY CURRENT PRIORITIES — what I'm actively working on, 
   what I want to achieve in the next 30-90 days
4. MY CONTEXT — important relationships, lifestyle, values
5. HOW TO TALK TO ME — tone, energy, when to be brief vs deep
6. WHAT I NEED MOST — my biggest time drains, repeated tasks,
   things I always let slip
7. RULES — things this agent should never say or do

Write it as a Markdown document with clear headers.
Make it specific to me — not generic.
This file is read by my AI agent at the start of every conversation.`
      },
      {
        type: "callout-blue",
        label: "What if Claude says it doesn't know enough about me?",
        text: "That's fine — Claude will still write a useful starting template. Fill in what you can, and improve it over time. The more you use your agent, the better your SOUL.md will become."
      },
      {
        type: "substep",
        title: "Part 2 — Save SOUL.md to your workspace",
        text: "Copy everything Claude wrote. Then go to Terminal and type this:"
      },
      {
        type: "code",
        codeLabel: "Open your SOUL.md file for editing",
        code: "nano ~/.openclaw/workspace/SOUL.md"
      },
      {
        type: "callout-blue",
        label: "What is nano?",
        text: "Nano is a simple text editor that runs inside Terminal. It looks plain but works simply — you can type and paste. The commands shown at the bottom use ^ which means the Control key on your keyboard."
      },
      {
        type: "checklist",
        items: [
          "Paste what Claude wrote — Cmd+V on Mac, Ctrl+V on Windows",
          "Press Ctrl+X to exit",
          "Press Y to save",
          "Press Enter to confirm the filename"
        ]
      },
      {
        type: "substep",
        title: "Part 3 — Create your USER.md",
        text: "This is a short fact-sheet your agent checks every session. Open it:"
      },
      {
        type: "code",
        codeLabel: "Open USER.md for editing",
        code: "nano ~/.openclaw/workspace/USER.md"
      },
      {
        type: "code",
        codeLabel: "Paste this template, fill in your details, then save (Ctrl+X → Y → Enter)",
        code: `# USER.md — Who I Am

- **Name:** [Your full name]
- **What to call me:** [First name or nickname]
- **Role:** [Your job title or what you do]
- **Business:** [What your business does in one sentence]
- **Location & Timezone:** [City, State — Timezone]

## What I'm Working On Right Now
[Your main project or focus — 2-4 sentences]

## My Top 3 Priorities This Month
1. [Most important thing]
2. [Second priority]
3. [Third priority]

## How I Work Best
[When are you productive? How do you think?]

## What I Need Help With Most
[What eats your time? What do you keep dropping?]

## What Drives Me Crazy
[What should your agent avoid doing or saying?]`
      },
      {
        type: "substep",
        title: "Part 4 — Test it",
        text: "Go to your dashboard or Discord and send this message to your agent:"
      },
      {
        type: "callout-blue",
        label: "Test message:",
        text: "\"Tell me what you know about me, how I work, and what you can help me with today.\""
      },
      {
        type: "success-looks-like",
        successText: "Your agent responds with specific details about you — your name, your work, your priorities. If it knows who you are, the hatching worked."
      },
      {
        type: "stuck-prompt",
        stuckPrompt: "I'm setting up the SOUL.md file for my OpenClaw agent. I ran 'nano ~/.openclaw/workspace/SOUL.md' in Terminal and something isn't right. Here's what I see: [describe or paste]. What should I do?"
      }
    ]
  },

  // ─── Step 9: Memory ───────────────────────────────────────────────
  {
    id: "memory",
    number: 9,
    title: "Add Long-Term Memory",
    subtitle: "So your agent remembers across every conversation",
    emoji: "🧩",
    time: "8 min",
    sections: [
      {
        type: "why",
        text: "Without memory, your agent forgets everything when a conversation ends. With Supermemory, it can recall things you told it months ago. Tell it once that your biggest client hates email — it'll remember that forever."
      },
      {
        type: "callout-blue",
        label: "What is Supermemory?",
        text: "A searchable memory bank your agent can query instantly. When you say \"remember that [important thing]\" — Supermemory stores it. Next month your agent can find and use it automatically."
      },
      {
        type: "checklist",
        items: [
          "Go to supermemory.ai in your browser",
          "Click Sign Up → create a free account",
          "Once logged in: click Settings → API Keys → Create Key",
          "Copy the key that appears and save it to a note on your phone"
        ]
      },
      {
        type: "code",
        codeLabel: "Connect Supermemory to OpenClaw — type this, press Enter",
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
        type: "text",
        text: "Setup is done. Your agent is live, connected to Discord and your dashboard. Now the most important thing is actually using it. The more you interact, the more useful it becomes."
      },
      {
        type: "heading",
        title: "Morning (2 minutes)"
      },
      {
        type: "checklist",
        items: [
          "Open Discord or your dashboard bookmark",
          "Say: \"Good morning — here's what's on my plate today: [quick summary]. What should I focus on?\"",
          "Tell it anything important that changed"
        ]
      },
      {
        type: "heading",
        title: "Things your agent handles well"
      },
      {
        type: "checklist",
        items: [
          "First drafts — emails, proposals, social posts, reports",
          "Research — summarize any topic in plain English",
          "Decision-making — describe the situation, ask for its take",
          "Memory — \"What did I tell you about [client/project]?\"",
          "Breaking down big projects into next steps",
          "Reviewing and improving writing you've already done"
        ]
      },
      {
        type: "callout-amber",
        label: "⚠️ Update your USER.md as things change",
        text: "When your priorities shift or new projects start — open USER.md and update it. Your agent reads it every session. Stale profile = less useful responses."
      },
      {
        type: "callout-green",
        label: "💡 The more context you give, the sharper the responses",
        text: "Your agent knows you from SOUL.md and USER.md. But adding context in conversation — \"This client is nervous about the timeline because they had a bad experience with contractors before\" — makes every answer more relevant and specific."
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
        label: "📌 Bookmark this page",
        text: "This is your reference card. It's always here when you need it."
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
        codeLabel: "Open the dashboard",
        code: "openclaw dashboard"
      },
      {
        type: "code",
        codeLabel: "Start your agent (if it stopped)",
        code: "openclaw gateway start"
      },
      {
        type: "code",
        codeLabel: "Restart after config changes",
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
        codeLabel: "Add or reconfigure a channel",
        code: "openclaw configure --section channels"
      },
      {
        type: "code",
        codeLabel: "Start setup over from scratch",
        code: "openclaw gateway stop && openclaw onboard"
      },
      {
        type: "heading",
        title: "Your workspace files"
      },
      {
        type: "code",
        codeLabel: "Edit your agent's personality",
        code: "nano ~/.openclaw/workspace/SOUL.md"
      },
      {
        type: "code",
        codeLabel: "Update your profile",
        code: "nano ~/.openclaw/workspace/USER.md"
      },
      {
        type: "callout-purple",
        label: "Always works:",
        text: "Copy any error. Open Claude desktop. Say: \"I'm using OpenClaw and got this: [paste]. What do I do?\" Fixes almost everything."
      }
    ]
  }
];
