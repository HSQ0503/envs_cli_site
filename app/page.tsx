import {
  Shield,
  GitBranch,
  ArrowLeftRight,
  Layers,
  Users,
  Globe,
  Lock,
  Terminal,
  Github,
  Package,
  ChevronRight,

  Search,
  MessageSquare,
  HelpCircle,
} from "lucide-react";
import { TerminalAnimation } from "./components/TerminalAnimation";
import { CopyButton } from "./components/CopyButton";
import { FadeIn } from "./components/FadeIn";

const features = [
  {
    icon: Shield,
    title: "AES-256-GCM Encryption",
    description:
      "Military-grade encryption. Your password never touches disk. Zero-knowledge architecture.",
  },
  {
    icon: GitBranch,
    title: "Git Sync",
    description:
      "Syncs via private Git repo. Works with GitHub, GitLab, Bitbucket. No server needed.",
  },
  {
    icon: ArrowLeftRight,
    title: "Smart Diff",
    description:
      "envs diff shows what\u2019s missing, what\u2019s different, what\u2019s out of sync. Debug in seconds.",
  },
  {
    icon: Layers,
    title: "Multi-Environment",
    description:
      "Handles .env, .env.production, .env.staging automatically. Maps files to environments.",
  },
  {
    icon: Users,
    title: "Team Ready",
    description:
      "Share access via Git repo collaborators. Each person uses their own master password.",
  },
  {
    icon: Globe,
    title: "Works Everywhere",
    description:
      "Windows, macOS, Linux. Any project. Any framework. Just needs Node.js.",
  },
];

const commands = [
  { cmd: "envs init", desc: "Initialize vault for current project" },
  { cmd: "envs push", desc: "Encrypt and push env files to vault" },
  { cmd: "envs pull", desc: "Pull and decrypt env files from vault" },
  {
    cmd: "envs diff",
    desc: "Compare local vs vault (--reveal for plaintext)",
  },
  { cmd: "envs list", desc: "List all vaulted projects" },
  { cmd: "envs env list", desc: "Show environment mappings" },
  { cmd: "envs env add <name>", desc: "Add new environment" },
  { cmd: "envs sync", desc: "Enable or run remote sync" },
  { cmd: "envs sync status", desc: "Check sync state" },
  { cmd: "envs sync disable", desc: "Turn off auto-sync" },
];

const securityPoints = [
  "Zero-knowledge: server/Git never sees plaintext",
  "AES-256-GCM with PBKDF2 (SHA-512, 100k iterations)",
  "Unique IV per encryption",
  "Auth cache expires after 24 hours",
  ".env files auto-added to .gitignore",
  "Open source \u2014 audit the code yourself",
];

const quickstartCode = `# Install
npm install -g envs-cli

# Initialize in your project
cd my-project
envs init

# Push to vault
envs push

# Enable remote sync (optional)
envs sync

# On another machine
envs pull`;

