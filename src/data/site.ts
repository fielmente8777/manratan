import manifest from "./media-manifest.json";
import film from "../../public/media/walkthrough.json";
import { contact } from "@/utils/constent";

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

export type MediaKey = keyof typeof manifest;

export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** One photo from /public/media, with its real dimensions. */
export const photo = (key: MediaKey, alt: string): Photo => {
  const dimensions = manifest[key];
  if (!dimensions) {
    throw new Error(`Missing dimensions for media "${key}". Add this image to src/data/media-manifest.json.`);
  }
  const [width, height] = dimensions;
  return { src: `/media/${key}.webp`, width, height, alt };
};

export const video = {
  /** 1280x720 loop for laptops and tablets in landscape. */
  heroLoop: "/media/hero-loop.mp4",
  /** 720x1280 portrait cut of the same loop for phones. */
  heroLoopMobile: "/media/hero-loop-mobile.mp4",
  /** The full walkthrough film with sound, for "Watch the film" (same picture as the original, reordered to start at once). */
  walkthrough: "/media/web/manratan-film.mp4",
  /** The same film as the muted hero background, original 1080p picture without sound.
   * Phones use it too: the film is already light (1.2 Mbps), and a 720p copy came out no smaller. */
  heroBg: "/media/web/hero-film-1080.mp4",
  heroBgMobile: "/media/web/hero-film-1080.mp4",
  poster: "/final-view/first-light1.webp",
  /** The model walk (client footage IMG_5576.MP4): reception, a guest room, Swadika, the pool. 720x1280, graded, muted. */
  walk: "/media/walk.mp4",
  walkPoster: "/media/walk-poster.webp",
  /** Drone pull-back from a candlelit table to the whole Blue Diamond pool at night (client footage 1000239934.mp4), half speed, graded. */
  poolDinner: "/media/pool-dinner.mp4",
  poolDinnerPoster: "/media/pool-dinner-poster.webp",
};

/** Where the model walk goes, in seconds of walk.mp4 (cut points of the source edit). */
export const walkStops = [
  { title: "Reception", start: 0 },
  { title: "A guest room", start: 2.96 },
  { title: "Swadika", start: 5.48 },
  { title: "Blue Diamond pool", start: 8.84 },
];

export const walkthrough = film as {
  duration: number;
  chapters: { title: string; start: number }[];
};

/* ------------------------------------------------------------------ */
/* Resort facts                                                        */
/* Sources: Manratan Brochure FINAL (Drive), client feedback Nov 2026. */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Manratan Resort",
  place: "Narsinghgarh, Madhya Pradesh",
  short: "Narsinghgarh, MP",
  /** Official line from the brochure ("Where every heart finds its gem"). */
  tagline: "Where every heart finds its gem",
  /** Destination positioning, always with "Mini". */
  destination: "Narsinghgarh — The Mini Kashmir of Malwa",
  url: "https://manratanresort.com",
  contact,
  checkIn: "2:00 PM",
  checkOut: "11:00 AM",
};

export const navLinks = [
  { label: "Home", href: "/", image: { src: "/final-view/first-light1.webp", width: 1448, height: 1086, alt: "Manratan Resort facade and architecture" } },
  { label: "Our story", href: "/our-story", image: { src: "/final-view/first-light3.webp", width: 1448, height: 1086, alt: "Manratan Resort illuminated view" } },
  { label: "Rooms & suites", href: "/rooms-&-suites", image: { src: "/EGAMI/suite-a.webp", width: 1672, height: 941, alt: "Executive Suite at Manratan Resort" } },
  { label: "Weddings & Events", href: "/weddings-&-events", image: { src: "/harsh-event3.jpg", width: 1672, height: 941, alt: "Weddings and Celebrations at Manratan Resort" } },
  { label: "Gallery", href: "/gallery", image: { src: "/final-view/pool.jpeg", width: 1448, height: 1086, alt: "Blue Diamond pool at Manratan Resort" } },
  { label: "Journal", href: "/journal", image: { src: "/final-view/narsinghgarh1.webp", width: 1448, height: 1086, alt: "Narsinghgarh town and lake view" } },
  { label: "Contact Us", href: "/contact-us", image: { src: "/final-view/reception.webp", width: 1672, height: 941, alt: "Manratan Resort reception" } },
];

/* ------------------------------------------------------------------ */
/* Rooms (types and counts from the brochure)                          */
/* ------------------------------------------------------------------ */

export interface Room {
  id: string;
  slug: string;
  focus?: string;
  name: string;
  count: number;
  specs: string[];
  summary: string;
  intro: string;
  cover: Photo;
  hero: Photo;
  gallery: Photo[];
  amenities: string[];
  meta: { title: string; description: string; keywords: string[] };
}

