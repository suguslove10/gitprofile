import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type Line = { kind: "in" | "out" | "hi"; text: string };

const COMMANDS: Record<string, string[]> = {
  help: ["available: whoami · kubectl get pods · terraform plan · docker ps · git log · neofetch · aws s3 ls · sudo hire sugu · clear"],
  whoami: ["suguresh — cloud & devops engineer @ social braynz, bengaluru (IST)"],
  "kubectl get pods": [
    "NAME                         READY   STATUS    RESTARTS   AGE",
    "api-gateway-7d9f8b-x2kq     1/1     Running   0          42d",
    "grafana-5c8d7f-m9pl          1/1     Running   0          42d",
    "prometheus-0                 2/2     Running   0          42d",
    "argocd-server-6b4c9-zt7w     1/1     Running   0          42d",
  ],
  "terraform plan": [
    "Refreshing state... [id=vpc-0a1b2c3d]",
    "No changes. Your infrastructure matches the configuration.",
    "Plan: 0 to add, 0 to change, 0 to destroy. ✓",
  ],
  "docker ps": [
    "CONTAINER ID   IMAGE                    STATUS        PORTS",
    "a1f3c9e2b7d4   snapbase-api:go          Up 12 days    0.0.0.0:8080->8080",
    "9b2e4f1c8a6d   snapbase-web:next14      Up 12 days    0.0.0.0:3000->3000",
    "4c7d2e9f1a3b   bullmq-worker:latest     Up 12 days",
  ],
  "git log": [
    "a3f9e21  feat: snapbase anomaly detection",
    "7c1d0b4  chore: right-size eks nodes (₹1L → ₹45k/mo)",
    "e48b2f9  feat: grafana dashboards via argocd",
    "1b5a6c3  init: terraform modules for vpc, rds, iam",
  ],
  neofetch: [
    "sugu@cloud",
    "──────────",
    "OS:      Linux / macOS / custom ROMs",
    "Shell:   bash",
    "Cloud:   AWS · GCP · Azure",
    "Uptime:  shipping since 2020",
    "Coffee:  ∞",
  ],
  "aws s3 ls": [
    "2024-11-02  sugu-terraform-state",
    "2025-01-14  sugu-artifacts",
    "2025-05-20  sugu-resume-final-final-v3",
  ],
  "sudo hire sugu": [
    "[sudo] password for recruiter: ********",
    "✓ permission granted.",
    "→ opening a line to sugugalag@gmail.com …",
  ],
};

const QUICK = ["kubectl get pods", "terraform plan", "neofetch", "sudo hire sugu"];

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "Last login: on a calm, alert-free night." },
    { kind: "out", text: "Type `help` or tap a command below." },
  ]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHist((h) => [cmd, ...h]);
    setHi(-1);
    if (cmd === "clear") return setLines([]);
    const out = COMMANDS[cmd] ?? [`command not found: ${cmd} — try \`help\``];
    setLines((l) => [...l, { kind: "in", text: cmd }]);
    out.forEach((text, i) =>
      setTimeout(() => setLines((l) => [...l, { kind: i === out.length - 1 && cmd.startsWith("sudo") ? "hi" : "out", text }]), 70 * (i + 1)),
    );
    if (cmd === "sudo hire sugu") setTimeout(() => (window.location.href = "mailto:sugugalag@gmail.com?subject=Let's%20talk"), 900);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { run(value); setValue(""); }
    if (e.key === "ArrowUp") { const n = Math.min(hi + 1, hist.length - 1); setHi(n); setValue(hist[n] ?? ""); e.preventDefault(); }
    if (e.key === "ArrowDown") { const n = Math.max(hi - 1, -1); setHi(n); setValue(n < 0 ? "" : (hist[n] ?? "")); }
  };

  return (
    <div className="overflow-hidden rounded-md bg-ink text-ink-foreground shadow-[0_40px_80px_-30px_oklch(0.16_0.01_60/0.6)]" onClick={() => input.current?.focus()}>
      <div className="flex items-center justify-between border-b border-ink-foreground/10 px-4 py-3 font-mono text-[11px] text-ink-foreground/50">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="size-2.5 rounded-full bg-ink-foreground/25" />
          <span className="size-2.5 rounded-full bg-ink-foreground/25" />
        </div>
        <span>sugu@cloud — eks:us-east-1</span>
        <span className="text-accent">● live</span>
      </div>
      <div ref={body} className="h-80 overflow-y-auto px-5 py-4 font-mono text-[12.5px] leading-relaxed">
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre ${l.kind === "in" ? "mt-2 text-ink-foreground" : l.kind === "hi" ? "text-accent" : "text-ink-foreground/60"}`}>
            {l.kind === "in" && <span className="text-primary">❯ </span>}
            {l.text}
          </div>
        ))}
        <div className="mt-2 flex items-center">
          <span className="text-primary">❯&nbsp;</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            aria-label="Terminal input"
            spellCheck={false}
            autoComplete="off"
            className="flex-1 bg-transparent text-ink-foreground caret-primary outline-hidden placeholder:text-ink-foreground/25"
            placeholder="type a command…"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-ink-foreground/10 px-4 py-3">
        {QUICK.map((q) => (
          <button key={q} onClick={() => run(q)} className="rounded-full border border-ink-foreground/15 px-3 py-1 font-mono text-[11px] text-ink-foreground/70 transition hover:-translate-y-0.5 hover:border-primary hover:text-primary">
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
