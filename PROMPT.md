# One-shot prompt — LORVI Bangladesh pre-order store (demo)

Build a production-quality demo storefront for **LORVI** (Instagram @lorvi.bd, ~20.8k followers), a Bangladesh-based
**pre-order** reseller of imported streetwear and Y2K/gadget finds: shark-zip camo hoodies, washed denim caps,
graphic beanies (8-ball), engraved metal card cases, racing jackets, retro sliding digital cameras.

**Stack:** Next.js (App Router, TypeScript), React components, Tailwind. No backend; products live in `lib/products.ts`.
Cart in React context + localStorage. Product photos are LORVI's own Instagram shots in `/public/products`.

**Brand:** the profile picture is a white disc with a soft white → periwinkle/lavender-blue gradient and a black
serif "LORVI / BANGLADESH" wordmark. So: white page, cool blue gradient accents (#eef2ff → #a5b4fc → #6d7cff),
near-black ink, serif wordmark + clean sans body. Product photos are real flat-lays on wood floors — let them be the
colour. No purple-neon AI gradients, no glassmorphism cards, no emoji-icon feature grids, no fake testimonials.

**Pre-order is the model, make it explicit everywhere:**
- Each product has a status: `open` (pre-order open, closes on a date), `few` (few slots left), `closed` (shipment in transit).
- Price in BDT (৳). Pre-order = pay an advance (50%) now, rest on delivery. Show both numbers.
- ETA per drop ("Ships in 18–25 days"). Shipment batches mirror their IG highlights ("Shipment-1", "Shipments/News").
- Store policy, shown plainly (from their bio): No bargain · No cancellation · No return · No refund. Worldwide shipping.

**Pages:** `/` (hero with current drop + countdown, how pre-order works in 3 steps, product grid with status filter,
policy strip, shipment tracker teaser, footer with WhatsApp/Facebook/Instagram), `/product/[slug]` (gallery, size
picker, advance/remaining breakdown, ETA, policy acknowledgement checkbox required before "Pre-order"), `/cart`
(line items, advance total, checkout form: name, phone, district, address; submitting shows a confirmation with an
order code and "We'll confirm on WhatsApp"). Mobile-first; accessible labels, focus states, `prefers-reduced-motion`.