export const rooms: Room[] = [
  {
    id: "room-1",
    slug: "deluxe-room",
    name: "Deluxe Room",
    count: 25,
    specs: ["Twin or double bed", "Garden view"],
    summary: "Calm, warm-lit rooms looking out over the gardens.",
    intro:
      "Warm wood, soft lighting and fresh linen, with a writing desk and a garden view. A comfortable base for a family visit or a wedding weekend.",
    cover: { src: "/EGAMI/deluxe-a.webp", width: 1672, height: 941, alt: "Deluxe Room with double bed, warm-lit curtains and a writing desk" },
    hero: { src: "/EGAMI/deluxe-a.webp", width: 1672, height: 941, alt: "Deluxe Room at Manratan Resort" },
    gallery: [
      { src: "/EGAMI/deluxe-a.webp", width: 1672, height: 941, alt: "Deluxe Room with double bed, writing desk and wall-mounted TV" },
      { src: "/EGAMI/deluxe-b.webp", width: 1672, height: 941, alt: "Deluxe Room with armchair and bedside table" },
      { src: "/EGAMI/deluxe-c.webp", width: 1672, height: 941, alt: "Deluxe Room spacious layout" },
      { src: "/EGAMI/deluxe-d.webp", width: 1672, height: 941, alt: "Deluxe Room comfortable seating and natural lighting" },
      { src: "/EGAMI/deluxe-e.webp", width: 941, height: 1672, alt: "Deluxe Room amenities and details" },
      { src: "/EGAMI/all-washroom-a.webp", width: 941, height: 1672, alt: "Deluxe Room en-suite washroom with modern fittings" },
      { src: "/EGAMI/all-washroom-b.webp", width: 941, height: 1672, alt: "Deluxe Room en-suite washroom with glass shower enclosure" },
      { src: "/EGAMI/all-washroom-c.webp", width: 941, height: 1672, alt: "Deluxe Room spacious washroom and vanity counter" },
    ],
    amenities: ["High-speed Wi-Fi", "Daily housekeeping", "In-room dining", "Air conditioning", "Tea & coffee maker", "24x7 Hot Water", "Toiletries"],
    meta: {
      title: "Deluxe Room in Narsinghgarh | Manratan Resort",
      description: "Garden-view Deluxe Room with a twin or double bed at Manratan Resort, Narsinghgarh. Wi-Fi, AC, tea and coffee maker, in-room dining and daily housekeeping.",
      keywords: ["Manratan Resort", "Deluxe Room", "Garden view room", "Narsinghgarh resort"],
    },
  },
  {
    id: "room-2",
    slug: "deluxe-interconnected-room",
    name: "Deluxe Interconnected Room",
    count: 12,
    specs: ["Two connected rooms", "Pool & garden view"],
    summary: "Two rooms behind one door, for families travelling together.",
    intro:
      "Two bedrooms joined by a connecting door, so a family or a group of friends can have their own space and still be together.",
    cover: { src: "/EGAMI/deluxe-interconnected-d.webp", width: 1672, height: 941, alt: "Deluxe Interconnected Room connected suite view" },
    hero: { src: "/EGAMI/deluxe-interconnected-d.webp", width: 1672, height: 941, alt: "Deluxe Interconnected Room at Manratan Resort" },
    gallery: [
      { src: "/EGAMI/deluxe-interconnected-d.webp", width: 1672, height: 941, alt: "Deluxe Interconnected Room connected suite view" },
      { src: "/EGAMI/deluxe-interconnected-c.webp", width: 941, height: 1412, alt: "Deluxe Interconnected Room vertical interior perspective" },
      { src: "/EGAMI/new-deluxe-interconnected-b.webp", width: 1672, height: 941, alt: "Two bedrooms joined by a connecting door" },
      { src: "/EGAMI/all-washroom-a.webp", width: 941, height: 1672, alt: "Deluxe Interconnected Room en-suite washroom with modern fittings" },
      { src: "/EGAMI/all-washroom-b.webp", width: 941, height: 1672, alt: "Deluxe Interconnected Room en-suite washroom with glass shower enclosure" },
      { src: "/EGAMI/all-washroom-c.webp", width: 941, height: 1672, alt: "Deluxe Interconnected Room spacious washroom and vanity counter" },
    ],
    amenities: ["High-speed Wi-Fi", "Daily housekeeping", "In-room dining", "Interconnected rooms", "Air conditioning", "Tea & coffee maker", "24x7 Hot Water", "Toiletries"],
    meta: {
      title: "Interconnected Family Rooms | Manratan Resort",
      description: "Two connected rooms with pool and garden views, made for families and groups, at Manratan Resort, Narsinghgarh. Wi-Fi, AC and in-room dining.",
      keywords: ["Manratan Resort", "Interconnected room", "Family room Narsinghgarh"],
    },
  },
  {
    id: "room-3",
    slug: "executive-family-room",
    name: "Executive Family Room",
    count: 8,
    specs: ["Twin beds", "Pool view"],
    summary: "Room for the whole family, with a view of the pool.",
    intro: "A larger room for families, with two beds, a seating corner, a work desk and a dark-marble bathroom.",
    cover: { src: "/EGAMI/exe-family-a.webp", width: 1672, height: 941, alt: "Executive Family Room spacious living view" },
    hero: { src: "/EGAMI/exe-family-a.webp", width: 1672, height: 941, alt: "Executive Family Room at Manratan Resort" },
    gallery: [
      { src: "/EGAMI/exe-family-a.webp", width: 1672, height: 941, alt: "Executive Family Room spacious living view" },
      { src: "/EGAMI/exe-family-b.webp", width: 1672, height: 941, alt: "Executive Family Room twin bed setup and lighting" },
      { src: "/EGAMI/exe-family-c.webp", width: 2048, height: 1536, alt: "Executive Family Room comfortable interior and seating corner" },
      { src: "/EGAMI/exe-family-d.webp", width: 1672, height: 941, alt: "Executive Family Room ambient lighting and styling" },
      { src: "/EGAMI/exe-family-e.webp", width: 1672, height: 941, alt: "Executive Family Room wide interior view" },
      { src: "/EGAMI/all-washroom-a.webp", width: 941, height: 1672, alt: "Executive Family Room en-suite washroom with modern fittings" },
      { src: "/EGAMI/all-washroom-b.webp", width: 941, height: 1672, alt: "Executive Family Room en-suite washroom with glass shower enclosure" },
      { src: "/EGAMI/all-washroom-c.webp", width: 941, height: 1672, alt: "Executive Family Room spacious washroom and vanity counter" },
    ],
    amenities: ["High-speed Wi-Fi", "Daily housekeeping", "In-room dining", "Pool view", "Air conditioning", "Tea & coffee maker", "24x7 Hot Water", "Toiletries"],
    meta: {
      title: "Executive Family Room with Pool View | Manratan Resort",
      description: "Pool-view Executive Family Room with twin beds at Manratan Resort, Narsinghgarh, Madhya Pradesh. Wi-Fi, AC, in-room dining and daily housekeeping.",
      keywords: ["Manratan Resort", "Executive room", "Family room", "Pool view room"],
    },
  },
  {
    id: "room-4",
    slug: "premium-room",
    name: "Premium Room",
    count: 16,
    specs: ["King bed", "Sofa-cum-bed", "Nature view"],
    summary: "A king bed, a sofa-cum-bed by the window and the hills beyond.",
    intro:
      "A king bed and a sofa that opens into a second bed, set by a wide window over the green beyond. Easy for couples, and for a small family too.",
    cover: { src: "/EGAMI/perimum-a.webp", width: 1672, height: 941, alt: "Premium Room contemporary king bedroom view" },
    hero: { src: "/EGAMI/perimum-a.webp", width: 1672, height: 941, alt: "Premium Room contemporary king bedroom view" },
    gallery: [
      { src: "/EGAMI/perimum-a.webp", width: 1672, height: 941, alt: "Premium Room contemporary king bedroom view" },
      { src: "/EGAMI/perimum-b.webp", width: 1448, height: 1086, alt: "Premium Room plush seating and bedroom view" },
      { src: "/EGAMI/premium-3-new.webp", width: 1448, height: 1086, alt: "Premium Room wide interior with sofa-cum-bed" },
      { src: "/EGAMI/premium-d.webp", width: 1152, height: 2048, alt: "Premium Room elegant interior vertical perspective" },
      { src: "/EGAMI/premium-e.webp", width: 1152, height: 2048, alt: "Premium Room lighting and decor details" },
      { src: "/EGAMI/all-washroom-a.webp", width: 941, height: 1672, alt: "Premium Room en-suite washroom with modern fittings" },
      { src: "/EGAMI/all-washroom-b.webp", width: 941, height: 1672, alt: "Premium Room en-suite washroom with glass shower enclosure" },
      { src: "/EGAMI/all-washroom-c.webp", width: 941, height: 1672, alt: "Premium Room spacious washroom and vanity counter" },
    ],
    amenities: ["High-speed Wi-Fi", "Daily housekeeping", "In-room dining", "Sofa-cum-bed", "Air conditioning", "Tea & coffee maker", "24x7 Hot Water", "Toiletries"],
    meta: {
      title: "Premium Room with King Bed | Manratan Resort, Narsinghgarh",
      description: "Nature-view Premium Room with a king bed and a sofa-cum-bed, easy for couples or a small family, at Manratan Resort, Narsinghgarh.",
      keywords: ["Manratan Resort", "Premium Room", "Sofa cum bed room", "Nature view room"],
    },
  },
  {
    id: "room-5",
    slug: "executive-suite",
    name: "Executive Suite",
    count: 2,
    specs: ["Master bedroom", "Private living room", "Panoramic view"],
    summary: "A separate living room, a white-marble bath and the widest view in the house.",
    intro:
      "Our two finest rooms: a private living room, a master bedroom dressed in Manratan linen, a white-marble bathroom and wide windows over the resort and the hills.",
    cover: { src: "/EGAMI/suite-a.webp", width: 1672, height: 941, alt: "Executive Suite luxurious bedroom view" },
    hero: { src: "/EGAMI/suite-a.webp", width: 1672, height: 941, alt: "Executive Suite at Manratan Resort" },
    gallery: [
      { src: "/EGAMI/suite-a.webp", width: 1672, height: 941, alt: "Executive Suite luxurious bedroom view" },
      { src: "/EGAMI/suite-b.webp", width: 1672, height: 941, alt: "Executive Suite spacious living and bedroom interior" },
      { src: "/EGAMI/suite-c.webp", width: 941, height: 1672, alt: "Executive Suite vertical luxury styling detail" },
      { src: "/EGAMI/suite-d.webp", width: 941, height: 1672, alt: "Executive Suite cozy corner and warm lighting" },
      { src: "/EGAMI/suite-e.webp", width: 1448, height: 1086, alt: "Executive Suite grand suite seating view" },
      { src: "/EGAMI/suite-f.webp", width: 2048, height: 1536, alt: "Executive Suite private living room lounge" },
      { src: "/EGAMI/suite-g.webp", width: 1152, height: 2048, alt: "Executive Suite wardrobe and ambient interior details" },
      { src: "/EGAMI/suite-m.webp", width: 1672, height: 941, alt: "Executive Suite wide panoramic room layout" },
      { src: "/EGAMI/suite-n.webp", width: 1672, height: 941, alt: "Executive Suite refined seating and decor" },
      { src: "/EGAMI/suite-o.webp", width: 941, height: 1672, alt: "Executive Suite tall window and curtain styling" },
      { src: "/EGAMI/suite-washroom-a.webp", width: 1448, height: 1086, alt: "Executive Suite en-suite marble washroom" },
      { src: "/EGAMI/suite-washroom-b.webp", width: 1086, height: 1448, alt: "Executive Suite spacious washroom with premium vanity" },
    ],
    amenities: ["High-speed Wi-Fi", "Daily housekeeping", "In-room dining", "Private living room", "Air conditioning", "Tea & coffee maker", "24x7 Hot Water", "Toiletries"],
    meta: {
      title: "Executive Suite in Narsinghgarh | Manratan Resort",
      description: "The Executive Suite at Manratan Resort, Narsinghgarh: a master bedroom, a private living room and panoramic views. One of only two suites at the resort.",
      keywords: ["Manratan Resort", "Executive Suite", "Luxury suite Narsinghgarh"],
    },
  },
];

