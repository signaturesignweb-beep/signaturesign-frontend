export const PHONE = "+91 9961 65 65 60";
export const TEL = "tel:+919961656560";
export const WA = "https://wa.me/919961656560";
export const WA_DEFAULT_TEXT = "Hello Signature Sign, I would like to enquire about your signage and printing services.";

export const IMAGE_KEYS = [
  { key: "hero", label: "Exterior Facade (Night)" },
  { key: "outdoor", label: "Exterior Facade (Day)" },
  { key: "boardroom", label: "Executive Room 3D Logo Wall" },
  { key: "reception", label: "Reception & Branded Studio" },
  { key: "print", label: "In-House Printing Studio" },
  { key: "print-station", label: "Production & Print Counter" },
  { key: "studio", label: "Daylight Design Studio" },
  { key: "consultation", label: "Consultation & Front Desk" },
  { key: "workspace", label: "Design Workstations" },
] as const;

const LEGACY_IMAGE_MAP: Record<string, string> = {
  laser: "reception",
  bending: "boardroom",
  workshop: "studio",
};

export const img = (n: string): string => {
  const raw = (n || "").trim();
  if (!raw) return "/img/hero.jpg";
  if (raw.startsWith("/img/") && !raw.includes("..")) return raw;
  if (raw.startsWith("https://") || raw.startsWith("http://")) {
    try {
      const u = new URL(raw);
      if (u.protocol === "https:" || u.protocol === "http:") return u.href;
    } catch {
      return "/img/hero.jpg";
    }
  }
  const safeKey = raw.replace(/[^a-z0-9_-]/gi, "");
  if (!safeKey) return "/img/hero.jpg";
  return `/img/${LEGACY_IMAGE_MAP[safeKey] ?? safeKey}.jpg`;
};

export const safeHref = (url: string, allowed: string[] = ["https:", "http:", "tel:", "mailto:"]): string => {
  const raw = (url || "").trim();
  if (!raw) return "#";
  if (raw.startsWith("/")) return raw;
  try {
    const u = new URL(raw);
    return allowed.includes(u.protocol) ? u.href : "#";
  } catch {
    return "#";
  }
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/works", label: "Our Works" },
  { to: "/machinery", label: "Machinery" },
  { to: "/contact", label: "Contact" },
];

export type SiteInfo = {
  name: string;
  subtitle: string;
  tagline: string;
  phone: string;
  tel: string;
  whatsapp: string;
  addressLines: string[];
  mapEmbedUrl: string;
  footerBlurb: string;
};

export const DEFAULT_SITE: SiteInfo = {
  name: "Signature Sign",
  subtitle: "Sign Board & Printing Solution",
  tagline: "Your Brand. Our Craft. Greater Visibility.",
  phone: PHONE,
  tel: TEL,
  whatsapp: WA,
  addressLines: ["Opp. MYG,", "Kozhikode Road,", "Chemmad, Kerala."],
  mapEmbedUrl: "https://www.google.com/maps?q=Chemmad,+Kozhikode+Road,+Kerala&output=embed",
  footerBlurb: "Signboard manufacturing, printing, laser cutting, fabrication and brand promotion from Chemmad, Kerala.",
};

export type Service = { id: string; name: string; desc: string; apps: string[]; image: string; icon?: string };
export type ServiceGroup = { id: string; title: string; blurb: string; image: string; items: Service[]; order?: number };

