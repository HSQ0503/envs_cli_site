"use client";

import { useState, useEffect, useRef } from "react";

type Line = {
  text: string;
  type: "command" | "success" | "comment" | "empty";
  delay: number;
};

const lines: Line[] = [
  { text: "$ envs init", type: "command", delay: 0 },
  { text: "\u2713 Master password set.", type: "success", delay: 800 },
  {
    text: "\u2713 Found .env \u2192 development (12 variables)",
    type: "success",
    delay: 400,
  },
  { text: "\u2713 Encrypted and stored in vault", type: "success", delay: 400 },
  { text: "", type: "empty", delay: 600 },
  { text: "$ envs push", type: "command", delay: 800 },
  {
    text: "\u2713 Pushed 12 variables (development)",
    type: "success",
    delay: 600,
  },
  { text: "\u2713 Synced \u2191", type: "success", delay: 300 },
  { text: "", type: "empty", delay: 800 },
  { text: "# On another machine...", type: "comment", delay: 400 },
  { text: "", type: "empty", delay: 300 },
  { text: "$ envs pull", type: "command", delay: 800 },
  { text: "\u2713 Synced \u2193", type: "success", delay: 600 },
  { text: "\u2713 Pulled 12 variables \u2192 .env", type: "success", delay: 400 },
];

function getLineColor(type: Line["type"]) {
  switch (type) {
    case "command":
      return "text-foreground";
    case "success":
      return "text-accent text-glow-sm";
    case "comment":
      return "text-muted italic";
    default:
      return "";
  }
}

export function TerminalAnimation() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || visibleCount >= lines.length) return;

    const delay = lines[visibleCount].delay;
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [started, visibleCount]);

  return (
    <div
      ref={ref}
      className="w-full max-w-2xl mx-auto mt-12 rounded-lg overflow-hidden gradient-border shadow-[0_0_40px_#00fff215]"
    >
      <div className="relative bg-card rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 bg-[#0c1520] border-b border-accent/10">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]/80" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]/80" />
          <div className="w-3 h-3 rounded-full bg-accent/60" />
          <span className="ml-2 text-xs text-accent/40 font-mono tracking-wider">
            vault://terminal
          </span>
        </div>
        <div className="crt bg-[#060e15] p-6 font-mono text-sm leading-relaxed text-left min-h-[280px]">
          {lines.slice(0, visibleCount).map((line, i) => (
            <div
              key={i}
              className={
                line.type === "empty" ? "h-5" : getLineColor(line.type)
              }
            >
              {line.text}
            </div>
          ))}
          {started && visibleCount < lines.length && (
            <span className="inline-block w-2 h-5 bg-accent animate-pulse shadow-[0_0_10px_#00fff260]" />
          )}
        </div>
      </div>
    </div>
  );
}
