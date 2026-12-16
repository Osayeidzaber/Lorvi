"use client";
// Thin wrappers that fix LORVI's settings for the React Bits components in ./rb,
// so every page animates with the same timing and ease.
import { useEffect, useState, type ReactNode } from "react";
import SplitText from "./rb/SplitText";
import BlurText from "./rb/BlurText";
import AnimatedContent from "./rb/AnimatedContent";
import CountUp from "./rb/CountUp";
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

export function Headline({ text, className = "", align = "left" }: { text: string; className?: string; align?: "left" | "center" }) {
  const ok = useLoaded();
  // hold the space so nothing jumps while we wait for the loader
  if (!ok) return <h1 className={`invisible ${className}`}>{text}</h1>;
  return (
    <SplitText text={text} tag="h1" splitType="words" effect="rise" mask trigger="load" delay={80} duration={1}
      ease="expo.out" textAlign={align} className={className} />
  );
}

export function Intro({ text, className = "" }: { text: string; className?: string }) {
  const ok = useLoaded();
  if (!ok) return <p className={`invisible ${className}`}>{text}</p>;
  return <BlurText text={text} animateBy="words" direction="bottom" trigger="load" delay={22} stepDuration={0.32} blur={8} className={className} />;
}

export function Reveal({ children, className, delay = 0, stagger, onLoad }: { children: ReactNode; className?: string; delay?: number; stagger?: boolean; onLoad?: boolean }) {
  const ok = useLoaded();
  if (onLoad && !ok) return <div className={`opacity-0 ${className ?? ""}`}>{children}</div>;
  return (
    <AnimatedContent className={className} distance={28} duration={0.8} ease="expo.out" blur={0} delay={delay}
      stagger={stagger ? 0.08 : undefined} trigger={onLoad ? "mount" : "scroll"} threshold={0.12} once>
      {children}
    </AnimatedContent>
  );
}

export function Pull({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={className}>{children}</span>;
}

export function Stat({ to, label, decimals, suffix }: { to: number; label: string; decimals?: number; suffix?: string }) {
  return (
    <div className="min-w-0 px-2 py-7 text-center sm:px-6">
      <CountUp to={to} decimals={decimals} suffix={suffix} duration={1.6} trigger="view" mode="roll"
        className="text-title font-bold tabular-nums" />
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

export { CountUp };
