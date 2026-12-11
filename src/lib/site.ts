import svcCantilever from "@/assets/svc-cantilever.jpg";
import svcStandard from "@/assets/svc-standard.jpg";
import svcCurved from "@/assets/svc-curved.jpg";
import svcTensile from "@/assets/svc-tensile.jpg";
import svcPergola from "@/assets/svc-pergola.jpg";
import svcWalkway from "@/assets/svc-walkway.jpg";
import svcPool from "@/assets/svc-pool.jpg";
import svcClearview from "@/assets/svc-clearview.jpg";
import svcChainlink from "@/assets/svc-chainlink.jpg";
import svcPicket from "@/assets/svc-picket.jpg";
import svcGate from "@/assets/svc-gate.jpg";
import svcDoor from "@/assets/svc-door.jpg";
import svcWindow from "@/assets/svc-window.jpg";
import svcGrill from "@/assets/svc-grill.jpg";
import svcStairs from "@/assets/svc-stairs.jpg";

export const siteUrl = (import.meta.env.VITE_SITE_URL?.trim() || "https://novashades.lovable.app").replace(/\/+$/, "");

export const site = {
  name: "Nova Shades & Fabricators",
  shortName: "Nova Shades",
  tagline: "Kenya's Premium Fabricators",
  seoTagline: "Kenya's Premium Fabricators - Shades, Fencing, Gates, Stairs & Steelwork",
  phone: "0700 377 733",
  phoneHref: "tel:+254700377733",
  whatsapp: "254700377733",
  whatsappHref: "https://wa.me/254700377733?text=Hello%20Nova%20Shades%2C%20I%27d%20like%20a%20quote.",
  email: "novashades@gmail.com",
  city: "Kenya",
  address: "Serving clients across Kenya",
  hours: "Reach out any time - we book site visits 7 days a week.",
};

export type ServiceCategory = "shade" | "fencing" | "fabrication";

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  blurb: string;
  info: string;
  image: string;
  unit: string;
  from: number;
};

