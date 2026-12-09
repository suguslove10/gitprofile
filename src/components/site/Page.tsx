import { useEffect, useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { Cursor } from "./Cursor";
import { Terminal } from "./Terminal";
import { certs, journey, links, projects, stack } from "./data";
import { istTime, useClock, useMagnetic, useReveal } from "./hooks";

const WORDS = ["sleeps through", "survives", "laughs at", "ignores"];

function Preloader({ done }: { done: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v >= 100 ? 100 : v + Math.ceil((100 - v) / 7))), 45);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      className={`fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-6 text-ink-foreground transition-transform duration-[1100ms] ease-[cubic-bezier(.8,0,.1,1)] md:p-10 ${done ? "-translate-y-full" : ""}`}
    >
      <div className="flex justify-between font-mono text-xs text-ink-foreground/50">
        <span>booting sugu.cloud</span>
        <span>terraform apply -auto-approve</span>
      </div>
      <div className="flex items-end justify-between">
        <div className="font-mono text-xs leading-6 text-ink-foreground/50">
          <div>✓ vpc ready</div>
          <div className={n > 40 ? "" : "opacity-0"}>✓ eks nodes healthy</div>
          <div className={n > 80 ? "text-accent" : "opacity-0"}>✓ portfolio deployed</div>
        </div>
        <div className="font-display text-[22vw] leading-[0.8] md:text-[14vw]">{n}</div>
      </div>
    </div>
  );
}

