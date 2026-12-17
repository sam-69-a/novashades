export type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  paragraphs: string[];
};

export const articles: Article[] = [
  {
    slug: "hdpe-vs-waterproof-shade-fabric",
    category: "Materials",
    title: "90% shade net vs 100% waterproof car shade: which should you choose?",
    description: "Compare breathable 90% shade net with a waterproof cover before choosing a car shade in Kenya.",
    paragraphs: [
      "A 90% shade rating describes how much sunlight a shade net is designed to block under its stated test conditions. It is not a waterproof rating. Breathable HDPE net lets air and rain pass through, which suits customers prioritising shade and airflow.",
      "A 100% waterproof cover is a different fabric system, commonly PVC-coated, intended to shed rain. It needs a frame with suitable fall, tensioning and drainage so water does not pool. Ask the installer to identify the exact product rather than relying only on a percentage label.",
      "On Nova's published cantilever and curved schedules, the waterproof-cover upgrade is priced separately for every bay count. Compare the two rates for your layout, then confirm the fabric specification, dimensions, site conditions, installation scope, transport, taxes and warranty in the written quotation.",
    ],
  },
  {
    slug: "shade-structure-maintenance-checklist",
    category: "Maintenance",
    title: "A practical shade structure maintenance checklist",
    description: "Simple inspections that can help spot wear, loose fittings and drainage issues early.",
    paragraphs: [
      "Inspect the structure periodically and after severe weather. Look for loose fixings, visible corrosion, damaged fabric, unusual movement and blocked drainage routes.",
      "Clean the cover using the fabric maker's care instructions. Avoid harsh chemicals or pressure settings that could damage coatings, stitching or tensioned panels.",
      "If a fitting is loose, a support is moving or the fabric has torn, keep people clear of the area and ask a qualified installer to assess it. Follow the maintenance and warranty documents supplied with your project.",
    ],
  },
  {
    slug: "what-affects-project-prices-in-kenya",
    category: "Pricing",
    title: "What affects the price of a shade or fabrication project?",
    description: "Understand the main factors that change a project quote, from size and materials to site access.",
    paragraphs: [
      "Price depends on the structure type, dimensions, materials, finish and hardware. Larger spans may require different frame sections and connection details than a small residential installation.",
      "The site also matters. Ground conditions, slopes, existing walls, access for tools and materials, drainage and travel can change the work required.",
      "An online estimate is only a starting point. A written quotation should describe the scope, material specifications, exclusions, taxes, delivery or travel costs, payment terms and the expected schedule.",
    ],
  },
  {
    slug: "pyramid-vs-curved-cantilever-car-shades",
    category: "Design",
    title: "Pyramid vs curved cantilever car shades",
    description: "Compare Nova's pyramid cantilever design with its premium curved cantilever option.",
    paragraphs: [
      "Both pyramid and curved car shades are cantilever designs, with their supporting posts arranged along one side to leave the opposite edge clear. The roof profile distinguishes the two options.",
      "Pyramid is Nova's pyramid-roof cantilever profile. Curved is the premium design and has a higher published price for the same bay count and cover. The estimator and price tables show the 1–6 car schedules and the difference between 90% shade net and the 100% waterproof cover.",
      "The right choice depends on the site's dimensions, post locations, access, preferred appearance and budget. Confirm the cover specification, clearances, foundations, drainage and installation scope in the written quote.",
    ],
  },
  {
    slug: "curved-car-shade-design-options",
    category: "Design",
    title: "Curved car shade design options",
    description: "A short guide to curved profiles and the site details to consider before fabrication.",
    paragraphs: [
      "Curved and arched frames can give a shade a different profile from a flat canopy. The curve also affects the frame layout, cover pattern and how water is directed away from the parking area.",
      "Before selecting a design, consider the building lines, drive-in direction, available height, material choice and drainage path. Ask to review a drawing or visual proposal against your site dimensions.",
      "Any price or schedule should be based on the specific span, materials and site conditions rather than on a generic image alone.",
    ],
  },
  {
    slug: "office-parking-shade-planning",
    category: "Commercial",
    title: "Planning a shade structure for an office car park",
    description: "Key questions for facility teams planning parking bays, circulation, drainage and future maintenance.",
    paragraphs: [
      "Start with the number and dimensions of bays, vehicle turning paths, pedestrian routes, emergency access and any utilities near proposed foundations.",
      "Decide whether the priority is airflow, rain protection, daylight, branding or a combination. Those choices affect the cover material, drainage design, support layout and maintenance plan.",
      "For a larger site, prepare a simple site plan and a written scope before requesting quotes. Compare proposed specifications and exclusions alongside the headline price.",
    ],
  },
];
