"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { products, Product } from "@/lib/products";
import { ProductCard } from "./product-card";

const filters = ["All", "Hoodies", "Headwear", "Accessories", "Gadgets"] as const;
const spring = { type: "spring", stiffness: 420, damping: 38 } as const;

export function Shop() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = products.filter((p) => f === "All" || p.category === f);
  return (
    <LayoutGroup>
      {/* tab highlight slides to the chosen filter */}
      <div className="-mx-5 mt-8 overflow-x-auto px-5 [scrollbar-width:none]">
        <div className="inline-flex gap-1 rounded-full bg-mist p-1" role="tablist" aria-label="Filter by category">
          {filters.map((x) => (
            <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)}
              className={`press relative whitespace-nowrap rounded-full px-4 py-2 text-small font-medium transition-colors ${f === x ? "text-white" : "text-ink/65 hover:text-ink"}`}>
              {f === x && <motion.span layoutId="filter-pill" transition={spring} className="absolute inset-0 rounded-full bg-ink" />}
              <span className="relative">{x}</span>
            </button>
          ))}
        </div>
      </div>
      {/* cards glide to their new spots instead of popping */}
      <motion.div layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, k) => (
            <motion.div key={p.slug} layout transition={spring}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1, transition: { ...spring, delay: k * 0.03 } }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}>
              <ProductCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}

export function Countdown({ p, compact }: { p: Product; compact?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, new Date(p.closes + "T23:59:59+06:00").getTime() - (now ?? 0));
  const parts = [["d", 864e5], ["h", 36e5], ["m", 6e4], ["s", 1e3]] as const;
  let r = left;
  const vals = parts.map(([u, ms]) => { const v = Math.floor(r / ms); r -= v * ms; return [u, now === null ? "––" : String(v).padStart(2, "0")] as const; });
  if (compact)
    return (
      <span className="inline-flex flex-wrap gap-1 font-semibold tabular-nums text-ink" aria-label="Time left to pre-order">
        {vals.map(([u, v]) => <span key={u} className="rounded-lg bg-white/80 px-1.5 py-1 ring-1 ring-ink/5">{v}<span className="font-normal text-ink/45">{u}</span></span>)}
      </span>
    );
  return (
    <div className="flex gap-2" aria-label="Time left to pre-order">
      {vals.map(([u, v]) => (
        <div key={u} className="min-w-14 rounded-2xl bg-white/80 px-2 py-2.5 text-center ring-1 ring-ink/5">
          <div className="text-body font-semibold tabular-nums">{v}</div>
          <div className="text-small text-ink/50">{u}</div>
        </div>
      ))}
    </div>
  );
}
