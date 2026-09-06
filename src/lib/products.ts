/**
 * Tarz — canonical product catalogue data.
 * ----------------------------------------
 * CLIENT REPLACEMENT GUIDE:
 *  - Prices       : `price` (PKR)
 *  - Products     : add / remove entries in PRODUCTS
 *  - Images       : replace files in public/images/products/
 *  - Everything on the site (shop, detail pages, catalogue price list)
 *    reads from this single file.
 */

export type CategoryId = "seating" | "bedroom" | "dining" | "storage";

export interface Category {
  id: CategoryId;
  name: string;
  code: string;
  blurb: string;
  image: string;
}

export type ModelType =
  | "sofa"
  | "sectional"
  | "lounge-chair"
  | "cane-chair"
  | "office-chair"
  | "bed"
  | "platform-bed"
  | "nightstand"
  | "dresser"
  | "wardrobe"
  | "dining-table"
  | "coffee-table"
  | "console"
  | "desk"
  | "tv-console"
  | "bookshelf"
  | "sideboard"
  | "floor-lamp"
  | "mirror";

export interface Product {
  slug: string;
  name: string;
  code: string;
  category: CategoryId;
  price: number;
  image: string;
  tagline: string;
  description: string;
  dimensions: { w: number; d: number; h: number };
  materials: string[];
  finish: string;
  leadTime: string;
  warranty: string;
  model: ModelType;
  featured?: boolean;
}

