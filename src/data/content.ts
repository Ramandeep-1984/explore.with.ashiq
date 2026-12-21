import { INSTAGRAM_URL, WHATSAPP_URL } from "./brand";
import { PHOTOGRAPHS, PLATES, type PhotoId, type PlateId } from "./images";

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT_PARAGRAPHS = [
  "Hello, I'm Ashiq, from Chandoosa, Baramulla, Kashmir.",
  "With over eight years of experience exploring Gulmarg, I have developed a deep passion for its mountains, winter landscapes and adventures.",
  "I enjoy photography, creating Instagram reels, cinematic videography, video editing, skiing and snowboarding.",
  "For me, Gulmarg is more than just a destination. It is a place filled with unforgettable landscapes, exciting adventures and beautiful memories.",
  "Through Explore with Ashiq, I want to help travellers experience the natural beauty of Gulmarg, discover its adventures and create memories worth keeping.",
] as const;

export const ABOUT_STATS = [
  { value: "8+", label: "Years Exploring Gulmarg" },
  { value: "6", label: "Languages" },
  { icon: "camera", label: "Photography & Videography" },
  { icon: "snow", label: "Winter Adventure Enthusiast" },
] as const;

/* ------------------------------------------------------------------ */
/* Experiences                                                         */
/* ------------------------------------------------------------------ */

export type Availability = "personal" | "coordinated" | "weather";

export type Experience = {
  id: string;
  index: string;
  title: string;
  description: string;
  note?: string;
  photoId: PhotoId;
  availability: Availability;
  availabilityLabel: string;
  enquiry: { label: string; href: string };
};

export const AVAILABILITY_LABELS: Record<Availability, string> = {
  personal: "Personally by Ashiq",
  coordinated: "With independent operators",
  weather: "Season & weather dependent",
};

