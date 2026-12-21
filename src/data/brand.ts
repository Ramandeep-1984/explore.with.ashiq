/**
 * Centralised brand + contact configuration.
 * Everything a visitor can contact or navigate to lives here.
 */

export const SITE = {
  name: "Explore with Ashiq",
  guide: "Ashiq",
  title: "Explore with Ashiq | Discover Gulmarg, Kashmir",
  description:
    "Discover Gulmarg with Ashiq. Explore Kashmir's mountain landscapes, winter adventures, photography, snowboarding and unforgettable experiences.",
  tagline: "Born Around the Mountains. Inspired by Their Beauty.",
  /** Update this to your real production domain before going live. */
  url: "https://explore-with-ashiq.vercel.app",
  locale: "en_IN",
  themeColor: "#102522",
} as const;

export const OWNER = {
  name: "Ashiq",
  from: "Chandoosa, Baramulla, Kashmir",
  location: "Chandoosa, Baramulla, Kashmir, India",
  locationShort: "Chandoosa, Baramulla",
  region: "Kashmir, India",
  yearsExploring: "8+",
  languages: ["English", "Hindi", "Urdu", "Kashmiri", "Punjabi", "Gojri"],
} as const;

/**
 * Display-only contact details. The URLs themselves live in
 * WHATSAPP_URL / INSTAGRAM_URL above so each is defined exactly once.
 */
export const CONTACT = {
  whatsappNumber: "+91 6006912474",
  instagramHandle: "@ashiiq.alii",
  location: OWNER.location,
} as const;

/**
 * FINAL SOCIAL LINKS — supplied by the brand.
 * The exact WhatsApp URL and the Instagram profile below are the only
 * approved destinations for every social button on the site. Stored as a
 * literal string (never runtime-encoded, never rewritten) and rendered by a
 * plain <a href target="_blank" rel="noopener noreferrer"> with no
 * JavaScript interception of any kind.
 */
export const WHATSAPP_URL = "https://wa.me/+916006912474?s=p";

/** Approved Instagram profile URL. */
export const INSTAGRAM_URL = "https://www.instagram.com/ashiiq.alii/";

export const NAV = [
  { id: "home", label: "Home", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "experiences", label: "Experiences", index: "03" },
  { id: "destinations", label: "Destinations", index: "04" },
  { id: "gallery", label: "Gallery", index: "05" },
  { id: "why", label: "Why Ashiq", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
] as const;

/** Sections that use the dark alpine surface (drives rail + nav contrast). */
export const DARK_SECTIONS = ["home", "experiences", "contact"] as const;