export const CATEGORIES: Category[] = [
  {
    id: "seating",
    name: "Sofas & Seating",
    code: "No. 01",
    blurb: "Sofas and chairs shaped around rest — deep seats, honest frames.",
    image: "/images/site/col-seating.jpg",
  },
  {
    id: "bedroom",
    name: "Beds & Bedroom",
    code: "No. 02",
    blurb: "Beds, storage and case goods for rooms that settle the evening.",
    image: "/images/site/col-bedroom.jpg",
  },
  {
    id: "dining",
    name: "Tables & Dining",
    code: "No. 03",
    blurb: "Tables built like architecture — load, line and proportion first.",
    image: "/images/site/col-dining.jpg",
  },
  {
    id: "storage",
    name: "Storage & Décor",
    code: "No. 04",
    blurb: "Cabinets, shelving, lighting and mirrors with structural honesty.",
    image: "/images/site/col-storage.jpg",
  },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = {
  seating: "Sofas & Seating",
  bedroom: "Beds & Bedroom",
  dining: "Tables & Dining",
  storage: "Storage & Décor",
};

export const PRODUCTS: Product[] = [
  {
    slug: "aura-sofa",
    name: "Aura Three-Seater Sofa",
    code: "TZ-101",
    category: "seating",
    price: 185000,
    image: "/images/products/aura-sofa.jpg",
    tagline: "The room's quiet anchor.",
    description:
      "A low, generous three-seater built on a solid walnut frame with hand-fitted mortise-and-tenon joinery. Cream boucle cushions are filled with a feather-down blend that softens over years without collapsing, and the tapered legs lift the piece just enough to let light pass beneath it. Drawn before it was built, the way a plan is drawn — every rail and rail-to-leg connection decided in advance.",
    dimensions: { w: 228, d: 96, h: 74 },
    materials: ["Solid walnut frame", "Boucle upholstery", "Feather-down blend"],
    finish: "Natural oil finish",
    leadTime: "4–6 weeks",
    warranty: "5 years on frame",
    model: "sofa",
    featured: true,
  },
  {
    slug: "meridian-sectional",
    name: "Meridian L-Shape Sectional",
    code: "TZ-102",
    category: "seating",
    price: 265000,
    image: "/images/products/meridian-sectional.jpg",
    tagline: "A room within a room.",
    description:
      "The Meridian arranges a full conversation pit from a single disciplined plan — deep 105 cm seats wrapped in taupe linen, a walnut plinth base and solid brass feet. The chaise detaches for transport and re-arrangement, so the layout can follow the house, not the other way around. Loose covers are removable and washable, a small mercy for real families.",
    dimensions: { w: 312, d: 205, h: 78 },
    materials: ["Kiln-dried hardwood", "Linen upholstery", "Walnut plinth", "Brass feet"],
    finish: "Matte lacquer over oil",
    leadTime: "5–7 weeks",
    warranty: "5 years on frame",
    model: "sectional",
    featured: true,
  },
  {
    slug: "kyoto-chair",
    name: "Kyoto Accent Chair",
    code: "TZ-103",
    category: "seating",
    price: 48500,
    image: "/images/products/kyoto-chair.jpg",
    tagline: "A sculpture you may sit in.",
    description:
      "One curved shell of laminated walnut plywood, steam-bent and shaped to hold the body at exactly the angle of conversation. The cream boucle seat pad lifts out, and the whole piece weighs just eleven kilos — light enough to pull into the light, strong enough to be pulled around daily for a decade. Built in limited batches of forty.",
    dimensions: { w: 68, d: 74, h: 81 },
    materials: ["Laminated walnut shell", "Boucle seat pad", "Brass levellers"],
    finish: "Hand-rubbed oil",
    leadTime: "3–4 weeks",
    warranty: "3 years",
    model: "lounge-chair",
  },
  {
    slug: "rossa-chair",
    name: "Rossa Dining Chair",
    code: "TZ-104",
    category: "seating",
    price: 12500,
    image: "/images/products/rossa-chair.jpg",
    tagline: "Set of six, made to disappear.",
    description:
      "A dining chair that earns its place by not asking for attention — solid oak frame, hand-woven cane back that lets the room breathe, and a terracotta linen seat over mild webbing. Stacks of comfort without arms getting in the way of elbows and conversation. Priced per piece; most homes take six.",
    dimensions: { w: 46, d: 52, h: 84 },
    materials: ["Solid oak frame", "Hand-woven cane", "Linen seat"],
    finish: "Clear matte lacquer",
    leadTime: "2–3 weeks",
    warranty: "3 years",
    model: "cane-chair",
  },
  {
    slug: "nordic-lounge",
    name: "Nordic Lounge & Ottoman",
    code: "TZ-105",
    category: "seating",
    price: 72000,
    image: "/images/products/nordic-lounge.jpg",
    tagline: "The long afternoon.",
    description:
      "Cognac full-grain leather over a bent walnut frame, with a matching ottoman that completes the recline. The leather is aniline-dyed so it records use the way good boots do — softening, darkening, becoming yours. The headrest angle is fixed at the drawing stage: eleven degrees back, enough to read, not enough to sleep. Almost.",
    dimensions: { w: 82, d: 90, h: 96 },
    materials: ["Full-grain aniline leather", "Bent walnut frame", "Webbed suspension"],
    finish: "Aniline dye, hand-burnished",
    leadTime: "4–5 weeks",
    warranty: "5 years",
    model: "lounge-chair",
    featured: true,
  },
  {
    slug: "diplomat-office",
    name: "Diplomat Executive Chair",
    code: "TZ-106",
    category: "seating",
    price: 38500,
    image: "/images/products/diplomat-office.jpg",
    tagline: "Authority, upholstered.",
    description:
      "A high back in dark chestnut leather over a polished brass base — the Diplomat is drawn from the study, not the office park. The tilt mechanism is concealed inside the column so nothing mechanical interrupts the silhouette, and the seat height adjusts through a full nine centimetres. Made for rooms where decisions get made.",
    dimensions: { w: 66, d: 70, h: 118 },
    materials: ["Chestanut leather", "Brass base", "Beech internals"],
    finish: "Semi-aniline, waxed edges",
    leadTime: "3–4 weeks",
    warranty: "3 years",
    model: "office-chair",
  },
  {
    slug: "celeste-bed",
    name: "Celeste King Bed",
    code: "TZ-201",
    category: "bedroom",
    price: 165000,
    image: "/images/products/celeste-bed.jpg",
    tagline: "Headboard like a horizon.",
    description:
      "A full-wall ivory linen headboard set on a solid walnut platform — Celeste is the quietest large object a bedroom can hold. The headboard is split into three padded panels that curve slightly at the shoulders, made for sitting up with coffee, and the platform sits low with a recessed plinth so it reads as floating. Engineered for a standard king mattress.",
    dimensions: { w: 196, d: 214, h: 120 },
    materials: ["Solid walnut platform", "Ivory linen panels", "Padded foam core"],
    finish: "Natural oil, washable covers",
    leadTime: "4–6 weeks",
    warranty: "5 years on frame",
    model: "bed",
    featured: true,
  },
  {
    slug: "monolith-bed",
    name: "Monolith Queen Bed",
    code: "TZ-202",
    category: "bedroom",
    price: 138000,
    image: "/images/products/monolith-bed.jpg",
    tagline: "One line, held.",
    description:
      "A floating walnut headboard panel carries the whole design — the bed platform tucks beneath it in charcoal upholstery and nearly vanishes. Built around a slatted suspension base that flexes with the mattress, the Monolith assembles in under an hour without tools beyond the supplied hex key. For queen mattresses.",
    dimensions: { w: 166, d: 210, h: 105 },
    materials: ["Walnut headboard panel", "Charcoal upholstery", "Slatted suspension"],
    finish: "Matte oil, soft-touch weave",
    leadTime: "4–5 weeks",
    warranty: "5 years on frame",
    model: "platform-bed",
  },
  {
    slug: "aurora-bedside",
    name: "Aurora Bedside Table",
    code: "TZ-203",
    category: "bedroom",
    price: 24500,
    image: "/images/products/aurora-bedside.jpg",
    tagline: "Everything within reach.",
    description:
      "Two soft-close drawers in solid walnut, brass round pulls, and tapered legs that echo every seating piece in the collection. The top is left slightly overhanging so a phone cord can drop behind cleanly. Sold singly — most rooms take a pair.",
    dimensions: { w: 48, d: 40, h: 58 },
    materials: ["Solid walnut", "Brass pulls", "Soft-close runners"],
    finish: "Natural oil",
    leadTime: "2–3 weeks",
    warranty: "3 years",
    model: "nightstand",
  },
  {
    slug: "regency-dresser",
    name: "Regency Six-Drawer Dresser",
    code: "TZ-204",
    category: "bedroom",
    price: 88000,
    image: "/images/products/regency-dresser.jpg",
    tagline: "Storage with posture.",
    description:
      "Six graduated drawers in walnut veneer over solid edge-banded carcassing, set on a recessed plinth that makes the mass float. Full-extension runners bring the back of the drawer to your hands, and every interior face is finished like the outside — the way furniture used to be made. Brass bar pulls are hand-cut from solid stock.",
    dimensions: { w: 152, d: 46, h: 82 },
    materials: ["Walnut veneer", "Solid brass pulls", "Full-extension runners"],
    finish: "Satin lacquer",
    leadTime: "4–5 weeks",
    warranty: "5 years",
    model: "dresser",
  },
  {
    slug: "vista-wardrobe",
    name: "Vista Four-Door Wardrobe",
    code: "TZ-205",
    category: "bedroom",
    price: 215000,
    image: "/images/products/vista-wardrobe.jpg",
    tagline: "A wall that keeps secrets.",
    description:
      "Floor-to-ceiling presence in smoked oak with reeded door panels that hide hinges entirely behind the staves. Inside: hanging space, shelving and three felt-lined drawers, all lit by a motion sensor that warms on as the doors part. The long brass handles are integrated into the door edges, flush to the palm.",
    dimensions: { w: 208, d: 62, h: 230 },
    materials: ["Smoked oak", "Reeded stave doors", "Brass edge pulls"],
    finish: "Hardwax oil",
    leadTime: "6–8 weeks",
    warranty: "5 years",
    model: "wardrobe",
  },
  {
    slug: "atlas-dining",
    name: "Atlas Dining Table",
    code: "TZ-301",
    category: "dining",
    price: 98000,
    image: "/images/products/atlas-dining.jpg",
    tagline: "One slab, six seats.",
    description:
      "A live-edge walnut slab, book-matched and resin-stabilised, set on matte black steel legs that taper to a deliberate blade. Every Atlas is one piece of timber, so no two share an edge — the grain map is issued with the table like a birth certificate. Seating for six with generous place settings; eight in festival mode.",
    dimensions: { w: 240, d: 105, h: 75 },
    materials: ["Live-edge walnut slab", "Powder-coated steel legs", "Food-safe resin"],
    finish: "Hardwax oil, food-safe",
    leadTime: "5–6 weeks",
    warranty: "5 years",
    model: "dining-table",
    featured: true,
  },
  {
    slug: "asher-coffee",
    name: "Asher Coffee Table",
    code: "TZ-302",
    category: "dining",
    price: 32500,
    image: "/images/products/asher-coffee.jpg",
    tagline: "Stone that learned manners.",
    description:
      "An oval travertine top on a sculptural walnut base that was drawn as one continuous line. The travertine is sealed against rings and spills but keeps its open texture — a material that forgives. At 42 cm high it sits below every sofa arm in the collection, as a coffee table should.",
    dimensions: { w: 120, d: 68, h: 42 },
    materials: ["Travertine top", "Sculpted walnut base"],
    finish: "Sealed stone, oiled wood",
    leadTime: "3–4 weeks",
    warranty: "3 years",
    model: "coffee-table",
  },
  {
    slug: "linea-console",
    name: "Linea Console Table",
    code: "TZ-303",
    category: "dining",
    price: 41000,
    image: "/images/products/linea-console.jpg",
    tagline: "The first impression.",
    description:
      "A slim half-moon console with a fluted walnut apron and four brass legs, sized precisely for entryways that must hold keys, post and a vase without becoming a shelf. The flute work is cut in-house on a spindle moulder, then hand-sanded through four grits. Fixes to the wall with a hidden bracket.",
    dimensions: { w: 110, d: 36, h: 84 },
    materials: ["Fluted walnut", "Solid brass legs"],
    finish: "Satin lacquer",
    leadTime: "3–4 weeks",
    warranty: "3 years",
    model: "console",
  },
  {
    slug: "studio-desk",
    name: "Studio Writing Desk",
    code: "TZ-304",
    category: "dining",
    price: 46500,
    image: "/images/products/studio-desk.jpg",
    tagline: "Where letters still get written.",
    description:
      "A solid oak top inlaid with dark leather, one long drawer for the things that matter, and tapered legs at the exact angle of the Rossa chair so they pair at the table. Cable ports are cut into the rear rail, hidden from the sitter. The leather desk-surface is replaceable after decades of service.",
    dimensions: { w: 140, d: 65, h: 75 },
    materials: ["Solid oak", "Inlaid leather", "Brass drawer pull"],
    finish: "Clear matte lacquer",
    leadTime: "3–4 weeks",
    warranty: "5 years",
    model: "desk",
  },
  {
    slug: "bastion-tv",
    name: "Bastion TV Console",
    code: "TZ-401",
    category: "storage",
    price: 58000,
    image: "/images/products/bastion-tv.jpg",
    tagline: "The screen, civilised.",
    description:
      "Black oak with tambour doors that roll back instead of swinging out, so the console stays fully usable in a narrow room. Inside, a ventilated bay for media hardware with hidden cable channels, and two soft-close drawers for the clutter of modern entertainment. Brass details throughout — pulls, tambour ends, feet.",
    dimensions: { w: 200, d: 42, h: 48 },
    materials: ["Black oak", "Tambour doors", "Brass fittings"],
    finish: "Matte lacquer",
    leadTime: "4–5 weeks",
    warranty: "5 years",
    model: "tv-console",
  },
  {
    slug: "grange-shelf",
    name: "Grange Five-Tier Bookshelf",
    code: "TZ-402",
    category: "storage",
    price: 52500,
    image: "/images/products/grange-shelf.jpg",
    tagline: "A library in five lines.",
    description:
      "Five walnut shelves carried on brass vertical rods, tensioned like instrument strings. The open plan lets light travel through the room while the books carry the weight — each shelf is rated to forty kilos. Shelves are adjustable in five-millimetre steps, so paperbacks and folios live together.",
    dimensions: { w: 92, d: 32, h: 192 },
    materials: ["Walnut shelving", "Brass tension rods"],
    finish: "Natural oil",
    leadTime: "3–4 weeks",
    warranty: "5 years",
    model: "bookshelf",
  },
  {
    slug: "ember-sideboard",
    name: "Ember Sideboard",
    code: "TZ-403",
    category: "storage",
    price: 74000,
    image: "/images/products/ember-sideboard.jpg",
    tagline: "Dinner service, backstage.",
    description:
      "Reeded ebonized oak doors on push-open latches, a travertine top, and brass legs that lift the whole composition clear of the floor. Three interior bays with one adjustable shelf each hold a full dinner service with room for the festival china. The reeding runs horizontally so light moves across it as the day turns.",
    dimensions: { w: 180, d: 45, h: 76 },
    materials: ["Ebonized oak", "Travertine top", "Brass legs"],
    finish: "Hardwax oil",
    leadTime: "4–5 weeks",
    warranty: "5 years",
    model: "sideboard",
    featured: true,
  },
  {
    slug: "halo-lamp",
    name: "Halo Arch Floor Lamp",
    code: "TZ-404",
    category: "storage",
    price: 18500,
    image: "/images/products/halo-lamp.jpg",
    tagline: "Light, bent to purpose.",
    description:
      "A brass arch that leans the light exactly where the chair wants it — over the page, not into the eyes. The natural linen drum shade diffuses to a warm 2700K glow on a dimmer you can reach without standing, and the marble base keeps the whole geometry honest against a knock. Bulb included.",
    dimensions: { w: 96, d: 38, h: 182 },
    materials: ["Brass stem", "Linen shade", "Marble base"],
    finish: "Living brass (unstained)",
    leadTime: "2–3 weeks",
    warranty: "2 years",
    model: "floor-lamp",
  },
  {
    slug: "monarch-mirror",
    name: "Monarch Arch Mirror",
    code: "TZ-405",
    category: "storage",
    price: 22000,
    image: "/images/products/monarch-mirror.jpg",
    tagline: "The room, twice.",
    description:
      "A full-length arch in thin brass frame with a mirror plane cut from low-iron glass for true colour — no green cast, no flattery, just the room as it is. Leans safely against the wall on a hidden anti-tip foot or fixes flush with the supplied standoffs. The brass is left unstained to age gracefully.",
    dimensions: { w: 76, d: 4, h: 180 },
    materials: ["Brass frame", "Low-iron glass"],
    finish: "Living brass (unstained)",
    leadTime: "2–3 weeks",
    warranty: "2 years",
    model: "mirror",
  },
];

export const formatPKR = (n: number): string => `Rs. ${n.toLocaleString("en-PK")}`;

export const getProduct = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const getFeatured = (): Product[] => PRODUCTS.filter((p) => p.featured);

export const byCategory = (id: CategoryId): Product[] =>
  PRODUCTS.filter((p) => p.category === id);
