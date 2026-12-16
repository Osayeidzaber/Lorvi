"use client";
import { useEffect, useState } from "react";
import { Img } from "@/components/img";
import Link from "next/link";
import { AnimatePresence, motion, useSpring, useTransform } from "motion/react";
import { Mesh } from "@/components/mesh";
import { useCart } from "@/components/cart";
import { bySlug, taka, ADVANCE, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

const spring = { type: "spring", stiffness: 380, damping: 36 } as const;
const field = "peer mt-1.5 w-full rounded-2xl bg-white px-4 py-3.5 text-body ring-1 ring-ink/12 transition-shadow placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-iris";

/** a price that counts to its new value instead of snapping */
function Money({ value, className }: { value: number; className?: string }) {
  const s = useSpring(value, { stiffness: 200, damping: 30 });
  const text = useTransform(s, (v) => taka(Math.round(v)));
  useEffect(() => { s.set(value); }, [s, value]);
  return <motion.span className={`tabular-nums ${className ?? ""}`}>{text}</motion.span>;
}

function Steps({ at }: { at: 0 | 1 }) {
  return (
    <ol className="flex items-center gap-2 text-small font-semibold">
      {["Bag", "Confirmed"].map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          {i > 0 && <span className="h-px w-6 bg-ink/20" aria-hidden />}
          <span className={`grid size-6 place-items-center rounded-full ${i <= at ? "bg-ink text-white" : "bg-white text-ink/50 ring-1 ring-ink/15"}`}>{i + 1}</span>
          <span className={i <= at ? "" : "text-ink/50"}>{s}</span>
        </li>
      ))}
    </ol>
  );
}