/** Presentation order: lead with the Executive Suite, then Premium through Deluxe. Room IDs remain unchanged for existing URLs. */
export const roomsPremiumFirst: Room[] = [...rooms].reverse();

export const getRoom = (id: string) => rooms.find((r) => r.id === id || r.slug === id);

/* ------------------------------------------------------------------ */
/* Celebration venues (capacities from the brochure)                   */
/* ------------------------------------------------------------------ */

export const venues = [
  {
    name: "Blue Sapphire",
    kind: "Banquet hall · 300–400 guests",
    detail: "Chandeliers and a sapphire carpet, for weddings, sangeet, mehendi, haldi, receptions and corporate events",
    image: photo("blue-sapphire-full", "Blue Sapphire banquet hall fully set for a celebration"),
  },
  {
    name: "Golden Sapphire",
    kind: "Banquet hall · 25–80 guests",
    detail: "An intimate hall for birthdays, anniversaries, engagements and meetings, with a projector provided",
    image: photo("golden-sapphire", "Golden Sapphire hall set in black and gold with balloon decor"),
  },
  {
    name: "Blue Diamond",
    kind: "Poolside · 300–400 guests",
    detail: "Sundowners, poolside parties, pre-wedding mixers, candlelight dinners and proposals by the water",
    image: photo("pool-dusk", "Blue Diamond pool from above at dusk, lights on"),
    video: {
      src: video.poolDinner,
      poster: video.poolDinnerPoster,
      alt: "A couple at a candlelit table by the Blue Diamond pool at night, the camera rising to show the whole lit pool",
    },
  },
  {
    name: "Sky Lawn",
    kind: "Open-air terrace · up to 20 guests",
    detail: "An intimate open-air space for private celebrations and small gatherings",
    image: photo("skylawn-sunset", "Sky Lawn lounge at sunset"),
  },
];

