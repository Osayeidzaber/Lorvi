import { Img } from "./img";
import Link from "next/link";
import { Product, statusLabel, taka, ADVANCE } from "@/lib/products";

const tone = {
  open: "bg-white text-ink",
  few: "bg-hot text-white",
  closed: "bg-ink text-white",
};
const dot = { open: "bg-lime ring-1 ring-ink/20", few: "bg-white", closed: "bg-violet ring-1 ring-white/50" };
// short labels fit a phone-width card; long ones show from sm up
const short = { open: "Open", few: "Few left", closed: "In transit" };

export function StatusPill({ p, compact }: { p: Product; compact?: boolean }) {
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full font-semibold shadow-sm ${compact ? "px-2 py-0.5 text-[0.75rem] sm:px-2.5 sm:py-1 sm:text-small" : "px-2.5 py-1 text-small"} ${tone[p.status]}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${dot[p.status]}`} aria-hidden />
      {compact ? (
        <><span className="sm:hidden">{short[p.status]}</span><span className="hidden truncate sm:inline">{statusLabel[p.status]}</span></>
      ) : (
        <span className="truncate">{statusLabel[p.status]}</span>
      )}
    </span>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist sm:rounded-3xl">
        <Img src={p.image} alt={p.name} fill sizes="(min-width:1024px) 33vw, 50vw"
          className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${p.status === "closed" ? "grayscale-[50%]" : ""}`} />
        <div className="absolute left-2 top-2 right-2 flex sm:left-3 sm:top-3"><StatusPill p={p} compact /></div>
      </div>
      <div className="mt-2.5 min-w-0 sm:mt-4 sm:px-1">
        <h3 className="line-clamp-2 text-small font-semibold leading-snug transition-colors group-hover:text-iris-deep sm:text-body">{p.name}</h3>
        <p className="mt-1 text-small font-bold tabular-nums sm:mt-1.5">{taka(p.price)}</p>
        <p className="text-[0.75rem] tabular-nums text-ink/55 sm:text-small">{taka(p.price * ADVANCE)} to reserve</p>
        <p className="mt-0.5 hidden text-small text-ink/50 sm:block">{p.eta}</p>
      </div>
    </Link>
  );
}