export const services: Service[] = [
  // Shades
  {
    slug: "cantilever",
    name: "Cantilever Car Shades",
    category: "shade",
    blurb: "Column-free coverage engineered for premium residences and showrooms.",
    info: "A cantilever shade is anchored on one side only - so cars can pull in and out without dodging posts. Perfect for driveways where clean access and a modern silhouette matter. Fabricated from box-section steel with tensioned HDPE or PVC fabric.",
    image: svcCantilever,
    unit: "per car",
    from: 120000,
  },
  {
    slug: "standard",
    name: "Standard Car Parking Shades",
    category: "shade",
    blurb: "Cost-effective HDPE and PVC parking shades for homes and offices.",
    info: "A four-post layout with a steel frame and tensioned shade cloth. The open weave allows airflow; confirm the specific fabric's shade rating and care instructions with the supplier.",
    image: svcStandard,
    unit: "per car",
    from: 85000,
  },
  {
    slug: "curved",
    name: "Curved & Arched Car Shades",
    category: "shade",
    blurb: "Sleek arched profile for hotels, apartments and executive residences.",
    info: "Curved shades use formed steel arches to create a different profile from a flat canopy. The final price and drainage layout depend on the span, cover material and site conditions.",
    image: svcCurved,
    unit: "per car",
    from: 140000,
  },
  {
    slug: "tensile",
    name: "Tensile Fabric Structures",
    category: "shade",
    blurb: "Architectural sails and canopies for malls, hotels and institutions.",
    info: "Tensioned fabric supported by masts and cables. The design, connections and fabric specification should be selected for the span, site exposure and intended use.",
    image: svcTensile,
    unit: "per m2",
    from: 6500,
  },
  {
    slug: "pergolas",
    name: "Pergolas & Louvered Roofs",
    category: "shade",
    blurb: "Aluminium and timber pergolas with motorised louver options.",
    info: "Aluminium or timber pergolas with fixed slats or motorised louvers that tilt open and closed. Great for patios, roof terraces and outdoor lounges. Optional integrated LED lighting and rain sensors.",
    image: svcPergola,
    unit: "per m2",
    from: 9500,
  },
  {
    slug: "walkways",
    name: "Walkway Canopies",
    category: "shade",
    blurb: "Schools, hospitals and campuses - rain-proof pedestrian corridors.",
    info: "Continuous covered walkways linking buildings on schools, hospitals and campuses. Curved polycarbonate or metal roofing on a steel frame. Rain-proof, well-drained and safe for high pedestrian traffic.",
    image: svcWalkway,
    unit: "per m",
    from: 7500,
  },
  {
    slug: "pool",
    name: "Pool & Patio Shades",
    category: "shade",
    blurb: "UV-blocking sails and structures for resorts and private villas.",
    info: "Triangular shade sails or fixed canopies over pools, decks and lounging areas. UV-stable HDPE fabric in warm resort colours. Anchored to walls, posts or existing structures.",
    image: svcPool,
    unit: "per m2",
    from: 5500,
  },

  // Fencing
  {
    slug: "clearview",
    name: "Clearview / Anti-Climb Fencing",
    category: "fencing",
    blurb: "High-security 358 mesh clearview panels - modern, transparent, impossible to climb.",
    info: "358 mesh (3\" x 0.5\" x 8-gauge) panels that are almost impossible to climb or cut. Popular for residential estates, embassies, offices and sensitive installations.",
    image: svcClearview,
    unit: "per meter",
    from: 4500,
  },
  {
    slug: "chainlink",
    name: "Chainlink & Concrete Post Fencing",
    category: "fencing",
    blurb: "Galvanized chainlink on precast concrete posts - fast, durable perimeter security.",
    info: "Precast concrete posts set in concrete footings with galvanized chainlink mesh. Fast to install, low-cost and durable. Optional barbed wire top strands and razor coil.",
    image: svcChainlink,
    unit: "per meter",
    from: 900,
  },
  {
    slug: "picket",
    name: "Wrought Iron & Steel Picket Fencing",
    category: "fencing",
    blurb: "Custom-forged pickets and ornamental panels for residential estates.",
    info: "Ornamental pickets with cast finials - classic or contemporary. Hand-welded in our workshop, primed, and finished in your chosen colour. Adds real curb appeal.",
    image: svcPicket,
    unit: "per meter",
    from: 6500,
  },

  // Fabrication
  {
    slug: "gates",
    name: "Modern Sliding & Swing Gates",
    category: "fabrication",
    blurb: "Automated sliding gates and hand-crafted swing gates in steel and aluminium.",
    info: "Sliding, swing and cantilever gates in steel, aluminium and steel-timber composite. Optional motorisation with remote, keypad and phone control. Custom designs - send us a sketch or Pinterest board.",
    image: svcGate,
    unit: "per m2",
    from: 18000,
  },
  {
    slug: "doors",
    name: "Steel & Aluminium Doors",
    category: "fabrication",
    blurb: "Pivot, French and security doors - architectural detailing, premium finishes.",
    info: "Pivot, French, sliding and reinforced security doors. Steel, aluminium or composite construction. Multi-point locking, with optional timber cladding.",
    image: svcDoor,
    unit: "per m2",
    from: 15000,
  },
  {
    slug: "windows",
    name: "Modern Windows",
    category: "fabrication",
    blurb: "Slim-line aluminium and steel windows in the finish you choose.",
    info: "Slim-line aluminium windows in casement, sliding, awning and fixed configurations. Tinted, laminated or double-glazed options.",
    image: svcWindow,
    unit: "per m2",
    from: 12000,
  },
  {
    slug: "grills",
    name: "Balcony Grills & Rails",
    category: "fabrication",
    blurb: "Contemporary metallic grill designs and steel handrails for balconies and staircases.",
    info: "Modern vertical-bar grills, forged mild-steel balustrades and welded metal handrails for balconies, staircases and mezzanines. Custom patterns fabricated and finished in the workshop.",
    image: svcGrill,
    unit: "per m2",
    from: 8000,
  },
  {
    slug: "stairs",
    name: "Staircase + Railings (Full Package)",
    category: "fabrication",
    blurb: "Complete in-house staircase with matching metallic railings - steel structure finished in oak, mahogany or engineered timber.",
    info: "Straight, L-shape, U-shape, spiral and floating staircases fabricated in our workshop from structural steel and topped with oak, mahogany or engineered timber treads. Paired with matching metallic railings and forged steel balustrades. Ideal for maisonettes, apartments, showrooms and hotels where the staircase is being built new.",
    image: svcStairs,
    unit: "per flight",
    from: 145000,
  },
  {
    slug: "stair-railings",
    name: "Staircase Railings Only",
    category: "fabrication",
    blurb: "Metallic handrails and steel balustrades for existing concrete or timber staircases.",
    info: "For homes where the staircase is already cast in concrete or built in timber and all that is missing is the safety railing. We fabricate and install modern metallic railings in mild steel, wrought iron and forged patterns - custom-designed to match your interior.",
    image: svcGrill,
    unit: "per metre",
    from: 6500,
  },
];



/**
 * Cantilever car shades - installed prices (KES).
 * Two cover tiers: breathable non-waterproof HDPE cloth and waterproof PVC-coated fabric.
 */
export type CarPriceRow = {
  cars: number;
  size: string;
  hdpe: number;
  pvc: number;
};

export const cantileverPrices: CarPriceRow[] = [
  { cars: 1, size: "3.0m x 5.5m", hdpe: 120000, pvc: 165000 },
  { cars: 2, size: "6.0m x 5.5m", hdpe: 195000, pvc: 265000 },
  { cars: 3, size: "9.0m x 5.5m", hdpe: 275000, pvc: 370000 },
  { cars: 4, size: "12.0m x 5.5m", hdpe: 355000, pvc: 480000 },
  { cars: 5, size: "15.0m x 5.5m", hdpe: 435000, pvc: 590000 },
  { cars: 6, size: "18.0m x 5.5m", hdpe: 515000, pvc: 700000 },
];