export default function CartPage() {
  const { lines, setQty, remove, undo, removed, clear, ready } = useCart();
  const [code, setCode] = useState<string | null>(null);
  const items = lines.map((l) => ({ ...l, p: bySlug(l.slug)! })).filter((x) => x.p);
  const total = items.reduce((n, x) => n + x.p.price * x.qty, 0);
  const count = items.reduce((n, x) => n + x.qty, 0);

  // undo window closes by itself
  const [showUndo, setShowUndo] = useState(false);
  useEffect(() => { if (!removed) return; setShowUndo(true); const t = setTimeout(() => setShowUndo(false), 5000); return () => clearTimeout(t); }, [removed]);

  return (
    <div className="relative isolate min-h-[80svh]">
      <div className="page-wash lorvi-wash"><Mesh /></div>
      <div className="mx-auto max-w-6xl px-5 pt-28">
        <AnimatePresence mode="wait" initial={false}>
          {code ? (
            <motion.div key="done" initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={spring}
              className="mx-auto max-w-xl py-10 text-center">
              <div className="flex justify-center"><Steps at={1} /></div>
              <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...spring, delay: 0.1 }}
                className="mx-auto mt-10 grid size-16 place-items-center rounded-full bg-ink text-white shadow-iris">
                <svg viewBox="0 0 16 16" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="m3.5 8.5 3 3 6-7" /></svg>
              </motion.span>
              <h1 className="mt-8 text-title font-bold">Your slot is held.</h1>
              <p className="mx-auto mt-4 max-w-[40ch] text-body text-ink/70">
                Order <strong className="tabular-nums text-ink">{code}</strong>. We&rsquo;ll message you on WhatsApp within the hour with bKash details for the advance. Slots are held for 24 hours.
              </p>
              <Link href="/" className="press mt-10 inline-block whitespace-nowrap rounded-full bg-ink px-7 py-4 text-small font-semibold text-white hover:bg-iris-deep">Back to Drop 05</Link>
            </motion.div>
          ) : (
            <motion.div key="bag" exit={{ opacity: 0, y: -12, filter: "blur(6px)" }} transition={{ duration: 0.2 }}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h1 className="text-title font-bold">Your bag {ready && count > 0 && <span className="text-ink/40">({count})</span>}</h1>
                <Steps at={0} />
              </div>

              {!ready ? (
                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14" aria-busy="true" aria-label="Loading your bag">
                  <div className="space-y-3">
                    {[0, 1].map((k) => (
                      <div key={k} className="flex gap-4 rounded-3xl bg-white/85 p-3 ring-1 ring-ink/8">
                        <span className="skeleton aspect-[4/5] w-24 shrink-0 rounded-2xl sm:w-28" />
                        <div className="flex-1 space-y-3 py-2"><span className="skeleton block h-4 w-3/4 rounded-full" /><span className="skeleton block h-3 w-1/2 rounded-full" /><span className="skeleton mt-6 block h-8 w-28 rounded-full" /></div>
                      </div>
                    ))}
                  </div>
                  <span className="skeleton block h-96 rounded-[2rem]" />
                </div>
              ) : items.length === 0 ? (
                <div className="mt-10">
                  <p className="text-body text-ink/70">Nothing reserved yet. These are still open:</p>
                  <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
                    {products.filter((p) => p.status !== "closed").slice(0, 3).map((p) => <ProductCard key={p.slug} p={p} />)}
                  </div>
                </div>
              ) : (
                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
                  <div className="min-w-0">
                    <motion.ul layout className="space-y-3">
                      <AnimatePresence initial={false}>
                        {items.map((x, i) => (
                          <motion.li key={x.slug + x.size} layout transition={spring}
                            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, x: -40, filter: "blur(6px)", transition: { duration: 0.22 } }}
                            className="flex gap-4 rounded-3xl bg-white/85 p-3 ring-1 ring-ink/8">
                            <Link href={`/product/${x.slug}`} className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-2xl bg-mist sm:w-28">
                              <Img src={x.p.image} alt={x.p.name} fill sizes="112px" className="object-cover" />
                            </Link>
                            <div className="flex min-w-0 flex-1 flex-col justify-between py-1 pr-1">
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="line-clamp-2 text-body font-semibold leading-snug">{x.p.name}</p>
                                  <p className="mt-1 text-small text-ink/55">{x.size ? `Size ${x.size} · ` : ""}{x.p.eta}</p>
                                </div>
                                <button onClick={() => remove(i)} aria-label={`Remove ${x.p.name}`} className="press grid size-8 shrink-0 place-items-center rounded-full text-ink/45 hover:bg-mist hover:text-ink">
                                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M4 4l8 8M12 4l-8 8" /></svg>
                                </button>
                              </div>
                              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                <div className="inline-flex items-center rounded-full bg-mist p-1" role="group" aria-label="Quantity">
                                  <button onClick={() => setQty(i, x.qty - 1)} disabled={x.qty <= 1} aria-label="One less" className="press grid size-8 place-items-center rounded-full hover:bg-white disabled:opacity-30">−</button>
                                  <span className="w-7 text-center text-small font-semibold tabular-nums" aria-live="polite">{x.qty}</span>
                                  <button onClick={() => setQty(i, x.qty + 1)} disabled={x.qty >= 5} aria-label="One more" className="press grid size-8 place-items-center rounded-full hover:bg-white disabled:opacity-30">+</button>
                                </div>
                                <Money value={x.p.price * x.qty} className="text-body font-semibold" />
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </motion.ul>

                    <AnimatePresence>
                      {showUndo && removed && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={spring}
                          className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-ink px-5 py-3 text-small text-white">
                          <span className="min-w-0 truncate">Removed {bySlug(removed.line.slug)?.name}</span>
                          <button onClick={() => { undo(); setShowUndo(false); }} className="press shrink-0 rounded-full bg-white/15 px-4 py-1.5 font-semibold hover:bg-white/25">Undo</button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <form className="lorvi-wash h-fit rounded-[2rem] p-6 shadow-iris sm:p-8 lg:sticky lg:top-24"
                    onSubmit={(e) => { e.preventDefault(); if (!items.length) return; clear(); setCode("LRV-" + Math.random().toString(36).slice(2, 7).toUpperCase()); }}>
                    <Mesh />
                    <dl className="space-y-2 rounded-3xl bg-white/80 p-5 text-small">
                      <div className="flex justify-between gap-4"><dt className="text-ink/60">Order total</dt><dd><Money value={total} /></dd></div>
                      <div className="flex justify-between gap-4"><dt className="text-ink/60">At your door</dt><dd><Money value={total * (1 - ADVANCE)} /></dd></div>
                      <div className="flex items-baseline justify-between gap-4 border-t border-ink/10 pt-3"><dt className="font-semibold">Advance today</dt><dd><Money value={total * ADVANCE} className="text-title font-semibold" /></dd></div>
                    </dl>

                    <h2 className="mt-7 text-body font-semibold">Where should it go?</h2>
                    <label className="mt-4 block text-small font-medium">Full name<input required name="name" autoComplete="name" placeholder="Your name" className={field} /></label>
                    <label className="mt-4 block text-small font-medium">WhatsApp number<input required name="phone" type="tel" inputMode="tel" pattern="[0-9+ ]{11,15}" autoComplete="tel" placeholder="01XXXXXXXXX" className={field} /></label>
                    <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1.6fr]">
                      <label className="block text-small font-medium">District<input required name="district" autoComplete="address-level2" placeholder="Dhaka" className={field} /></label>
                      <label className="block text-small font-medium">Area<input required name="area" autoComplete="address-level3" placeholder="Dhanmondi" className={field} /></label>
                    </div>
                    <label className="mt-4 block text-small font-medium">Address<textarea required name="address" rows={2} autoComplete="street-address" placeholder="House, road, flat" className={field} /></label>
                    <button className="press mt-6 flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink py-4 text-small font-semibold text-white shadow-iris-sm hover:bg-iris-deep">
                      Place pre-order · <Money value={total * ADVANCE} />
                    </button>
                    <p className="mt-3 text-center text-small text-ink/60">Nothing is charged here. We confirm every order on WhatsApp.</p>
                  </form>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
