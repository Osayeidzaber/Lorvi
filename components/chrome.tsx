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

/* ── Preloader: the logo on its own gradient, then wipes up. Once per visit. ── */
export const READY = "lorvi:ready";
declare global { interface Window { __lorviReady?: boolean } }

export function Preloader() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  useEffect(() => {
    const done = () => { window.__lorviReady = true; window.dispatchEvent(new Event(READY)); };
    if (sessionStorage.getItem("lorvi-seen") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone"); done(); return;
    }
    const a = setTimeout(() => { setPhase("out"); done(); sessionStorage.setItem("lorvi-seen", "1"); }, 2400);
    const b = setTimeout(() => setPhase("gone"), 3450);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (phase === "gone") return null;
  const out = phase === "out";
  return (
    <div aria-hidden className={`fixed inset-0 z-[60] grid place-items-center bg-[#f7f6fc] ${out ? "pl-curtain" : ""}`}>
      <div className={`flex flex-col items-center ${out ? "pl-lift" : ""}`}>
        <div className="pl-logo size-40 overflow-hidden rounded-[2.25rem] shadow-iris sm:size-48">
          <Image src="/brand/lorvi-logo.webp" alt="" width={192} height={192} priority className="pl-zoom size-full object-cover" />
        </div>
        <div className="mt-8 h-0.5 w-28 overflow-hidden rounded-full bg-ink/10">
          <div className="pl-bar h-full origin-left bg-ink" />
        </div>
      </div>
      <style>{`
        .pl-logo { animation: pl-reveal 1000ms cubic-bezier(.16,1,.3,1) both; }
        .pl-zoom { animation: pl-zoom 2000ms cubic-bezier(.16,1,.3,1) both; }
        .pl-bar  { animation: pl-bar 2100ms cubic-bezier(.65,0,.35,1) 200ms both; }
        .pl-lift { animation: pl-lift 800ms cubic-bezier(.7,0,.84,0) both; }
        .pl-curtain { animation: pl-curtain 1000ms cubic-bezier(.76,0,.24,1) both; }
        @keyframes pl-reveal { from { clip-path: inset(100% 0 0 0 round 2.25rem); transform: translateY(16px); } to { clip-path: inset(0 round 2.25rem); transform: none; } }
        @keyframes pl-zoom { from { transform: scale(1.25); } to { transform: scale(1); } }
        @keyframes pl-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes pl-lift { to { transform: translateY(-40px); opacity: 0; } }
        @keyframes pl-curtain { to { transform: translateY(-100%); } }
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
    const on = () => setTight(scrollY > 24);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const links = [["/#drop", "Shop"], ["/#how", "How it works"], ["/#track", "Shipments"]];
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3">
      <div className={`pointer-events-auto flex w-full items-center justify-between rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${tight ? "max-w-3xl bg-white/80 py-1.5 pl-2 pr-1.5 shadow-iris-sm ring-1 ring-ink/5" : "max-w-6xl bg-transparent py-3 pl-2 pr-2"}`}>
        <Link href="/" aria-label="LORVI home" className="flex items-center gap-2.5 rounded-full pr-2">
          <Image src="/brand/lorvi-logo.webp" alt="" width={36} height={36} className={`rounded-full ring-1 ring-ink/10 transition-all duration-500 ${tight ? "size-8" : "size-9"}`} />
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
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-10 pt-16 md:grid-cols-[1.4fr_1fr_1fr]">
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
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-ink/10 px-5 py-6 text-small text-ink/55">
        <Wordmark />
        <span>© 2026 LORVI Bangladesh · Demo storefront</span>
      </div>
    </footer>
  );
}
