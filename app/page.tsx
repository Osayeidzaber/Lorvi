import { ADVANCE } from "@/lib/products";
import { Shop } from "@/components/shop";
import { Hero } from "@/components/hero";
import { Mesh } from "@/components/mesh";
import { Reveal, Pull, Stat, StepCard } from "@/components/motion";

const steps = [
  ["Pay the advance", `Pick your piece and size, then pay ${ADVANCE * 100}% by bKash or bank to lock your slot.`],
  ["We bring it in", "Orders close on the drop date. The batch ships together and we post every step on Instagram."],
  ["Pay the rest at your door", "It lands anywhere in Bangladesh, or abroad. Settle the balance and it’s yours."],
];

const shipments = [
  ["Shipment 3", "Delivered", "Nov 28", "bg-violet"],
  ["Shipment 4", "In transit, at customs", "ETA Dec 21", "bg-hot"],
  ["Shipment 5", "Taking pre-orders now", "Closes Dec 30", "bg-lime"],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-b border-ink/10">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-ink/10 px-2 sm:px-5">
          <Stat to={20.8} decimals={1} suffix="k" label="following the drops" />
          <Stat to={65} label="pieces posted" />
          <Stat to={5} label="shipments so far" />
        </div>
        <div className="border-t border-ink/10 bg-ink px-5 py-3 text-small font-semibold text-white sm:tracking-[0.15em]">
          <p className="text-balance text-center">NO BARGAIN · NO CANCELLATION · NO RETURN · NO REFUND · WORLDWIDE SHIPPING</p>
        </div>
      </section>

      <section id="drop" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 className="text-title font-bold">Drop 05</h2>
          <p className="max-w-[40ch] text-small text-ink/60">Shot on our own floor. What you see is what lands at your door.</p>
        </div>
        <Shop />
      </section>

      <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-32">
        <h2 className="max-w-[14ch] text-title font-bold">Pre-order, in three steps</h2>
        <Reveal stagger className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map(([t, d], i) => <StepCard key={t} n={i + 1} title={t} body={d} />)}
        </Reveal>
      </section>

      <section id="track" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-32">
        <div className="lorvi-wash grid gap-10 rounded-[2rem] p-6 sm:p-10 md:grid-cols-[1fr_1.2fr] md:p-12">
          <Mesh />
          <div className="min-w-0">
            <h2 className="text-title font-bold">Where&rsquo;s my order?</h2>
            <p className="mt-4 max-w-[38ch] text-small text-ink/70">Every batch moves together. We post each step in our Instagram highlights and message you on WhatsApp when yours is out for delivery.</p>
            <Pull className="mt-8 inline-block"><a href="https://wa.me/8801841749159" className="press inline-block whitespace-nowrap rounded-full bg-ink px-6 py-3.5 text-small font-semibold text-white hover:bg-iris-deep">Ask on WhatsApp</a></Pull>
          </div>
          <Reveal stagger className="min-w-0 divide-y divide-ink/10 self-end rounded-3xl bg-white/80">
            {shipments.map(([n, s, d, c]) => (
              <div key={n} className="flex items-center gap-4 px-5 py-5 sm:px-6">
                <span className={`size-3 shrink-0 rounded-full ${c} ring-2 ring-white`} aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-body font-semibold">{n}</p>
                  <p className="text-small text-ink/60">{s}</p>
                </div>
                <span className="shrink-0 text-small tabular-nums text-ink/55">{d}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
