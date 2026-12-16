"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "./cart";
import { Mesh } from "./mesh";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="text-body font-semibold tracking-[0.06em]">LORVI</span>
      <span className="mt-0.5 text-[0.5rem] font-semibold tracking-[0.34em]">BANGLADESH</span>
    </span>
  );
}

/* ── Preloader: logo reveal, progress line, curtain lift. ── */
const CURTAIN_AT = 3300;
export const READY = "lorvi:ready";
declare global { interface Window { __lorviReady?: boolean } }

export function Preloader() {
  // The whole sequence is CSS that starts at first paint (server-rendered), so it
  // runs the same every load no matter when React hydrates. JS only reads where
  // the curtain animation is, to tell the page when to show, and removes the node.
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const done = () => { window.__lorviReady = true; window.dispatchEvent(new Event(READY)); };
    const el = ref.current;
    const curtain = el?.getAnimations?.().find((a) => (a as CSSAnimation).animationName === "pl-curtain");
    if (!el || !curtain || matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); setGone(true); return; }
    const elapsed = Number(curtain.currentTime ?? 0); // ms since the loader painted
    const t = setTimeout(done, Math.max(0, CURTAIN_AT - elapsed));
    curtain.finished.then(() => setGone(true)).catch(() => setGone(true));
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <div ref={ref} aria-hidden className="pl-curtain fixed inset-0 z-[60] grid place-items-center bg-[#f7f6fc]">
      <div className="pl-lift flex flex-col items-center">
        <div className="pl-logo size-40 overflow-hidden rounded-[2.25rem] shadow-iris sm:size-48">
          {/* eslint-disable-next-line @next/next/no-img-element -- must be in the first HTML, not lazy */}
          <img src="/brand/lorvi-logo.webp" alt="" width={192} height={192} fetchPriority="high" className="pl-zoom size-full object-cover" />
        </div>
        <div className="mt-8 h-0.5 w-32 overflow-hidden rounded-full bg-ink/10">
          <div className="pl-bar h-full origin-left bg-ink" />
        </div>
      </div>
      <style>{`
        .pl-logo    { animation: pl-reveal 1200ms cubic-bezier(.16,1,.3,1) 150ms both; }
        .pl-zoom    { animation: pl-zoom 2600ms cubic-bezier(.16,1,.3,1) 150ms both; }
        .pl-bar     { animation: pl-bar 2600ms cubic-bezier(.65,0,.35,1) 400ms both; }
        .pl-lift    { animation: pl-lift 700ms cubic-bezier(.7,0,.84,0) 3100ms both; }
        .pl-curtain { animation: pl-curtain 1100ms cubic-bezier(.76,0,.24,1) ${CURTAIN_AT}ms both; }
        @keyframes pl-reveal { from { clip-path: inset(100% 0 0 0 round 2.25rem); transform: translateY(20px); } to { clip-path: inset(0 round 2.25rem); transform: none; } }
        @keyframes pl-zoom { from { transform: scale(1.25); } to { transform: scale(1); } }
        @keyframes pl-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes pl-lift { to { transform: translateY(-48px); opacity: 0; } }
        @keyframes pl-curtain { from { transform: none; } to { transform: translateY(-100%); visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) { .pl-curtain { display: none; } }
      `}</style>
    </div>
  );
}

/* ── Header: a floating pill that tightens once you scroll ── */
export function Header() {
  const { lines } = useCart();
  const path = usePathname();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const prev = useRef(count);
  const [pulse, setPulse] = useState(0);
  const [tight, setTight] = useState(false);
  useEffect(() => { if (count > prev.current) setPulse((k) => k + 1); prev.current = count; }, [count]);
  useEffect(() => {
    // only the home hero gets the see-through header; everywhere else it stays solid
    const on = () => setTight(scrollY > 24 || location.pathname !== "/");
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [path]);
  const links = [["/#drop", "Shop"], ["/#how", "How it works"], ["/#track", "Shipments"]];
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 md:border-0 md:px-3 md:pt-3 ${tight ? "border-ink/10 bg-white md:bg-transparent" : "border-transparent bg-transparent"}`}>
      {/* phones: a plain solid bar. md+: the floating pill that tightens on scroll */}
      <div className={`mx-auto flex h-14 w-full items-center justify-between px-4 md:h-auto md:rounded-full md:transition-[max-width,padding,background-color,box-shadow] md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] ${tight ? "md:max-w-3xl md:bg-white md:py-1.5 md:pl-2 md:pr-1.5 md:shadow-iris-sm md:ring-1 md:ring-ink/5" : "md:max-w-6xl md:py-3 md:pl-2 md:pr-2"}`}>
        <Link href="/" aria-label="LORVI home" className="flex items-center gap-2.5 rounded-full pr-2">
          <Image src="/brand/lorvi-logo.webp" alt="" width={36} height={36} className="size-8 rounded-full ring-1 ring-ink/10 md:size-9" />
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-1 text-small font-medium md:flex">
          {links.map(([h, l]) => (
            <Link key={h} href={h} className="rounded-full px-3.5 py-2 text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink">{l}</Link>
          ))}
        </nav>
        <Link key={pulse} href="/cart" aria-label={`Bag, ${count} items`}
          className={`press ${pulse ? "bag-pulse " : ""}flex items-center gap-2 whitespace-nowrap rounded-full bg-ink py-2 pl-3.5 pr-2 text-small font-medium text-white hover:bg-iris-deep ${path === "/cart" ? "ring-2 ring-iris/40" : ""}`}>
          Bag
          <span className="grid min-w-6 place-items-center rounded-full bg-white/15 px-1.5 py-0.5 tabular-nums">{count}</span>
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="lorvi-wash mt-28">
      <Mesh />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-10 pt-14 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10 md:pt-16">
        <div>
          <p className="max-w-[12ch] text-title font-bold">Pre-order the next drop.</p>
          <a href="https://www.instagram.com/lorvi.bd/" className="press mt-6 inline-block whitespace-nowrap rounded-full bg-ink px-6 py-3 text-small font-medium text-white hover:bg-iris-deep">Follow @lorvi.bd</a>
        </div>
        <div className="text-small">
          <h3 className="font-semibold">Talk to us</h3>
          <ul className="mt-3 space-y-2 text-ink/70">
            <li><a className="hover:text-iris-deep" href="https://wa.me/8801841749159">WhatsApp · 01841749159</a></li>
            <li><a className="hover:text-iris-deep" href="https://www.instagram.com/lorvi.bd/">Instagram · @lorvi.bd</a></li>
            <li><a className="hover:text-iris-deep" href="https://facebook.com/LORVI.BD">Facebook · LORVI.BD</a></li>
          </ul>
        </div>
        <div className="text-small">
          <h3 className="font-semibold">Store policy</h3>
          <p className="mt-3 text-ink/70">No bargain · No cancellation · No return · No refund. Worldwide shipping from Bangladesh.</p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 border-t border-ink/10 px-5 py-6 text-small text-ink/55 sm:flex-row sm:items-center sm:justify-between">
        <Wordmark />
        <span>© 2026 LORVI Bangladesh</span>
      </div>
    </footer>
  );
}