export const EXPERIENCES: Experience[] = [
  {
    id: "photography",
    index: "01",
    title: "Photography & Photoshoots",
    description:
      "Capture beautiful memories against Gulmarg's snow-covered mountains and scenic landscapes.",
    photoId: "lonePine",
    availability: "personal",
    availabilityLabel: AVAILABILITY_LABELS.personal,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
  {
    id: "reels",
    index: "02",
    title: "Instagram Reels",
    description: "Creative short-form videos and memorable travel reels.",
    photoId: "ridingIntoSun",
    availability: "personal",
    availabilityLabel: AVAILABILITY_LABELS.personal,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
  {
    id: "videography",
    index: "03",
    title: "Cinematic Videography",
    description:
      "Capture the beauty of mountain landscapes and travel experiences through cinematic video.",
    photoId: "snowForest",
    availability: "personal",
    availabilityLabel: AVAILABILITY_LABELS.personal,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
  {
    id: "editing",
    index: "04",
    title: "Video Editing",
    description:
      "Professional-looking edits for travel videos and social media content.",
    photoId: "villageDusk",
    availability: "personal",
    availabilityLabel: AVAILABILITY_LABELS.personal,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
  {
    id: "skiing",
    index: "05",
    title: "Skiing",
    description: "Explore the excitement of skiing in Gulmarg.",
    note: "Skiing instruction and guided runs are arranged through independent, qualified operators and depend on snow, weather, permissions and seasonal availability. Ashiq can help you connect and plan.",
    photoId: "powderSpray",
    availability: "coordinated",
    availabilityLabel: AVAILABILITY_LABELS.coordinated,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
  {
    id: "snowboarding",
    index: "06",
    title: "Snowboarding",
    description: "Showcase the excitement of snowboarding and winter sports.",
    note: "Snowboarding sessions are run with independent operators and depend on snow conditions, equipment and seasonal availability.",
    photoId: "walkingWithBoard",
    availability: "coordinated",
    availabilityLabel: AVAILABILITY_LABELS.coordinated,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
  {
    id: "winter",
    index: "07",
    title: "Winter Adventures",
    description:
      "Discover snow-covered landscapes and seasonal mountain experiences.",
    note: "Every winter outing depends on snow, weather and local conditions on the day.",
    photoId: "boardAtRedCar",
    availability: "weather",
    availabilityLabel: AVAILABILITY_LABELS.weather,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
  {
    id: "guidance",
    index: "08",
    title: "Local Exploration & Travel Guidance",
    description: "Explore Gulmarg and its surroundings with local insight.",
    photoId: "villageWithBoard",
    availability: "personal",
    availabilityLabel: AVAILABILITY_LABELS.personal,
    enquiry: { label: "Enquire", href: WHATSAPP_URL },
  },
];

/* ------------------------------------------------------------------ */
/* Destinations                                                        */
/* ------------------------------------------------------------------ */

export type Destination = {
  id: string;
  index: string;
  name: string;
  description: string;
  image: { src: string; alt: string; caption: string; credit: string };
  fromAshiq: boolean;
};

export const DESTINATIONS: Destination[] = [
  {
    id: "gulmarg",
    index: "01",
    name: "Gulmarg",
    description:
      "A high meadow town wrapped in pine forest and snow, and the starting point for everything Ashiq explores. Meadows give way to deep snow and ski slopes through the winter. Access and conditions change with the season.",
    image: PHOTOGRAPHS.lonePine,
    fromAshiq: true,
  },
  {
    id: "apharwat",
    index: "02",
    name: "Apharwat Peak",
    description:
      "A high ridge above Gulmarg known for wide open snow bowls and long descents. Going higher depends on the weather, snow conditions and the permissions of the day.",
    image: PHOTOGRAPHS.walkingWithBoard,
    fromAshiq: true,
  },
  {
    id: "gondola",
    index: "03",
    name: "Gulmarg Gondola",
    description:
      "One of the highest cable cars in the world, running in stages from Gulmarg up toward Kongdoori and Apharwat. Operating schedules, tickets and route availability are set by the authorities and change with weather and season.",
    image: PLATES.gondolaRidge,
    fromAshiq: false,
  },
  {
    id: "khilanmarg",
    index: "04",
    name: "Khilanmarg",
    description:
      "An open ridge above Gulmarg — a flower meadow in summer and a snow basin in winter, with long views across the Pir Panjal range.",
    image: PHOTOGRAPHS.snowForest,
    fromAshiq: true,
  },
  {
    id: "drung",
    index: "05",
    name: "Drung Waterfall",
    description:
      "A cascade of falling water and winter ice near Tangmarg, reached on foot from the road. The approach is snowbound and slippery when the cold sets in.",
    image: PLATES.drungWaterfall,
    fromAshiq: false,
  },
  {
    id: "tangmarg",
    index: "06",
    name: "Tangmarg",
    description:
      "The forested town at the foot of the Gulmarg road, where the climb into the mountains begins. Roads here are weather-dependent through winter.",
    image: PLATES.tangmargRoad,
    fromAshiq: false,
  },
];

export const DESTINATION_NOTE =
  "Access, weather, operating schedules and seasonal conditions can change at any time — Ashiq shares current local information when you plan your visit. Photographs marked “Photograph by Ashiq” are his own; illustrative winter scenes are used where he has no photograph of a place on file.";

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export type GalleryTag = "winter" | "snowboarding" | "mountain" | "photography";

export const GALLERY_FILTERS: { id: "all" | GalleryTag; label: string }[] = [
  { id: "all", label: "All" },
  { id: "winter", label: "Winter Adventures" },
  { id: "snowboarding", label: "Snowboarding" },
  { id: "mountain", label: "Mountain Views" },
  { id: "photography", label: "Photography" },
];

export type GalleryItem = {
  id: PhotoId;
  tags: GalleryTag[];
  /** Cropped display ratio that gives the masonry its rhythm. */
  aspect: "aspect-[3/4]" | "aspect-[4/5]" | "aspect-square";
};

export const GALLERY: GalleryItem[] = [
  { id: "ridingIntoSun", tags: ["snowboarding", "mountain", "photography", "winter"], aspect: "aspect-[3/4]" },
  { id: "snowForest", tags: ["mountain", "photography", "winter"], aspect: "aspect-[4/5]" },
  { id: "powderSpray", tags: ["snowboarding", "mountain", "winter"], aspect: "aspect-[3/4]" },
  { id: "villageWithBoard", tags: ["snowboarding", "winter"], aspect: "aspect-square" },
  { id: "walkingWithBoard", tags: ["snowboarding", "winter"], aspect: "aspect-[3/4]" },
  { id: "lonePine", tags: ["mountain", "photography", "winter"], aspect: "aspect-[4/5]" },
  { id: "boardAtRedCar", tags: ["snowboarding", "winter"], aspect: "aspect-[3/4]" },
  { id: "villageDusk", tags: ["snowboarding", "winter", "photography"], aspect: "aspect-square" },
];

/* ------------------------------------------------------------------ */
/* Why explore with Ashiq                                              */
/* ------------------------------------------------------------------ */

export const WHY_POINTS = [
  { icon: "mountain", title: "8+ Years Exploring Gulmarg", text: "More than eight years spent learning its slopes, meadows and moods." },
  { icon: "heart", title: "A Genuine Connection to Kashmir", text: "Born at Chandoosa, Baramulla — the mountains are home, not a workplace." },
  { icon: "map", title: "Local Knowledge", text: "What the guidebooks miss: where to stand, when to go, how the day feels." },
  { icon: "languages", title: "Six Languages", text: "English, Hindi, Urdu, Kashmiri, Punjabi and Gojri." },
  { icon: "camera", title: "Photography & Videography", text: "A working eye for stills, reels, cinematic video and editing." },
  { icon: "snowflake", title: "Skiing & Snowboarding", text: "A winter enthusiast who spends his own season on the snow." },
  { icon: "message", title: "Personal Communication", text: "You talk to Ashiq himself — no call centre, no middle layer." },
  { icon: "sparkles", title: "Memorable Experiences", text: "The plan is built around moments worth keeping, not a fixed package." },
] as const;

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const CONTACT_ROWS = [
  // Displays the phone number itself, so it uses the direct wa.me link.
  { label: "WhatsApp", value: "+91 6006912474", href: WHATSAPP_URL },
  { label: "Instagram", value: "@ashiiq.alii", href: INSTAGRAM_URL },
  { label: "Location", value: "Chandoosa, Baramulla, Kashmir, India" },
  { label: "Languages", value: "English · Hindi · Urdu · Kashmiri · Punjabi · Gojri" },
] as const;