/** Our largest venue (no photograph supplied yet). */
export const redCoral = {
  name: "Red Coral Lawn",
  kind: "Open-air lawn · 500–4,000 guests",
  detail: "Grand weddings, receptions, musical evenings, festivals and large corporate events under the open sky",
};

/* ------------------------------------------------------------------ */
/* Amenities                                                           */
/* Pooja Room and Parlour Room: brochure room list. Poolside dinners   */
/* and proposals: client message, 5 Nov 2026. Venue figures: brochure. */
/* ------------------------------------------------------------------ */

export type AmenityIcon =
  | "pooja"
  | "parlour"
  | "pool"
  | "candle"
  | "dining"
  | "hall"
  | "lawn"
  | "terrace"
  | "bed"
  | "wifi"
  | "parking"
  | "front-desk"
  | "room-service"
  | "garden"
  | "laundry"
  | "breakfast"
  | "security"
  | "lift"
  | "toiletries";

export const amenities: { name: string; note: string; icon: AmenityIcon; featured?: boolean; href?: string }[] = [
  { name: "Swadika restaurant", note: "Pure vegetarian, multi-cuisine dining for 80 to 100 guests.", icon: "dining" },
  { name: "Outdoor swimming pool", note: "The open-air Blue Diamond pool.", icon: "pool" },
  { name: "Free Wi-Fi", note: "High-speed Wi-Fi during your stay.", icon: "wifi" },
  { name: "Free parking", note: "On-site parking for guests.", icon: "parking" },
  { name: "24-hour front desk", note: "Round-the-clock reception and assistance.", icon: "front-desk" },
  { name: "Room service", note: "In-room dining and attentive service.", icon: "room-service" },
  { name: "Banquet & conference facilities", note: "Blue Sapphire and Golden Sapphire halls, with a projector provided.", icon: "hall" },
  { name: "Garden & outdoor event space", note: "Red Coral Lawn and Sky Lawn for open-air celebrations.", icon: "garden" },
  { name: "Laundry service", note: "Professional laundry and garment care services.", icon: "laundry" },
  { name: "Breakfast", note: "Freshly prepared wholesome breakfast spread.", icon: "breakfast" },
  { name: "Security & surveillance", note: "Round-the-clock CCTV surveillance and guest safety.", icon: "security" },
  { name: "Lift", note: "Elevator access connecting all guest room floors.", icon: "lift" },
  { name: "Toiletries", note: "Complimentary luxury bath and personal care amenities.", icon: "toiletries" },
];

/* ------------------------------------------------------------------ */
/* Narsinghgarh                                                        */
/* Facts: Rajgarh district (rajgarh.nic.in), Wikipedia "Narsinghgarh,  */
/* Madhya Pradesh", MP Tourism. Fort first, by client direction.       */
/* ------------------------------------------------------------------ */

export interface Place {
  name: string;
  where: string;
  note: string;
  image: Photo | null;
  facts?: string[];
  /** Waiting on the client: shown in the change log, not on the site. */
  pending?: string;
}

export const fort: Place = {
  name: "Narsinghgarh Fort",
  where: "350 feet above the town and Paras Ram Sagar",
  note:
    "The fort-palace of the Narsinghgarh rulers, raised in the late seventeenth century and their home until 1962. Its walls are mirrored in Paras Ram Sagar below, and from its ramparts the whole town opens out between the lake and the hills.",
  facts: ["304 rooms", "4 halls", "12 courtyards", "64 verandahs"],
  // No genuine photograph of the fort has been supplied yet; the site shows a typographic panel until it is.
  image: null,
  pending: "Genuine photograph of Narsinghgarh Fort (Drive: Vanisha › Narsinghgarh drone set, needs a web-size export)",
};

