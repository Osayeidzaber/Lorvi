export type Status = "open" | "few" | "closed";

export type Product = {
  slug: string;
  name: string;
  category: "Hoodies" | "Headwear" | "Accessories" | "Gadgets";
  price: number; // BDT
  image: string;
  status: Status;
  closes: string; // ISO date the pre-order window shuts
  eta: string;
  sizes?: string[];
  note: string;
};

export const ADVANCE = 0.5;

export const products: Product[] = [
  { slug: "shark-zip-hoodie-magenta", name: "Shark Zip Hoodie — Magenta Camo", category: "Hoodies", price: 6450, image: "/products/p1.jpg", status: "few", closes: "2026-12-22", eta: "Ships in 18–25 days", sizes: ["M", "L", "XL"], note: "Full-zip shark hood, heavyweight fleece, camo all-over print." },
  { slug: "shark-zip-hoodie-navy", name: "Shark Zip Hoodie — Navy Camo", category: "Hoodies", price: 6450, image: "/products/p2.jpg", status: "open", closes: "2026-12-22", eta: "Ships in 18–25 days", sizes: ["M", "L", "XL"], note: "Same build as the magenta run, in deep navy camo with orange fin." },
  { slug: "shark-zip-hoodie-green", name: "Shark Zip Hoodie — Woodland Camo", category: "Hoodies", price: 6650, image: "/products/p3.jpg", status: "open", closes: "2026-12-24", eta: "Ships in 18–25 days", sizes: ["S", "M", "L", "XL"], note: "Woodland camo with chenille chest letters and tan rib cuffs." },
  { slug: "engraved-card-case", name: "Engraved Metal Card Case", category: "Accessories", price: 1250, image: "/products/p4.jpg", status: "open", closes: "2026-12-28", eta: "Ships in 15–20 days", note: "Chrome-finish case with baroque engraving. Assorted patterns." },
  { slug: "eight-ball-beanie", name: "8-Ball Knit Beanie", category: "Headwear", price: 1450, image: "/products/p5.jpg", status: "few", closes: "2026-12-20", eta: "Ships in 15–20 days", sizes: ["One size"], note: "Double-layer jacquard knit, oversized 8-ball front." },
  { slug: "washed-denim-cap", name: "Washed Denim Logo Cap", category: "Headwear", price: 2150, image: "/products/p6.jpg", status: "open", closes: "2026-12-26", eta: "Ships in 18–25 days", sizes: ["Adjustable"], note: "Acid-washed denim, distressed brim, embossed oval patch." },
  { slug: "racing-jacket", name: "Vintage Racing Jacket", category: "Hoodies", price: 7800, image: "/products/p7.jpg", status: "closed", closes: "2026-12-10", eta: "In transit — Shipment 4", sizes: ["L", "XL"], note: "Padded twill racer with sponsor patches. This batch is on the way." },
  { slug: "sliding-camera", name: "4K Sliding Pocket Camera", category: "Gadgets", price: 3950, image: "/products/p8.jpg", status: "open", closes: "2026-12-30", eta: "Ships in 20–28 days", note: "Y2K slide-open digicam, 4K stills, flash, rechargeable." },
  { slug: "black-script-beanie", name: "Script Logo Beanie — Black", category: "Headwear", price: 1350, image: "/products/p9.jpg", status: "open", closes: "2026-12-28", eta: "Ships in 15–20 days", sizes: ["One size"], note: "Fine-knit black beanie with embroidered script." },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");
export const statusLabel: Record<Status, string> = { open: "Pre-order open", few: "Only a few slots left", closed: "Closed · in transit" };
