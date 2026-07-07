export const site = {
  name: "Nova Shades & Fabricators",
  shortName: "Nova Shades",
  tagline: "Kenya's premium shade, fencing & steel fabrication specialists",
  phone: "0700 737 733",
  phoneHref: "tel:+254700737733",
  whatsapp: "254700737733",
  whatsappHref: "https://wa.me/254700737733?text=Hello%20Nova%20Shades%2C%20I%27d%20like%20a%20quote.",
  email: "novashades@gmail.com",
  city: "Nairobi, Kenya",
  address: "Enterprise Road, Industrial Area, Nairobi",
};

/**
 * Category grouping for services page & estimator.
 */
export type ServiceCategory = "shade" | "fencing" | "fabrication";

export const services: {
  slug: string;
  name: string;
  category: ServiceCategory;
  blurb: string;
  unit: string;   // display unit
  from: number;   // starting price (KES) for lead display
}[] = [
  // Shades
  { slug: "cantilever", name: "Cantilever Car Shades", category: "shade", blurb: "Column-free coverage engineered for premium residences and showrooms.", unit: "per car", from: 120000 },
  { slug: "standard", name: "Standard Car Parking Shades", category: "shade", blurb: "Cost-effective HDPE and PVC parking shades for homes and offices.", unit: "per car", from: 85000 },
  { slug: "curved", name: "Curved & Arched Shades", category: "shade", blurb: "Sleek arched profile for hotels, apartments and executive residences.", unit: "per car", from: 140000 },
  { slug: "tensile", name: "Tensile Fabric Structures", category: "shade", blurb: "Architectural sails and canopies for malls, hotels and institutions.", unit: "per m\u00b2", from: 6500 },
  { slug: "pergolas", name: "Pergolas & Louvered Roofs", category: "shade", blurb: "Aluminium and timber pergolas with motorised louver options.", unit: "per m\u00b2", from: 9500 },
  { slug: "walkways", name: "Walkway Canopies", category: "shade", blurb: "Schools, hospitals and campuses \u2014 rain-proof pedestrian corridors.", unit: "per m", from: 7500 },
  { slug: "pool", name: "Pool & Patio Shades", category: "shade", blurb: "UV-blocking sails and structures for resorts and private villas.", unit: "per m\u00b2", from: 5500 },
  { slug: "solar", name: "Solar Carports", category: "shade", blurb: "Shade that generates power \u2014 integrated PV carport systems.", unit: "per car", from: 320000 },

  // Fencing
  { slug: "clearview", name: "Clearview / Anti-Climb Fencing", category: "fencing", blurb: "High-security 358 mesh clearview panels \u2014 modern, transparent, impossible to climb.", unit: "per meter", from: 4500 },
  { slug: "chainlink", name: "Chainlink & Concrete Post Fencing", category: "fencing", blurb: "Galvanized chainlink on precast concrete posts \u2014 fast, durable perimeter security.", unit: "per meter", from: 900 },
  { slug: "picket", name: "Wrought Iron & Steel Picket Fencing", category: "fencing", blurb: "Custom-forged pickets and ornamental panels for residential estates.", unit: "per meter", from: 6500 },

  // Fabrication
  { slug: "gates", name: "Modern Sliding & Swing Gates", category: "fabrication", blurb: "Automated sliding gates and hand-crafted swing gates in steel and aluminium.", unit: "per m\u00b2", from: 18000 },
  { slug: "doors", name: "Steel & Aluminium Doors", category: "fabrication", blurb: "Pivot, French and security doors \u2014 architectural detailing, premium finishes.", unit: "per m\u00b2", from: 15000 },
  { slug: "windows", name: "Modern Windows", category: "fabrication", blurb: "Slim-line aluminium and steel windows, powder-coated to spec.", unit: "per m\u00b2", from: 12000 },
  { slug: "grills", name: "Balcony Grills & Rails", category: "fabrication", blurb: "Contemporary grill designs, glass balustrades and steel handrails.", unit: "per m\u00b2", from: 8000 },
  { slug: "maintenance", name: "Maintenance & Repairs", category: "fabrication", blurb: "Fabric replacement, re-tensioning, welding and refurbishment.", unit: "per visit", from: 15000 },
];

/**
 * Flat market-benchmarked pricing per number of cars (KES).
 * Base = HDPE cantilever, installed in Nairobi metro.
 * Multiply by material and service multiplier to get final estimate.
 */
export const shadePriceByCars: Record<number, number> = {
  1: 120000,
  2: 180000,
  3: 260000,
  4: 335000,
  5: 395000,
  6: 470000,
  7: 545000,
  8: 620000,
  9: 690000,
  10: 760000,
};

export const shadeServiceMultiplier: Record<string, number> = {
  standard: 0.72,
  cantilever: 1.0,
  curved: 1.18,
  tensile: 1.55,
  pergolas: 1.40,
  solar: 2.6,
};

export const materials = [
  { id: "hdpe", name: "HDPE Shade Cloth", multiplier: 1.0, note: "Breathable, UV-stable" },
  { id: "pvc", name: "PVC Waterproof", multiplier: 1.35, note: "100% rain-proof" },
  { id: "ptfe", name: "PTFE Architectural", multiplier: 2.0, note: "25-year lifespan" },
];

/** Fencing prices (KES per linear metre installed, Nairobi metro). */
export const fencingPriceByType: Record<string, { name: string; perMeter: number; note: string }> = {
  clearview: { name: "Clearview / Anti-Climb", perMeter: 4500, note: "1.8m height, 358 mesh, powder-coated" },
  clearview_hi: { name: "Clearview High-Security", perMeter: 5800, note: "2.4m height, extra rails" },
  chainlink: { name: "Chainlink + Concrete Posts", perMeter: 900, note: "6ft, galvanized, standard gauge" },
  chainlink_hd: { name: "Heavy-Gauge Chainlink", perMeter: 1350, note: "8ft, gauge 11, with barbed wire" },
  picket: { name: "Wrought Iron Picket", perMeter: 6500, note: "1.5m ornamental picket, painted" },
  picket_pr: { name: "Premium Wrought Iron", perMeter: 9500, note: "Custom design, cast finials" },
};

/** Fabrication prices (KES per m² installed). */
export const fabricationPriceByType: Record<string, { name: string; perM2: number; note: string }> = {
  gate_sliding: { name: "Automated Sliding Gate", perM2: 22000, note: "Includes motor, remote, sensors" },
  gate_swing: { name: "Swing Gate (Manual)", perM2: 15000, note: "Hand-crafted steel with panels" },
  door_pivot: { name: "Modern Pivot Door", perM2: 25000, note: "Steel + timber composite" },
  door_security: { name: "Security Door", perM2: 15000, note: "Reinforced steel, multi-lock" },
  window: { name: "Aluminium Window", perM2: 12000, note: "Powder-coated, tinted glass" },
  grill: { name: "Balcony Grill / Rail", perM2: 8000, note: "Contemporary steel design" },
};

export const counties = [
  "Nairobi", "Kiambu", "Mombasa", "Nakuru", "Kisumu", "Eldoret", "Machakos", "Kajiado", "Nyeri", "Thika",
];