export const nearby: { featured: Place[]; more: { name: string; note: string }[] } = {
  featured: [
    {
      name: "Jal Mandir",
      where: "In Paras Ram Sagar",
      note: "A temple standing in the middle of the lake named for the town's founder, reached along a narrow causeway. At its best at sunset.",
      image: photo("ngh-lake-temple", "Jal Mandir in Paras Ram Sagar at sunset"),
    },
    {
      name: "Narsinghgarh and its lake",
      where: "The old town around Paras Ram Sagar",
      note: "Rooftops wrapped around the water and green hills on every side: the view behind the name, the Mini Kashmir of Malwa.",
      image: photo("ngh-lake-town", "Narsinghgarh town around Paras Ram Sagar, seen from above"),
    },
    {
      name: "Bara Khambha",
      where: "On the grasslands near Narsinghgarh",
      note: "A carved stone pillared pavilion standing alone on open grassland, at its best in the golden hour.",
      image: photo("ngh-chhatri", "Bara Khambha, a carved stone pillared pavilion on grassland at sunset"),
      pending: "Name per client. MP Tourism lists a pillared 'Solah Khamba' in the sanctuary; client to confirm name and spelling.",
    },
  ],
  more: [
    {
      name: "Chidikho Wildlife Sanctuary",
      note: "About 57 sq km of forest around Chidikho Lake, set aside in 1978, with peacocks, chital, sambar, nilgai and migratory birds.",
    },
    {
      name: "Baijnath Mahadeo Temple",
      note: "A temple on the heights above the town, with a wide view over the lakes, green hills and farmland, loveliest in autumn.",
    },
    {
      name: "Sanka Shyamji Temple",
      note: "A 16th–17th century temple in Sanka village near Kotra, where the Shyamji-ka-mela is held every year in the month of Magh.",
    },
    {
      name: "Getting here",
      note: "Bhopal airport is about 70 km away (around 1.5 hours) and the railway station about 30 km (around 30 minutes). Indore is about 210 km.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* Every photo appears once, in the category it belongs to.            */
/* ------------------------------------------------------------------ */

export const galleryCategories = [
  { label: "All Images", slug: "all" },
  { label: "Exterior", slug: "exterior" },
  { label: "Reception", slug: "reception" },
  { label: "Rooms", slug: "rooms" },
  { label: "Lobby", slug: "lobby" },
  { label: "Swadika", slug: "swadika" },
  { label: "Banquet", slug: "banquet" },
  { label: "Swimming Pool", slug: "swimming-pool" },
  { label: "Sky Lawn", slug: "sky-lawn" },
  { label: "Parlour Room", slug: "parlour-room" },
  { label: "Lifestyle", slug: "lifestyle" },
  { label: "Candlelight Dinners & Proposals", slug: "candlelight-dinners-proposals" },
  { label: "Narsinghgarh", slug: "narsinghgarh" },
  // { label: "Nearby attractions", slug: "nearby-attractions" },
] as const;

export type GallerySlug = (typeof galleryCategories)[number]["slug"];
export type GalleryCategory = Exclude<(typeof galleryCategories)[number]["label"], "All" | "All Images">;

const g = (category: GalleryCategory, key: MediaKey, alt: string) => ({ category, ...photo(key, alt) });
const gDirect = (category: GalleryCategory, src: string, width: number, height: number, alt: string) => ({
  category,
  src,
  width,
  height,
  alt,
});

export const gallery = [
  // g("Nearby attractions", "ngh-lake-temple", "Jal Mandir in Paras Ram Sagar at sunset"),
  // g("Swimming pool", "pool-day", "Blue Diamond pool in daylight, from above"),
  // g("Nearby attractions", "ngh-lake-town", "Narsinghgarh and Paras Ram Sagar from above"),
  // g("Nearby attractions", "ngh-chhatri", "Bara Khambha on the grasslands at sunset"),
  gDirect("Exterior", "/final-view/first-light1.webp", 1448, 1086, "Manratan Resort facade and architecture"),
  gDirect("Reception", "/harsh-lobby1.webp", 1672, 941, "Grand resort lobby and foyer at Manratan Resort"),
  gDirect("Rooms", "/EGAMI/deluxe-a.webp", 1672, 941, "Deluxe Room with double bed, writing desk and wall-mounted TV"),
  gDirect("Lobby", "/harsh-lobby4.webp", 1672, 941, "Warm hospitality and reception lounge"),
  gDirect("Exterior", "/final-view/first-light2.webp", 1448, 1086, "Manratan Resort building illuminated at dusk"),
  gDirect("Banquet", "/harsh-event1.jpg", 1672, 941, "Grand event celebration and stage setup at Manratan Resort"),
  // g("Swimming pool", "pool-friends-wide", "Two friends sitting at the pool edge"),
  gDirect("Reception", "/harsh-lobby2.webp", 1672, 941, "Elegant reception desk and check-in lobby foyer"),
  gDirect("Rooms", "/EGAMI/deluxe-b.webp", 1672, 941, "Deluxe Room with armchair and bedside table"),
  gDirect("Lobby", "/new-lobby -a.webp", 4096, 2305, "Manratan Resort grand lobby entrance and seating"),
  gDirect("Swadika", "/new-web/dining_11zon.webp", 1672, 941, "Swadika restaurant dining hall"),
  gDirect("Exterior", "/final-view/first-light3.webp", 1448, 1086, "Manratan Resort scenic exterior grounds"),
  gDirect("Reception", "/harsh-lobby3.webp", 1672, 941, "Luxurious lobby seating area and ambient design"),
  gDirect("Swimming Pool", "/harsh-new-pool.webp", 1401, 836, "Blue Diamond swimming pool at Manratan Resort"),
  gDirect("Lobby", "/new-lobby -b.webp", 4096, 3072, "Elegant resort reception and lobby lounge design"),
  gDirect("Exterior", "/gallery1.webp", 1448, 1086, "Manratan Resort illuminated facade and gardens at night"),
  gDirect("Rooms", "/EGAMI/deluxe-c.webp", 1672, 941, "Deluxe Room spacious layout"),
  gDirect("Banquet", "/harsh-event2.jpg", 1672, 941, "Royal wedding event decor and illumination"),
  gDirect("Reception", "/harsh-lobby5.webp", 1672, 941, "Lobby lounge with crystal chandeliers and seating"),
  gDirect("Exterior", "/gallery3.webp", 1448, 1086, "Manratan Resort grounds and driveway at night"),
  gDirect("Lobby", "/new-lobby -c.webp", 4096, 2305, "Luxurious lobby interior and ambient illumination"),
  gDirect("Lifestyle", "/EGAMI/lifestyle-new-1.webp", 2048, 1152, "Resort lifestyle and leisure experience at Manratan"),
  gDirect("Rooms", "/EGAMI/deluxe-d.webp", 1672, 941, "Deluxe Room comfortable seating and natural lighting"),
  gDirect("Exterior", "/media/night/new-gallery-3.webp", 1448, 1086, "Manratan Resort front facade, Swadika entrance and fountain illuminated at night"),
  gDirect("Swadika", "/new-dining-new.webp", 1368, 1149, "Families dining at Swadika restaurant"),
  gDirect("Lobby", "/EGAMI/lobby-new-5.webp", 2048, 1536, "Manratan Resort lobby lounge seating and chandelier ambiance"),
  gDirect("Exterior", "/aboutpage/banner_11zon.webp", 1448, 1086, "Aerial daytime view of Manratan Resort and surrounding green fields"),
  gDirect("Banquet", "/EGAMI/new-banquet-a.webp", 900, 1600, "Decorated banquet hall chandelier and celebration setup"),
  gDirect("Rooms", "/EGAMI/deluxe-e.webp", 941, 1672, "Deluxe Room amenities and details"),
  gDirect("Lobby", "/EGAMI/lobby-new-6.webp", 2048, 1152, "Spacious resort lobby and contemporary architectural interior"),
  gDirect("Rooms", "/EGAMI/deluxe-interconnected-d.webp", 1672, 941, "Deluxe Interconnected Room connected suite view"),
  gDirect("Rooms", "/EGAMI/deluxe-interconnected-c.webp", 941, 1412, "Deluxe Interconnected Room vertical interior perspective"),
  gDirect("Banquet", "/harsh-event3.jpg", 1672, 941, "Luxury banquet hall celebration setup"),
  gDirect("Banquet", "/harsh-event4.jpg", 1672, 941, "Elegant festive event seating and stage"),
  gDirect("Rooms", "/EGAMI/new-deluxe-interconnected-b.webp", 1672, 941, "Two bedrooms joined by a connecting door"),
  gDirect("Swimming Pool", "/homopage/dining2_11zon.webp", 941, 1672, "Crystal clear pool waters and resort setting"),
  gDirect("Rooms", "/EGAMI/exe-family-a.webp", 1672, 941, "Executive Family Room spacious living view"),
  gDirect("Rooms", "/EGAMI/exe-family-b.webp", 1672, 941, "Executive Family Room twin bed setup and lighting"),
  gDirect("Swadika", "/restaurant/swadika3_11zon.webp", 1672, 941, "Swadika tables set for lunch"),
  gDirect("Sky Lawn", "/harsh-exterior.webp", 1448, 1086, "Sky Lawn open-air terrace lounge with red and yellow seating"),
  gDirect("Sky Lawn", "/moor-final/new-skylawn-a.webp", 1672, 941, "Sky Lawn sunset view overlooking the green hills of Narsinghgarh"),
  gDirect("Sky Lawn", "/moor-final/new-skylawn-b.webp", 1086, 1448, "Sky Lawn plush wicker lounge seating at golden hour"),
  gDirect("Banquet", "/harsh-event5.jpg", 1671, 941, "Spectacular event lighting and decorations"),
  gDirect("Banquet", "/EGAMI/new-banquet-b.webp", 900, 1600, "Festive banquet event lounge and floral decor"),
  gDirect("Rooms", "/EGAMI/exe-family-c.webp", 2048, 1536, "Executive Family Room comfortable interior and seating corner"),
  gDirect("Sky Lawn", "/harsh-exterior2.jpg", 1448, 1086, "Sky Lawn terrace lounge illuminated below the Manratan Resort facade at night"),
  gDirect("Sky Lawn", "/EGAMI/Skylawn-new-5.webp", 2048, 1536, "Sky Lawn open-air rooftop terrace lounge and seating"),
  gDirect("Sky Lawn", "/EGAMI/Skylawn-new-6.webp", 1448, 1086, "Sky Lawn panoramic rooftop lounge view"),
  gDirect("Parlour Room", "/moor-final/parlour-room.jpg", 941, 1672, "Bridal vanity and makeup Parlour Room with backlit mirror and seating"),
  gDirect("Parlour Room", "/EGAMI/parlour-room-new.webp", 1152, 2048, "Bridal vanity and makeup Parlour Room styling lounge"),
  gDirect("Swimming Pool", "/homopage/pool_11zon.webp", 1578, 996, "Blue Diamond pool lounge and open-air resort setting"),
  gDirect("Swimming Pool", "/harsh-pool2.jpeg", 1672, 941, "Scenic poolside view and lounge at Manratan Resort"),
  gDirect("Rooms", "/EGAMI/exe-family-d.webp", 1672, 941, "Executive Family Room ambient lighting and styling"),
  gDirect("Banquet", "/harsh-event6.jpg", 1672, 941, "Grand convention and celebration banquet"),
  // g("Lifestyle", "inter-3", "Guest at the desk of an interconnected room"),
  gDirect("Rooms", "/EGAMI/exe-family-e.webp", 1672, 941, "Executive Family Room wide interior view"),
  gDirect("Rooms", "/EGAMI/perimum-a.webp", 1672, 941, "Premium Room contemporary king bedroom view"),
  gDirect("Banquet", "/harsh-event7.jpg", 1672, 941, "Exquisite wedding mandap and floral setup"),
  gDirect("Banquet", "/EGAMI/new-banquet-c.webp", 900, 1600, "Evening wedding celebration and banquet lighting arrangement"),
  gDirect("Banquet", "/harsh-event8.jpg", 1672, 941, "Lavish gala dinner and celebration arrangements"),
  gDirect("Banquet", "/harsh-event9.jpg", 1672, 941, "Special milestone celebration and event ambiance"),
  gDirect("Swadika", "/dishes-1.webp", 941, 1672, "Artisan culinary dish at Swadika restaurant"),
  gDirect("Swadika", "/dishes-2.webp", 1672, 941, "Fresh gourmet vegetarian preparation"),
  gDirect("Swadika", "/dishes-3.webp", 941, 1672, "Signature gourmet specialty at Swadika"),
  gDirect("Swadika", "/dishes-5.webp", 941, 1672, "Authentic vegetarian delicacy"),
  gDirect("Swadika", "/dishes-7.webp", 941, 1672, "Flavorful Indian gourmet specialty"),
  gDirect("Rooms", "/EGAMI/perimum-b.webp", 1448, 1086, "Premium Room plush seating and bedroom view"),
  gDirect("Swadika", "/dishes-8.webp", 941, 1671, "Signature sweet and dessert selection"),
  gDirect("Rooms", "/EGAMI/premium-3-new.webp", 1448, 1086, "Premium Room wide interior with sofa-cum-bed"),
  gDirect("Rooms", "/EGAMI/premium-d.webp", 1152, 2048, "Premium Room elegant interior vertical perspective"),
  gDirect("Rooms", "/EGAMI/premium-e.webp", 1152, 2048, "Premium Room lighting and decor details"),
  gDirect("Rooms", "/EGAMI/suite-a.webp", 1672, 941, "Executive Suite luxurious bedroom view"),
  gDirect("Rooms", "/EGAMI/suite-b.webp", 1672, 941, "Executive Suite spacious living and bedroom interior"),
  gDirect("Swadika", "/dishes-9.webp", 1672, 941, "Sumptuous multi-cuisine dining spread"),
  gDirect("Swadika", "/dishes-10.webp", 1672, 941, "Grand Swadika restaurant dining presentation"),
  gDirect("Swadika", "/moor-final/Steaming-Sizzler.webp", 1672, 941, "Steaming hot sizzler prepared fresh at Swadika restaurant"),
  gDirect("Swadika", "/moor-final/Chef-penne Bowl.webp", 941, 1672, "Chef's signature penne bowl with fresh herbs and sauce"),
  gDirect("Swadika", "/moor-final/new-food.webp", 1672, 941, "Artisanal crispy starter platter garnished with bell peppers and dip at Swadika"),
  gDirect("Swadika", "/EGAMI/new-shadow-dining.webp", 897, 1067, "Artistic culinary plating with savoury rolls in rich spiced gravy at Swadika"),
  gDirect("Swadika", "/EGAMI/new-swadika-chef.webp", 1024, 1536, "Creamy penne pasta in a signature bowl with warm ambient lighting at Swadika"),
  gDirect("Rooms", "/EGAMI/suite-c.webp", 941, 1672, "Executive Suite vertical luxury styling detail"),
  gDirect("Rooms", "/EGAMI/suite-d.webp", 941, 1672, "Executive Suite cozy corner and warm lighting"),
  gDirect("Rooms", "/EGAMI/suite-e.webp", 1448, 1086, "Executive Suite grand suite seating view"),
  gDirect("Rooms", "/EGAMI/suite-f.webp", 2048, 1536, "Executive Suite private living room lounge"),
  gDirect("Rooms", "/EGAMI/suite-g.webp", 1152, 2048, "Executive Suite wardrobe and ambient interior details"),
  gDirect("Rooms", "/EGAMI/suite-m.webp", 1672, 941, "Executive Suite wide panoramic room layout"),
  gDirect("Rooms", "/EGAMI/suite-n.webp", 1672, 941, "Executive Suite refined seating and decor"),
  gDirect("Rooms", "/EGAMI/suite-o.webp", 941, 1672, "Executive Suite tall window and curtain styling"),
  g("Narsinghgarh", "mrw-narsinghghar-a", "Scenic view of historic Narsinghgarh"),
  gDirect("Narsinghgarh", "/new-mrw-narsinghghar-b.webp", 1558, 1009, "Heritage landmarks and architecture of Narsinghgarh"),
  g("Narsinghgarh", "mrw-narsinghghar-c", "Landscape and monuments of Narsinghgarh town"),
  g("Narsinghgarh", "mrw-narsinghghar-d", "Panoramic natural surroundings of Narsinghgarh"),
  g("Narsinghgarh", "mrw-narsinghghar-e", "Paras Ram Sagar lake and temples in Narsinghgarh"),
  g("Narsinghgarh", "mrw-narsinghghar-f", "Cultural heritage sites around Narsinghgarh"),
  g("Narsinghgarh", "mrw-narsinghghar-g", "Scenic valley and greenery of Narsinghgarh"),
  gDirect("Narsinghgarh", "/final-view/narsinghgarh1.webp", 1448, 1086, "Aerial golden-hour view of Narsinghgarh town, Paras Ram Sagar lake and hills"),
  gDirect("Lifestyle", "/EGAMI/lifestyle-new-2.webp", 2048, 1152, "Relaxing moments and scenic ambiance at the resort"),
  gDirect("Lifestyle", "/EGAMI/lifestyle-new-3.webp", 1152, 2048, "Guests enjoying peaceful outdoor resort setting"),
  gDirect("Lifestyle", "/EGAMI/lifestyle-new-4.webp", 2048, 1152, "Carefree leisure and hospitality at Manratan Resort"),
  gDirect("Lifestyle", "/EGAMI/lifestyle-new-5.webp", 1152, 2048, "Serene resort lifestyle and memorable stays"),
  gDirect("Lifestyle", "/EGAMI/lifestyle-new-6.webp", 1152, 2048, "Luxury leisure experiences and tranquil surroundings"),
  gDirect("Candlelight Dinners & Proposals", "/EGAMI/proposal-a.webp", 1672, 941, "Couple proposal celebration under floral poolside gazebo with sparklers at Manratan Resort"),
  gDirect("Candlelight Dinners & Proposals", "/EGAMI/candle-light-dinner-new-2.webp", 1672, 941, "Candlelight dinner and romantic poolside proposal at Manratan Resort"),
  gDirect("Candlelight Dinners & Proposals", "/EGAMI/proposal-b.webp", 1676, 939, "Romantic poolside proposal setup by the Blue Diamond pool at Manratan Resort"),
  gDirect("Candlelight Dinners & Proposals", "/EGAMI/candle-light-dinner-new-1.webp", 1122, 1402, "Candlelight dinner celebration setup by the Blue Diamond pool"),
  gDirect("Candlelight Dinners & Proposals", "/EGAMI/candle-light-b.webp", 2944, 4416, "Candlelight dinner and decorated table arrangement by the pool"),
  gDirect("Rooms", "/EGAMI/all-washroom-a.webp", 941, 1672, "Modern en-suite washroom with contemporary fittings"),
  gDirect("Rooms", "/EGAMI/all-washroom-b.webp", 941, 1672, "En-suite washroom with glass shower enclosure"),
  gDirect("Rooms", "/EGAMI/all-washroom-c.webp", 941, 1672, "Spacious en-suite washroom with vanity counter"),
  gDirect("Rooms", "/EGAMI/suite-washroom-a.webp", 1448, 1086, "Executive Suite en-suite marble washroom"),
  gDirect("Rooms", "/EGAMI/suite-washroom-b.webp", 1086, 1448, "Executive Suite spacious washroom with premium vanity"),

  // --- Removed Room Images (Commented out / Kept for reference) ---
  // g("Rooms", "mrw-deluxe-room-f", "Deluxe Room bathroom and dressing space"),
  // g("Rooms", "mrw-inter-room-c", "Deluxe Interconnected Room living and dressing area"),
  // g("Rooms", "mrw-inter-room-e", "Deluxe Interconnected Room contemporary en-suite bathroom"),
  // g("Rooms", "mrw-premium-room-b", "Premium Room panoramic bay window with plush seating"),
  // g("Rooms", "mrw-premium-room-e", "Premium Room contemporary dresser and workstation"),
  // g("Rooms", "suite-1", "Executive Suite bedroom with panoramic window"),
  // g("Rooms", "premium-2", "Premium Room with king bed and sofa by the window"),
  // g("Rooms", "suite-living", "Executive Suite living room"),
  // g("Rooms", "premium-1", "Premium Room with the sofa opened into a bed"),
  // g("Rooms", "suite-bath", "White-marble suite bathroom"),
  // g("Rooms", "executive-1", "Executive Family Room"),
  // g("Rooms", "deluxe-1", "Deluxe Room"),
  // g("Rooms", "premium-bath", "Premium Room rain shower in dark marble"),
  // g("Rooms", "executive-3", "Executive Family Room seating"),
  // g("Rooms", "inter-1", "Deluxe Interconnected Room"),
  // g("Rooms", "executive-bath", "Executive Family Room bathroom"),
  // g("Rooms", "deluxe-2", "Deluxe Room seating corner"),

  // --- Removed Dining Images (Commented out / Kept for reference) ---
  // g("Dining", "mrw-resturant-a", "Swadika restaurant dining hall and seating"),
  // g("Dining", "mrw-resturant-k", "Swadika restaurant contemporary dining design"),
  // g("Dining", "mrw-resturant-b", "Swadika restaurant buffet and dining layout"),
  // g("Dining", "mrw-resturant-c", "Swadika restaurant tables and interior ambiance"),
  // g("Dining", "mrw-resturant-d", "Swadika pure vegetarian dining setting"),
  // g("Dining", "mrw-resturant-e", "Swadika restaurant family dining arrangements"),
  // g("Dining", "mrw-resturant-f", "Swadika restaurant spacious dining area"),
  // g("Dining", "mrw-resturant-g", "Swadika restaurant luxury table setup"),
  // g("Dining", "mrw-resturant-h", "Swadika restaurant illuminated chandeliers and dining"),
  // g("Dining", "mrw-resturant-j", "Swadika restaurant cozy table seating"),
  // g("Dining", "mrw-resturant-i", "Swadika restaurant dining area"),
  // g("Dining", "mrw-resturant-l", "Swadika restaurant food and dining setup"),
  // g("Dining", "mrw-resturant-m", "Swadika restaurant tables and service"),
  // g("Dining", "mrw-resturant-n", "Swadika restaurant gourmet dining experience"),
  // g("Dining", "mrw-resturant-o", "Swadika restaurant ambiance"),
];
