"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Product, taka, ADVANCE } from "@/lib/products";
import { useCart } from "./cart";

const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const spring = { type: "spring", stiffness: 420, damping: 36 } as const;

export function PreorderForm({ p }: { p: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState(p.sizes?.[0]);
  const [agree, setAgree] = useState(false);
  const [added, setAdded] = useState(false);

  if (p.status === "closed")
    return (
      <div className="mt-8 rounded-3xl bg-mist p-5 text-small text-ink/70">
        This batch is already on its way. <a href="https://www.instagram.com/lorvi.bd/" className="font-semibold text-iris-deep underline underline-offset-4">Follow @lorvi.bd</a> to catch the next drop.
      </div>
    );

  return (
    <form className="mt-8" onSubmit={(e) => { e.preventDefault(); add({ slug: p.slug, size, qty: 1 }); setAdded(true); }}>
      {p.sizes && (
        <fieldset>
          <legend className="text-small font-semibold">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <label key={s} className={`press relative cursor-pointer rounded-full px-5 py-2.5 text-small font-semibold ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-iris ${size === s ? "text-white ring-ink" : "ring-ink/15 hover:ring-ink/40"}`}>
                {size === s && <motion.span layoutId={`size-${p.slug}`} transition={spring} className="absolute inset-0 rounded-full bg-ink" />}
                <input type="radio" name="size" value={s} checked={size === s} onChange={() => { setSize(s); setAdded(false); }} className="sr-only" />
                <span className="relative whitespace-nowrap">{s}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="mt-6 flex cursor-pointer gap-3 rounded-2xl bg-mist p-4 text-small text-ink/75">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-iris" />
        <span>I understand there&rsquo;s no cancellation, return or refund on pre-orders.</span>
      </label>

      {/* sticks to the bottom on phones; grows into its own confirmation */}
      <div className={`sticky bottom-3 z-10 mt-5 overflow-hidden rounded-[1.75rem] transition-[background-color,box-shadow] duration-300 ${ease} ${added ? "bg-white shadow-iris ring-1 ring-ink/5" : ""}`}>
        <button disabled={!agree} className={`press flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-4 text-small font-semibold text-white shadow-iris-sm disabled:cursor-not-allowed disabled:bg-ink/25 disabled:shadow-none ${added ? "bg-iris-deep" : "bg-ink hover:bg-iris-deep"}`}>
          <span className="relative size-4 shrink-0" aria-hidden>
            <svg viewBox="0 0 16 16" className={`absolute inset-0 transition-[opacity,filter,transform] duration-300 ${ease} ${added ? "scale-50 opacity-0 blur-[3px]" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 5h10l-1 9H4L3 5Z" /><path d="M6 5a2 2 0 0 1 4 0" /></svg>
            <svg viewBox="0 0 16 16" className={`absolute inset-0 transition-[opacity,filter,transform] duration-300 ${ease} ${added ? "" : "scale-50 opacity-0 blur-[3px]"}`} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3.5 8.5 3 3 6-7" /></svg>
          </span>
          <span className="truncate">{added ? "Reserved · add another" : `Pre-order · ${taka(p.price * ADVANCE)} today`}</span>
        </button>
        <div className={`grid transition-[grid-template-rows] duration-300 ${ease} ${added ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <div className="overflow-hidden" role="status">
            {added && (
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 text-small">
                <span className="min-w-0 truncate">In your bag{size && ` · size ${size}`}</span>
                <Link href="/cart" className="press shrink-0 whitespace-nowrap rounded-full bg-mist px-4 py-2 font-semibold hover:bg-haze">Checkout →</Link>
              </div>
            )}
          </div>
        </div>
      </div>
      {p.status === "few" && <p className="mt-3 text-small font-semibold text-hot">Only a few slots left in this batch.</p>}
    </form>
  );
}