export const GROUPS: ServiceGroup[] = [
  {
    id: "signage", title: "Signage & Fabrication", image: "hero",
    blurb: "Illuminated letters, formed metal and precision-cut signage for storefronts, offices and large commercial facades.",
    items: [
      { id: "led", name: "3D LED Letters", image: "hero", icon: "bulb", desc: "Dimensional illuminated lettering that keeps your name clearly visible day and night, built to suit your facade and branding.", apps: ["Shopfronts", "Showrooms", "Corporate facades"] },
      { id: "channel", name: "3D Channel Bending", image: "boardroom", icon: "bend", desc: "Aluminium channel letters formed with a dedicated bending machine for clean edges and consistent depth.", apps: ["Channel letters", "Logo profiles", "Outdoor signs"] },
      { id: "board", name: "Sign Board Fabrication", image: "outdoor", icon: "board", desc: "Custom-fabricated sign boards and frames, produced to your dimensions and finished for lasting presentation.", apps: ["Fascia boards", "Pylon signs", "Directional signs"] },
      { id: "laser", name: "CO₂ Laser Cutting", image: "reception", icon: "cut", desc: "Precise cutting of acrylic and other suitable materials for letters, logos, panels and detailed shapes.", apps: ["Acrylic letters", "Logo cut-outs", "Display panels"] },
    ],
  },
  {
    id: "printing", title: "Printing Solutions", image: "print",
    blurb: "Large and small format printing handled in-house for promotions, boards and branded collateral.",
    items: [
      { id: "flex", name: "Flex & Cloth Printing", image: "print", icon: "print", desc: "Large-format flex and cloth prints for hoardings, banners and event branding.", apps: ["Hoardings", "Banners", "Event backdrops"] },
      { id: "eco", name: "Eco-Solvent Printing", image: "print-station", icon: "print", desc: "Durable, vivid digital prints for indoor and outdoor graphics using eco-solvent inks.", apps: ["Vinyl graphics", "Wall branding", "Vehicle graphics"] },
      { id: "a3", name: "A3 Laser Printing", image: "workspace", icon: "print", desc: "Crisp small-format printing for documents, flyers and presentation material.", apps: ["Flyers", "Brochures", "Office stationery"] },
    ],
  },
  {
    id: "promotion", title: "Advertising & Promotion", image: "outdoor",
    blurb: "Visibility support that goes beyond production, helping your brand be seen and remembered.",
    items: [
      { id: "adv", name: "Advertising", image: "outdoor", icon: "mega", desc: "Outdoor and in-store advertising formats that place your message where customers will see it.", apps: ["Outdoor boards", "In-store displays"] },
      { id: "mkt", name: "Marketing", image: "consultation", icon: "mega", desc: "Branded materials and visual direction that support your marketing efforts.", apps: ["Brand collateral", "Campaign graphics"] },
      { id: "promo", name: "Promotional Services", image: "studio", icon: "mega", desc: "Promotional printing and display items for launches, offers and events.", apps: ["Launches", "Offers", "Exhibitions"] },
      { id: "pub", name: "Business Publicity", image: "boardroom", icon: "mega", desc: "Practical publicity solutions that raise the local profile of your business.", apps: ["Local visibility", "Brand awareness"] },
    ],
  },
];

export type Work = { _id?: string; title: string; image: string; tags: string[]; order?: number };
export const WORKS: Work[] = [
  { title: "Illuminated facade signage", image: "hero", tags: ["3D Signage", "LED Letters", "Signage"] },
  { title: "Executive room logo wall", image: "boardroom", tags: ["Commercial Branding", "3D Signage", "Signage"] },
  { title: "Reception branding & interior", image: "reception", tags: ["Branding", "Sign Boards", "Commercial Branding"] },
  { title: "Daylight exterior storefront", image: "outdoor", tags: ["Advertising", "Sign Boards", "Signage"] },
  { title: "In-house printing studio", image: "print", tags: ["Printing", "Advertising"] },
  { title: "Production & print counter", image: "print-station", tags: ["Printing", "Fabrication"] },
  { title: "Design & client consultation studio", image: "studio", tags: ["Branding", "Commercial Branding"] },
];

export type Machine = { _id?: string; name: string; type: string; image: string; description: string; order?: number };
export const MACHINERY: Machine[] = [
  {
    name: "C8-1024iPLUS",
    type: "Digital Inkjet Printer",
    image: "print",
    description: "Large-format digital printing for banners, vinyl, flex and cloth, with a focus on sharp detail and colour consistency.",
  },
  {
    name: "A130",
    type: "Aluminium Channel Letter Bending Machine",
    image: "boardroom",
    description: "Forms aluminium channel strips into clean letter profiles for 3D channel letters and illuminated signs.",
  },
  {
    name: "1325",
    type: "CO₂ Laser Cutting Machine",
    image: "reception",
    description: "Precision cutting of acrylic and other suitable sheet materials for letters, logos, panels and custom shapes.",
  },
];

export type EnquiryPayload = {
  name: string;
  phone: string;
  email: string;
  service: string;
  msg: string;
};

export type EnquiryRecord = EnquiryPayload & {
  _id: string;
  reference: string;
  status: "new" | "contacted" | "quoted" | "completed" | "archived";
  notes?: string;
  createdAt: string;
  updatedAt?: string;
};
