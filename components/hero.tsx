"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { bySlug, taka, ADVANCE } from "@/lib/products";
import { Mesh } from "./mesh";
import { Headline, Intro, Reveal, Pull, useLoaded } from "./motion";
import { Countdown } from "./shop";

const slides = ["shark-zip-hoodie-green", "shark-zip-hoodie-magenta", "shark-zip-hoodie-navy"].map((s) => bySlug(s)!);
// where each card sits in the fan: front, left, right
const seats = [
  { x: "0%", y: 0, rotate: 0, scale: 1, z: 3, dim: 0 },
  { x: "-46%", y: 28, rotate: -9, scale: 0.86, z: 2, dim: 0.15 },
  { x: "46%", y: 28, rotate: 9, scale: 0.86, z: 1, dim: 0.15 },
];
const spring = { type: "spring", stiffness: 170, damping: 24, mass: 0.9 } as const;

export function Hero() {
  const [front, setFront] = useState(0);
  const [hold, setHold] = useState(false);
  const loaded = useLoaded();
  useEffect(() => {
    if (hold || !loaded) return;
    const t = setTimeout(() => setFront((n) => (n + 1) % slides.length), 4200);
    return () => clearTimeout(t);
  }, [front, hold, loaded]);
  const p = slides[front];

  return (
    <section className="lorvi-wash relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
      <Mesh />

      {/* headline spans the full width, one line on desktop */}
      <div className="mx-auto w-full max-w-7xl px-5 text-center">
        <Headline align="center" text="Bring it in before it’s gone." className="mx-auto max-w-[16ch] text-display font-bold text-balance" />
      </div>

      {/* the fan of this drop's hoodies */}
      <div className="relative mx-auto mt-8 grid w-full max-w-5xl flex-1 place-items-center px-5 md:mt-4"
        onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="relative aspect-[4/5] w-[min(17rem,60vw)] md:w-[18.5rem]">
          {slides.map((s, k) => {
            const seat = seats[(k - front + slides.length) % slides.length];
            return (
              <motion.button key={s.slug} type="button" aria-label={k === front ? `View ${s.name}` : `Show ${s.name}`} onClick={() => (k === front ? (location.href = `/product/${s.slug}`) : setFront(k))}
                initial={{ opacity: 0, y: 80, rotate: 0, scale: 0.9 }}
                animate={loaded ? { opacity: 1, x: seat.x, y: seat.y, rotate: seat.rotate, scale: seat.scale } : {}}
                transition={{ ...spring, delay: loaded ? 0 : 0 }}
                whileHover={seat.z === 3 ? { y: -6 } : { scale: seat.scale + 0.03 }}
                whileTap={{ scale: seat.scale - 0.03 }}
                style={{ zIndex: seat.z }}
                className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-mist shadow-iris ring-1 ring-white/70">
                <Image src={s.image} alt="" fill priority sizes="340px" className="object-cover" />
                <span className="absolute inset-0 bg-white transition-opacity duration-500" style={{ opacity: seat.dim }} aria-hidden />
              </motion.button>
            );
          })}
          {/* caption for the front card; the card itself is the link */}
          <div className="absolute -bottom-12 left-1/2 z-10 w-max -translate-x-1/2 text-center">
            <motion.p key={p.slug} initial={{ opacity: 0, y: 6, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} className="text-small">
              <span className="font-semibold">{p.name.replace("Shark Zip Hoodie — ", "")}</span>
              <span className="text-ink/55"> · {taka(p.price)}</span>
            </motion.p>
          </div>
        </div>
      </div>

      {/* foot of the hero: what it is · the action · the deadline */}
      <div className="mx-auto mt-14 grid w-full max-w-7xl items-end gap-6 px-5 pb-8 md:grid-cols-3 md:pb-10">
        <Intro text={`Imported streetwear, by pre-order. Pay ${ADVANCE * 100}% to hold your piece, the rest when it lands.`} className="max-w-[34ch] text-center text-small text-ink/70 md:text-left" />
        <Reveal onLoad delay={0.45} className="flex justify-center">
          <Pull>
            <Link href="#drop" className="press inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-2 pl-7 pr-2 text-small font-semibold text-white shadow-iris hover:bg-iris-deep">
              Shop Drop 05
              <span className="grid size-10 place-items-center rounded-full bg-white/15" aria-hidden>
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
              </span>
            </Link>
          </Pull>
        </Reveal>
        <Reveal onLoad delay={0.55} className="flex flex-wrap items-center justify-center gap-3 text-small text-ink/60 md:justify-end">
          <span className="whitespace-nowrap">Pre-orders close in</span>
          <Countdown p={slides[0]} compact />
        </Reveal>
      </div>
    </section>
  );
}
