"use client";
// Thin wrappers that fix LORVI's settings for the React Bits components in ./rb,
// so every page animates with the same timing and ease.
import { useEffect, useState, type ReactNode } from "react";
import SpotlightCard from "./rb/SpotlightCard";

/** true once the preloader has wiped away */
export function useLoaded() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (window.__lorviReady) return setOk(true);
    const on = () => setOk(true);
    addEventListener("lorvi:ready", on);
    return () => removeEventListener("lorvi:ready", on);
  }, []);
  return ok;
}

export function Headline({ text, className = "" }: { text: string; className?: string; align?: "left" | "center" }) {
  return <h1 className={className}>{text}</h1>;
}

export function Intro({ text, className = "" }: { text: string; className?: string }) {
  return <p className={className}>{text}</p>;
}

export function Reveal({ children, className }: { children: ReactNode; className?: string; delay?: number; stagger?: boolean; onLoad?: boolean }) {
  return <div className={className}>{children}</div>;
}

export function Pull({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={className}>{children}</span>;
}

export function Stat({ to, label, decimals, suffix }: { to: number; label: string; decimals?: number; suffix?: string }) {
  return (
    <div className="min-w-0 px-2 py-7 text-center sm:px-6">
      <p className="text-title font-bold tabular-nums">{to.toFixed(decimals ?? 0)}{suffix}</p>
      <p className="mt-1 text-balance text-small text-ink/60">{label}</p>
    </div>
  );
}

export function StepCard({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <SpotlightCard theme="light" spotlightColor="rgba(120, 110, 248, 0.22)" spotlightSize={340} borderGlow={0.6}
      className="h-full rounded-3xl p-7">
      <span className="lorvi-wash grid size-11 place-items-center rounded-full text-body font-semibold ring-1 ring-white"><span className="mesh" aria-hidden><i /><i /><i /><i /></span>{n}</span>
      <h3 className="mt-6 text-body font-semibold">{title}</h3>
      <p className="mt-2 text-small leading-relaxed text-ink/65">{body}</p>
    </SpotlightCard>
  );
}