function Nav() {
  const now = useClock();
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-[oklch(0.955_0.012_85)]">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="font-display text-2xl italic" data-cursor="top">Sugu.</a>
        <nav className="hidden gap-8 font-mono text-[11px] uppercase tracking-[0.18em] md:flex">
          {["work", "stack", "shell", "journey", "contact"].map((s, i) => (
            <a key={s} href={`#${s}`} className="link-u">
              <span className="opacity-50">0{i + 1}</span> {s}
            </a>
          ))}
        </nav>
        <div className="font-mono text-[11px] tabular-nums tracking-wider">
          BLR {istTime(now)}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [w, setW] = useState(0);
  const mag = useMagnetic<HTMLAnchorElement>(0.4);
  useEffect(() => {
    const id = setInterval(() => setW((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-10 pt-28 md:px-10">
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-[1600px]">
        <div className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="relative flex size-2">
            <span className="pulse-ring absolute inset-0 rounded-full bg-primary" />
            <span className="relative size-2 rounded-full bg-primary" />
          </span>
          Suguresh — Cloud &amp; DevOps Engineer · Bengaluru
        </div>

        <h1 className="font-display text-[15vw] leading-[0.86] tracking-[-0.02em] md:text-[10.5vw]">
          <span className="line-mask"><span>Infrastructure</span></span>
          <span className="line-mask"><span style={{ transitionDelay: ".1s" }}>
            that{" "}
            <span className="relative inline-grid italic text-primary">
              {WORDS.map((word, i) => (
                <span
                  key={word}
                  className={`col-start-1 row-start-1 whitespace-nowrap transition-all ease-[cubic-bezier(.2,.8,.1,1)] ${i === w ? "translate-y-0 opacity-100 blur-0 delay-200 duration-700" : "-translate-y-[35%] opacity-0 blur-sm duration-300"}`}
                >
                  {word}
                </span>
              ))}
            </span>
          </span></span>
          <span className="line-mask"><span style={{ transitionDelay: ".2s" }}>
            3<span className="font-mono text-[0.5em] align-[0.35em]">:</span>00 AM.
          </span></span>
        </h1>

        <div className="mt-12 grid gap-8 border-t border-border pt-6 md:grid-cols-12">
          <p className="max-w-md text-lg leading-snug text-muted-foreground md:col-span-5">
            1.5 years running AWS, Kubernetes and Docker in production — currently the person on call for a live fintech platform.
          </p>
          <div className="flex gap-10 font-mono text-xs md:col-span-4">
            <div><div className="font-display text-5xl">−55<span className="text-primary">%</span></div><div className="mt-1 uppercase tracking-widest text-muted-foreground">aws spend</div></div>
            <div><div className="font-display text-5xl">5<span className="text-primary">m</span></div><div className="mt-1 uppercase tracking-widest text-muted-foreground">deploys</div></div>
            <div><div className="font-display text-5xl">1.5<span className="text-primary">y</span></div><div className="mt-1 uppercase tracking-widest text-muted-foreground">in production</div></div>
          </div>
          <div className="flex items-end justify-start md:col-span-3 md:justify-end">
            <a ref={mag} href="#work" data-cursor="scroll" className="group relative flex size-32 items-center justify-center">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0">
                <defs><path id="c" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" /></defs>
                <text className="fill-foreground font-mono text-[8.4px] uppercase tracking-[0.3em]">
                  <textPath href="#c">open to work · open to work · </textPath>
                </text>
              </svg>
              <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:scale-110 group-hover:rotate-45">
                <ArrowUpRight className="size-6 rotate-90" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["AWS", "Kubernetes", "Terraform", "ArgoCD", "Prometheus", "Grafana", "Docker", "GitHub Actions", "Docker Swarm", "Dokploy", "Go", "Next.js", "Loki"];
  const row = [...items, ...items];
  return (
    <div className="marquee-wrap -rotate-1 overflow-hidden border-y border-ink bg-ink py-5 text-ink-foreground">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-4xl italic md:text-6xl">
            {t}
            <span className="text-2xl not-italic text-primary">✺</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ no, title, note }: { no: string; title: string; note: string }) {
  return (
    <div className="reveal mb-14 grid gap-4 border-b border-border pb-6 md:grid-cols-12">
      <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary md:col-span-2">({no})</div>
      <h2 className="font-display text-6xl leading-none md:col-span-6 md:text-8xl">{title}</h2>
      <p className="max-w-xs self-end text-sm text-muted-foreground md:col-span-4 md:justify-self-end">{note}</p>
    </div>
  );
}

function About() {
  return (
    <section className="px-5 py-32 md:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-12">
        <div className="reveal font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground md:col-span-3">
          <div>(about)</div>
          <div className="mt-6 normal-case tracking-normal leading-6">
            Currently at Social Braynz.<br />Shipped SnapBase, solo.
          </div>
        </div>
        <p className="reveal font-display text-4xl leading-[1.08] md:col-span-9 md:text-6xl">
          I'm Sugu. I believe great infrastructure is{" "}
          <em className="text-primary">invisible</em> — it just works. I own production for a live
          financial platform, cut AWS bills in half, and ship my own SaaS on the side. One rule:{" "}
          <span className="relative whitespace-nowrap">
            automate it once, trust it always.
            <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" preserveAspectRatio="none">
              <path d="M2 14 C 80 4, 200 4, 298 12" fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </p>
      </div>
    </section>
  );
}

function Work() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="work" className="px-5 py-24 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <SectionHead no="01" title="Selected work" note="Real problems, real infrastructure, measured outcomes. Hover or tap a row." />
        <ul>
          {projects.map((p, i) => {
            const isOpen = open === i;
            return (
              <li key={p.no} className="reveal border-b border-border" onMouseEnter={() => setOpen(i)}>
                <button onClick={() => setOpen(i)} data-cursor="open" className="group grid w-full grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-4 py-7 text-left md:grid-cols-[6rem_minmax(0,1fr)_12rem_3rem]">
                  <span className="font-mono text-xs text-muted-foreground">{p.no}</span>
                  <span className={`font-display text-4xl leading-none transition-all duration-500 md:text-7xl ${isOpen ? "translate-x-4 italic text-primary" : "group-hover:translate-x-2"}`}>{p.title}</span>
                  <span className="hidden font-mono text-xs uppercase tracking-widest text-muted-foreground md:block">{p.kind}</span>
                  <ArrowUpRight className={`size-6 justify-self-end transition-transform duration-500 ${isOpen ? "rotate-90 text-primary" : ""}`} />
                </button>
                <div className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-10 md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)]">
                      <span />
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-primary">Problem</p>
                        <p className="mt-2 text-lg">{p.problem}</p>
                        <p className="mt-5 text-muted-foreground">{p.body}</p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {p.tags.map((t) => <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[11px]">{t}</span>)}
                        </div>
                        <div className="mt-6 flex flex-wrap gap-6">
                        {p.repo && (
                          <a href={p.repo} target="_blank" rel="noreferrer" data-cursor="code" className="link-u inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest">
                            view code on github <ArrowUpRight className="size-3" />
                          </a>
                        )}
                        {p.href && (
                          <a href={p.href} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest">
                            see it live <ArrowUpRight className="size-3" />
                          </a>
                        )}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-px self-start overflow-hidden rounded-md bg-border">
                        {p.metrics.map(([v, l]) => (
                          <div key={l} className="bg-card p-5">
                            <div className="font-display text-4xl">{v}</div>
                            <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Flow() {
  const rows = [
    { name: "Delivery", nodes: ["git push", "Actions", "ECR", "ArgoCD", "EKS"] },
    { name: "Swarm", nodes: ["Next.js", "Amplify", "Dokploy", "Swarm", "Mongo / Redis"] },
    { name: "Watch", nodes: ["Metrics", "Prometheus", "Loki", "Grafana", "Gatus"] },
  ];
  return (
    <section className="bg-ink px-5 py-28 text-ink-foreground md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="reveal mb-14 grid gap-4 md:grid-cols-12">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary md:col-span-2">(02)</div>
          <h2 className="font-display text-6xl leading-none md:col-span-7 md:text-8xl">How it all <em>connects</em></h2>
          <p className="max-w-xs self-end text-sm text-ink-foreground/60 md:col-span-3">The patterns I build and operate every day — packets moving left to right.</p>
        </div>
        <div className="space-y-6">
          {rows.map((r, ri) => (
            <div key={r.name} className="reveal grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-4 md:grid-cols-[8rem_minmax(0,1fr)]" style={{ transitionDelay: `${ri * 0.1}s` }}>
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-foreground/50">{r.name}</span>
              <div className="relative flex items-center justify-between gap-2">
                <svg className="absolute inset-x-0 top-1/2 h-2 w-full -translate-y-1/2" preserveAspectRatio="none" viewBox="0 0 100 2">
                  <line x1="0" y1="1" x2="100" y2="1" stroke="var(--primary)" strokeWidth="0.6" className="flow" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.5 }} />
                </svg>
                {r.nodes.map((n) => (
                  <span key={n} className="relative z-10 rounded-full border border-ink-foreground/20 bg-ink px-3 py-2 font-mono text-[11px] transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground md:px-5 md:text-sm">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stack() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section id="stack" className="px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <SectionHead no="03" title="Toolbox" note="What I reach for to build, ship and watch infrastructure." />
        <div className="reveal grid gap-px overflow-hidden rounded-md bg-border md:grid-cols-3">
          {stack.map((g) => (
            <div
              key={g.group}
              onMouseEnter={() => setHover(g.group)}
              onMouseLeave={() => setHover(null)}
              className={`bg-background p-8 transition-all duration-500 ${hover && hover !== g.group ? "opacity-40" : ""} ${hover === g.group ? "bg-card" : ""}`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-3xl">{g.group}</h3>
                <span className="font-mono text-xs text-muted-foreground">{String(g.items.length).padStart(2, "0")}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                {g.items.map((t, i) => (
                  <span key={t} className={`font-mono text-sm transition-all duration-500 ${hover === g.group ? "text-primary" : ""}`} style={{ transitionDelay: `${i * 30}ms` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shell() {
  return (
    <section id="shell" className="px-5 py-28 md:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
        <div className="reveal md:col-span-5">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">(04)</div>
          <h2 className="mt-4 font-display text-6xl leading-none md:text-8xl">Go on,<br /><em>poke around.</em></h2>
          <p className="mt-6 max-w-sm text-muted-foreground">
            A tiny playground shell. Try <code className="font-mono text-foreground">kubectl get pods</code>, or if you're hiring,{" "}
            <code className="font-mono text-primary">sudo hire sugu</code>.
          </p>
        </div>
        <div className="reveal md:col-span-7"><Terminal /></div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="px-5 py-28 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <SectionHead no="05" title="The log" note="Where I've been shipping, newest first." />
        <ol>
          {journey.map((j) => (
            <li key={j.role} className="reveal group grid gap-4 border-b border-border py-10 md:grid-cols-12">
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground md:col-span-3">{j.when}</div>
              <div className="md:col-span-5">
                <h3 className="font-display text-4xl leading-none transition-colors duration-300 group-hover:text-primary md:text-5xl">{j.role}</h3>
                <div className="mt-2 text-muted-foreground">{j.org} · {j.place}</div>
              </div>
              <ul className="space-y-2 text-sm md:col-span-4">
                {j.points.map((pt) => (
                  <li key={pt} className="flex gap-3"><span className="text-primary">→</span>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-24 grid gap-4 md:grid-cols-4">
          {certs.map((c, i) => (
            <div key={c.name} className="reveal group relative overflow-hidden rounded-md border border-border p-6 transition-all duration-500 hover:-translate-y-1 hover:border-foreground" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:scale-y-100" />
              <div className="relative transition-colors duration-500 group-hover:text-ink-foreground">
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground group-hover:text-ink-foreground/60">
                  <span>cert/{String(i + 1).padStart(2, "0")}</span><span className="text-primary">✓ verified</span>
                </div>
                <div className="mt-10 font-display text-2xl leading-tight">{c.name}</div>
                <div className="mt-2 text-sm opacity-70">{c.by}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const mag = useMagnetic<HTMLButtonElement>(0.2);
  const now = useClock();
  const copy = async () => {
    await navigator.clipboard?.writeText(links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section id="contact" className="relative overflow-hidden bg-primary px-5 pb-8 pt-28 text-primary-foreground md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="reveal font-mono text-xs uppercase tracking-[0.2em]">(06) — let's build something reliable</div>
        <h2 className="reveal mt-6 font-display text-[18vw] leading-[0.82] md:text-[12vw]">
          Say <em>hello.</em>
        </h2>
        <div className="reveal mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <button ref={mag} onClick={copy} data-cursor={copied ? "copied" : "copy"} className="group flex items-center gap-4 text-left">
            <span className="font-display text-3xl md:text-6xl link-u">{links.email}</span>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary-foreground/40 transition group-hover:bg-primary-foreground group-hover:text-primary">
              {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
            </span>
          </button>
          <div className="flex gap-3">
            {[["GitHub", links.github], ["LinkedIn", links.linkedin], ["Résumé", links.resume]].map(([l, h]) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-full border border-primary-foreground/40 px-5 py-3 font-mono text-xs uppercase tracking-widest transition duration-300 hover:-translate-y-1 hover:bg-ink hover:border-ink hover:text-ink-foreground">
                {l}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-28 flex flex-col justify-between gap-2 border-t border-primary-foreground/30 pt-6 font-mono text-[11px] uppercase tracking-widest md:flex-row">
          <span>© {now ? now.getFullYear() : ""} Suguresh</span>
          <span>Replies within 24h · Remote / Hybrid / Bengaluru</span>
          <span className="tabular-nums">Local time {istTime(now)} IST</span>
        </div>
      </div>
    </section>
  );
}

export function Page() {
  const [loaded, setLoaded] = useState(false);
  const ref = useReveal<HTMLDivElement>();
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div ref={ref} className={`grain ${loaded ? "ready" : ""}`}>
      <Preloader done={loaded} />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Flow />
        <Stack />
        <Shell />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}