const problemCards = [
  {
    icon: Search,
    label: "BREACH_DETECTED",
    text: "Clone a repo. Spend 30 minutes hunting for API keys.",
  },
  {
    icon: MessageSquare,
    label: "INSECURE_CHANNEL",
    text: "Share .env files over Slack DMs. Hope nobody screenshots it.",
  },
  {
    icon: HelpCircle,
    label: "CONFIG_CHAOS",
    text: ".env.local? .env.production? .env.development.local? Which one?",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen vault-grid relative">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden hero-mesh">
        <div className="absolute inset-0 scanlines pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="inline-block mb-6 font-mono text-xs tracking-[0.3em] uppercase text-accent/70 border border-accent/20 px-4 py-1.5 rounded-sm bg-accent/5">
            [ envs-cli // encrypted vault ]
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-heading text-glow">
            Stop losing your{" "}
            <span className="text-accent animate-flicker">.env</span> files.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted max-w-2xl mx-auto">
            Encrypted vault. Git sync. One command.
          </p>

          <div className="mt-10 inline-flex items-center gap-3 bg-card/80 backdrop-blur-sm border border-accent/20 rounded-md px-5 py-3.5 font-mono text-sm glow-border animate-glow-pulse">
            <span className="text-accent">$</span>
            <span className="text-foreground">npm install -g envs-cli</span>
            <CopyButton text="npm install -g envs-cli" />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#quickstart"
              className="group inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-[#050a0e] font-bold px-6 py-3 rounded-md transition-all hover:shadow-[0_0_30px_#00fff240] cursor-pointer"
            >
              Get Started
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://github.com/HSQ0503/envs-cli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-card-border hover:border-accent/40 text-foreground px-6 py-3 rounded-md transition-all hover:shadow-[0_0_20px_#00fff215] cursor-pointer"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </a>
          </div>

          <TerminalAnimation />
        </div>
      </section>

      {/* Problem */}
      <FadeIn>
        <section className="py-24 px-6 section-glow-top">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-heading mb-2 text-glow-sm font-mono">
              {"// "}Sound familiar?
            </h2>
            <p className="text-muted text-center mb-16 text-lg">
              Every developer has been here.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {problemCards.map((card, i) => (
                <div
                  key={i}
                  className="vault-bracket relative group bg-card/80 backdrop-blur-sm border border-warn/20 rounded-lg p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_#ff9f1c15] hover:border-warn/40"
                >
                  <div className="vault-bracket-inner absolute inset-0 rounded-lg" />
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-warn/10 border border-warn/20 mb-4">
                      <card.icon className="w-5 h-5 text-warn" />
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-warn/60 uppercase mb-3">
                      [{card.label}]
                    </div>
                    <p className="text-muted leading-relaxed">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* How It Works */}
      <FadeIn>
        <section className="py-24 px-6 section-glow-top">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-heading mb-4 text-glow-sm">
              How it works
            </h2>
            <p className="text-muted text-center mb-16 text-lg">
              Three commands. That&apos;s it.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Connecting lines (desktop) */}
              <div className="hidden md:block absolute top-6 left-[calc(33.33%+0.5rem)] right-[calc(33.33%+0.5rem)] h-px border-t border-dashed border-accent/30" style={{boxShadow: '0 0 8px #00fff220'}} />

              {[
                {
                  step: 1,
                  cmd: "envs init",
                  desc: "Scans your .env files, encrypts them with AES-256-GCM, stores in a local vault.",
                },
                {
                  step: 2,
                  cmd: "envs push",
                  desc: "Pushes encrypted vault to a private Git repo. Your secrets never leave the encryption envelope.",
                },
                {
                  step: 3,
                  cmd: "envs pull",
                  desc: "On any machine, one command restores all your env files. Merge or overwrite \u2014 you choose.",
                },
              ].map((item) => (
                <div key={item.step} className="relative">
                  {/* Vertical connector (mobile) */}
                  {item.step < 3 && (
                    <div className="md:hidden absolute left-[18px] top-[44px] bottom-[-32px] w-px border-l border-dashed border-accent/30" style={{boxShadow: '0 0 8px #00fff220'}} />
                  )}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="relative z-10 flex items-center justify-center w-9 h-9 rounded-md bg-accent/10 border border-accent/30 text-accent text-sm font-bold font-mono shadow-[0_0_15px_#00fff220]">
                      {item.step}
                    </span>
                    <code className="font-mono text-accent text-sm bg-accent/10 border border-accent/20 px-3 py-1 rounded-sm">
                      {item.cmd}
                    </code>
                  </div>
                  <p className="text-muted leading-relaxed pl-12 md:pl-0">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Features */}
      <FadeIn>
        <section className="py-24 px-6 section-glow-top">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-heading mb-16 text-glow-sm">
              Everything you need
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group bg-card/80 backdrop-blur-sm border border-card-border rounded-lg p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_0_30px_#00fff210] hover:-translate-y-0.5"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-accent/10 border border-accent/20 mb-4 transition-all group-hover:shadow-[0_0_15px_#00fff225]">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-heading font-semibold mb-2 font-mono text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Quick Start */}
      <FadeIn>
        <section id="quickstart" className="py-24 px-6 scroll-mt-8 section-glow-top">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-heading mb-4 text-glow-sm">
              Quick Start
            </h2>
            <p className="text-muted text-center mb-12 text-lg">
              Up and running in 60 seconds.
            </p>
            <div className="gradient-border rounded-xl overflow-hidden">
              <div className="relative bg-card rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-[#0c1520] border-b border-accent/10">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-accent/50" />
                    <span className="text-xs text-accent/50 font-mono">bash</span>
                  </div>
                  <CopyButton text={quickstartCode} />
                </div>
                <pre className="p-6 font-mono text-sm leading-relaxed overflow-x-auto crt">
                  <code>
                    {quickstartCode.split("\n").map((line, i) => (
                      <div
                        key={i}
                        className={
                          line.startsWith("#")
                            ? "text-muted"
                            : line
                              ? "text-foreground"
                              : "h-5"
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Command Reference */}
      <FadeIn>
        <section className="py-24 px-6 section-glow-top">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-heading mb-12 text-glow-sm">
              Commands
            </h2>
            <div className="bg-card/80 backdrop-blur-sm border border-card-border rounded-xl overflow-hidden glow-border">
              {commands.map((cmd, i) => (
                <div
                  key={cmd.cmd}
                  className={`flex flex-col sm:flex-row sm:items-center gap-2 px-6 py-4 transition-colors hover:bg-accent/5 ${
                    i !== commands.length - 1
                      ? "border-b border-card-border"
                      : ""
                  }`}
                >
                  <code className="font-mono text-accent text-sm whitespace-nowrap text-glow-sm">
                    {cmd.cmd}
                  </code>
                  <span className="hidden sm:inline text-card-border">&mdash;</span>
                  <span className="text-muted text-sm">{cmd.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Architecture */}
      <FadeIn>
        <section className="py-24 px-6 section-glow-top">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-heading mb-4 text-glow-sm">
              How it flows
            </h2>
            <p className="text-muted text-center mb-16 text-lg">
              Your secrets stay encrypted end-to-end.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0">
              {/* Your Machine */}
              <div className="bg-card/80 backdrop-blur-sm border border-card-border rounded-lg p-6 w-full md:w-auto md:min-w-[200px] text-center glow-border glow-border-hover transition-all duration-300">
                <Terminal className="w-5 h-5 text-accent mx-auto mb-3" />
                <h4 className="text-heading font-semibold text-sm mb-2 font-mono">
                  Your Machine
                </h4>
                <div className="font-mono text-xs text-muted space-y-1">
                  <div>.env</div>
                  <div>.env.production</div>
                </div>
              </div>

              {/* Data stream arrow */}
              <div className="flex flex-col items-center gap-1 shrink-0 px-4">
                <div className="hidden md:block w-20 data-line rounded-none" />
                <div className="font-mono text-[10px] tracking-wider text-accent/60 uppercase">
                  <span className="hidden md:inline">push / pull</span>
                  <span className="md:hidden">&darr; push &middot; &uarr; pull</span>
                </div>
                <div className="hidden md:block w-20 data-line rounded-none" />
              </div>

              {/* Vault */}
              <div className="vault-bracket relative bg-card/80 backdrop-blur-sm border border-accent/30 rounded-lg p-6 w-full md:w-auto md:min-w-[200px] text-center shadow-[0_0_40px_#00fff215,inset_0_0_30px_#00fff208] transition-all duration-300 hover:shadow-[0_0_60px_#00fff225,inset_0_0_40px_#00fff210]">
                <div className="vault-bracket-inner absolute inset-0 rounded-lg" />
                <div className="relative z-10">
                  <Lock className="w-5 h-5 text-accent mx-auto mb-3" />
                  <h4 className="text-accent font-bold text-sm mb-2 font-mono text-glow-sm">
                    Private Git Repo
                  </h4>
                  <div className="font-mono text-xs text-muted space-y-1">
                    <div>encrypted</div>
                    <div>blobs only</div>
                  </div>
                </div>
              </div>

              {/* Data stream arrow */}
              <div className="flex flex-col items-center gap-1 shrink-0 px-4">
                <div className="hidden md:block w-20 data-line rounded-none" />
                <div className="font-mono text-[10px] tracking-wider text-accent/60 uppercase">
                  <span className="hidden md:inline">pull / push</span>
                  <span className="md:hidden">&uarr; pull &middot; &darr; push</span>
                </div>
                <div className="hidden md:block w-20 data-line rounded-none" />
              </div>

              {/* Another Machine */}
              <div className="bg-card/80 backdrop-blur-sm border border-card-border rounded-lg p-6 w-full md:w-auto md:min-w-[200px] text-center glow-border glow-border-hover transition-all duration-300">
                <Terminal className="w-5 h-5 text-accent mx-auto mb-3" />
                <h4 className="text-heading font-semibold text-sm mb-2 font-mono">
                  Another Machine
                </h4>
                <div className="font-mono text-xs text-muted space-y-1">
                  <div>.env</div>
                  <div>.env.production</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Security */}
      <FadeIn>
        <section className="py-24 px-6 section-glow-top">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-heading mb-4 text-glow-sm font-mono">
              Security first
            </h2>
            <p className="text-muted text-center mb-12 text-lg">
              Built for paranoid developers.
            </p>
            <div className="vault-bracket relative bg-card/80 backdrop-blur-sm border border-accent/20 rounded-xl p-8 shadow-[0_0_40px_#00fff210,inset_0_0_40px_#00fff205]">
              <div className="vault-bracket-inner absolute inset-0 rounded-xl" />
              <div className="relative z-10 flex items-center gap-2 mb-6 font-mono text-xs text-accent/60 tracking-[0.2em] uppercase">
                <Lock className="w-3.5 h-3.5" />
                vault_security_manifest
              </div>
              <div className="relative z-10 space-y-4">
                {securityPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-3 group">
                    <Shield className="w-4 h-4 text-accent mt-0.5 shrink-0 transition-all group-hover:drop-shadow-[0_0_8px_#00fff260]" />
                    <span className="text-muted text-sm leading-relaxed group-hover:text-foreground transition-colors">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Footer */}
      <footer className="relative py-12 px-6 section-glow-top">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-mono font-bold text-accent text-glow-sm">
              envs-cli
            </span>
            <span className="text-muted text-sm">
              Built by{" "}
              <a
                href="https://github.com/HSQ0503"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-accent transition-colors"
              >
                Shouqi Han
              </a>
            </span>
            <span className="text-muted text-xs">MIT License</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/HSQ0503/envs-cli"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted hover:text-accent transition-colors text-sm cursor-pointer"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/envs-cli"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted hover:text-accent transition-colors text-sm cursor-pointer"
            >
              <Package className="w-4 h-4" />
              npm
            </a>
          </div>

          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://img.shields.io/github/stars/HSQ0503/envs-cli"
              alt="GitHub stars"
              className="h-5"
            />
          </div>
        </div>
      </footer>
    </main>
  );
}