/** Curved car shades - higher due to pre-bent arches & advanced fabrication. */
export const curvedPrices: CarPriceRow[] = [
  { cars: 1, size: "3.0m x 5.5m", hdpe: 145000, pvc: 195000 },
  { cars: 2, size: "6.0m x 5.5m", hdpe: 235000, pvc: 315000 },
  { cars: 3, size: "9.0m x 5.5m", hdpe: 330000, pvc: 445000 },
  { cars: 4, size: "12.0m x 5.5m", hdpe: 425000, pvc: 575000 },
  { cars: 5, size: "15.0m x 5.5m", hdpe: 520000, pvc: 700000 },
  { cars: 6, size: "18.0m x 5.5m", hdpe: 615000, pvc: 830000 },
];

/** Legacy simple per-car pricing kept for the estimator (base HDPE cantilever). */
export const shadePriceByCars: Record<number, number> = {
  1: 120000, 2: 195000, 3: 275000, 4: 355000, 5: 435000, 6: 515000,
  7: 595000, 8: 675000, 9: 755000, 10: 835000,
};

export const shadeServiceMultiplier: Record<string, number> = {
  standard: 0.72,
  cantilever: 1.0,
  curved: 1.20,
  tensile: 1.55,
  pergolas: 1.40,
};

export const materials = [
  { id: "hdpe", name: "HDPE shade cloth (not waterproof)", multiplier: 1.0, note: "Breathable cover; confirm shade rating" },
  { id: "pvc", name: "PVC-coated fabric (waterproof)", multiplier: 1.35, note: "Requires suitable slope and drainage" },
  { id: "ptfe", name: "Architectural membrane (PTFE)", multiplier: 2.0, note: "Confirm exact specification and warranty" },
];

export const fencingPriceByType: Record<string, { name: string; perMeter: number; note: string }> = {
  clearview: { name: "Clearview / Anti-Climb", perMeter: 4500, note: "1.8m height, 358 mesh" },
  clearview_hi: { name: "Clearview High-Security", perMeter: 5800, note: "2.4m height, extra rails" },
  chainlink: { name: "Chainlink + Concrete Posts", perMeter: 900, note: "6ft, galvanized, standard gauge" },
  chainlink_hd: { name: "Heavy-Gauge Chainlink", perMeter: 1350, note: "8ft, gauge 11, with barbed wire" },
  picket: { name: "Wrought Iron Picket", perMeter: 6500, note: "1.5m ornamental picket" },
  picket_pr: { name: "Premium Wrought Iron", perMeter: 9500, note: "Custom design, cast finials" },
};

export const fabricationPriceByType: Record<string, { name: string; unit: "m²" | "metre" | "flight"; rate: number; note: string }> = {
  gate_sliding: { name: "Automated Sliding Gate", unit: "m²", rate: 22000, note: "Includes motor, remote, sensors" },
  gate_swing: { name: "Swing Gate (Manual)", unit: "m²", rate: 15000, note: "Hand-crafted steel with panels" },
  door_pivot: { name: "Modern Pivot Door", unit: "m²", rate: 25000, note: "Steel + timber composite" },
  door_security: { name: "Security Door", unit: "m²", rate: 15000, note: "Reinforced steel, multi-lock" },
  window: { name: "Aluminium Window", unit: "m²", rate: 12000, note: "Tinted glass options" },
  grill: { name: "Balcony Grill / Rail", unit: "m²", rate: 8000, note: "Contemporary steel design" },
  stairs: { name: "Staircase + Railings", unit: "flight", rate: 145000, note: "Full package: steel structure + timber treads + balustrade" },
  stair_railings: { name: "Staircase Railings Only", unit: "metre", rate: 6500, note: "For existing concrete or timber staircases" },
};

/** We install countrywide. */
export const counties = ["Nairobi", "Nakuru", "Mombasa", "Kisumu", "Eldoret", "Naivasha", "Nyeri", "Machakos", "Kiambu", "Thika"];

/** FAQ content - rendered on services page & used for FAQPage JSON-LD. */
export const faqs = [
  {
    q: "How do breathable shade cloth and waterproof PVC differ?",
    a: "Breathable shade cloth allows air and rain to pass through, while a suitable PVC-coated cover can provide rain protection when the design includes an appropriate slope and drainage path. Ask for the exact product specification, warranty and care instructions before choosing.",
  },
  {
    q: "What factors affect prices in Kenya (across shades, fencing, gates & fabrication)?",
    a: "Price depends on the selected materials, structure type, dimensions, site conditions, access, location and finish. Ask for a written scope that identifies the specifications, exclusions, travel costs and taxes included in the quote.",
  },
  {
    q: "How long does installation take?",
    a: "Timing depends on the design, materials, site preparation, approvals and current fabrication schedule. Request a project-specific timeline with your formal quotation.",
  },
  {
    q: "Do you install across Kenya?",
    a: "Yes - we install countrywide. Nairobi, Nakuru, Mombasa, Kisumu, Eldoret, Naivasha and beyond. Sites outside our metro attract transport and accommodation costs, quoted transparently up-front.",
  },
];
