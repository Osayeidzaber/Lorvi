import Image from "next/image";
import Link from "next/link";
import { Product, statusLabel, taka, ADVANCE } from "@/lib/products";

const tone = {
  open: "bg-white/90 text-ink",
  few: "bg-hot text-white",
  closed: "bg-ink/70 text-white",
};
const dot = { open: "bg-lime ring-1 ring-ink/20", few: "bg-white", closed: "bg-violet ring-1 ring-white/50" };

export function StatusPill({ p }: { p: Product }) {
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-small font-semibold ${tone[p.status]}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${dot[p.status]}`} aria-hidden />
      <span className="truncate">{statusLabel[p.status]}</span>
    </span>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist">
        <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 33vw, 50vw"
          className={`object-cover transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.03] ${p.status === "closed" ? "grayscale-[50%]" : ""}`} />
        <div className="absolute inset-x-3 top-3 flex"><StatusPill p={p} /></div>
      </div>
      <div className="mt-4 min-w-0 px-1">
        <h3 className="line-clamp-2 text-body font-semibold leading-snug transition-colors group-hover:text-iris-deep">{p.name}</h3>
        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-small tabular-nums">
          <span className="font-semibold">{taka(p.price)}</span>
          <span className="text-ink/55">{taka(p.price * ADVANCE)} to reserve</span>
        </p>
        <p className="mt-1 text-small text-ink/50">{p.eta}</p>
      </div>
    </Link>
  );
}
