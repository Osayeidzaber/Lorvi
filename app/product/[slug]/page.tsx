import { Img } from "@/components/img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bySlug, products, taka, ADVANCE } from "@/lib/products";
import { StatusPill, ProductCard } from "@/components/product-card";
import { PreorderForm } from "@/components/preorder-form";
import { Mesh } from "@/components/mesh";

export const instant = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const same = products.filter((x) => x.slug !== p.slug && x.category === p.category);
  const more = [...same, ...products.filter((x) => x.slug !== p.slug && x.category !== p.category)].slice(0, 3);
  const closed = p.status === "closed";

  return (
    <div className="relative isolate">
      <div className="page-wash lorvi-wash"><Mesh /></div>
      <div className="mx-auto max-w-6xl px-5 pt-24 md:pt-28">
        <nav className="text-small text-ink/55" aria-label="Breadcrumb">
          <Link href="/#drop" className="hover:text-ink">Drop 05</Link>
          <span className="mx-2">/</span>
          <span className="text-ink/80">{p.category}</span>
        </nav>

        <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-14">
          <div className="md:sticky md:top-24 md:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist shadow-iris">
              <Img src={p.image} alt={p.name} fill priority sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
              <div className="absolute left-4 top-4"><StatusPill p={p} /></div>
            </div>
          </div>

          <div className="min-w-0">
            <h1 className="text-title font-bold text-balance">{p.name}</h1>
            <p className="mt-4 max-w-[46ch] text-body text-ink/70">{p.note}</p>

            {/* what you pay, and when */}
            <div className="mt-8 rounded-3xl bg-white/80 p-5 ring-1 ring-ink/10">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-title font-semibold tabular-nums">{taka(p.price)}</span>
                <span className="text-small text-ink/55">Total price</span>
              </div>
              <div className="mt-5 flex h-2 overflow-hidden rounded-full bg-mist" aria-hidden>
                <span className="w-1/2 rounded-full bg-iris" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-4 text-small">
                <div className="min-w-0">
                  <p className="font-semibold tabular-nums text-iris-deep">{taka(p.price * ADVANCE)}</p>
                  <p className="text-ink/60">Today, to hold your slot</p>
                </div>
                <div className="min-w-0 text-right">
                  <p className="font-semibold tabular-nums">{taka(p.price * (1 - ADVANCE))}</p>
                  <p className="text-ink/60">When it reaches you</p>
                </div>
              </div>
            </div>

            {/* the drop timeline */}
            <ol className="mt-4 grid grid-cols-3 gap-2 text-small">
              {[
                [closed ? "Closed" : "Order by", closed ? fmt(p.closes) : fmt(p.closes)],
                ["Ships", closed ? "On the way" : p.eta.replace("Ships in ", "")],
                ["Delivery", "Pay the rest"],
              ].map(([k, v], i) => (
                <li key={k} className="min-w-0 break-words rounded-2xl bg-mist px-3 py-3">
                  <p className="text-ink/55">{i + 1}. {k}</p>
                  <p className="mt-0.5 font-semibold">{v}</p>
                </li>
              ))}
            </ol>

            <PreorderForm p={p} />

            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {[
                ["Details", p.note + " Photographed by LORVI. Colour can vary slightly between batches."],
                ["Shipping", "Batch shipping from overseas, then courier to your door. Inside Dhaka 1–2 days after landing, outside Dhaka 2–4. Worldwide on request."],
                ["Store policy", "No bargain, no cancellation, no return, no refund. Please check sizes before paying the advance."],
              ].map(([t, b]) => (
                <details key={t} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg py-4 text-body font-semibold">
                    {t}
                    <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M8 3v10M3 8h10" /></svg>
                  </summary>
                  <p className="max-w-[52ch] pb-5 text-small text-ink/65">{b}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <section className="pt-28">
          <h2 className="text-title font-bold">You might also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">{more.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
        </section>
      </div>
    </div>
  );
}
