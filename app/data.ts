import type { IconName } from "./components/icons";
export interface ImgEntry {
  label: string;
  url: string;
}

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====

export const LOGO: ImgEntry = {
  label: "Brand logo (navbar, footer, loading screen, favicon)",
  url: "/centralAuto/logo.jpg",
};

// ===== HERO IMAGE =====
// This is the only value to change for the big hero photo.

export const HERO_IMAGE: ImgEntry = {
  label: "HERO - the large photo in the hero card",
  url: "/centralAuto/heroimg.jpg",
};

// ===== SITE IMAGES =====
// Stock photos load straight from the Pexels CDN. Paste any full image URL to swap one.

export const pexels = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const SITE_IMAGES: Record<string, ImgEntry> = {
  about: { label: "ABOUT US - Central Auto logo", url: "/centralAuto/logo.jpg" },
  contact: { label: "CONTACT - handing over the keys at the office", url: pexels(36730205) },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Marites D.", url: pexels(3785838, 240) },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Daniel R.", url: pexels(2379004, 240) },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Jopay S.", url: pexels(40027139, 240) },
  testimonial4: { label: "TESTIMONIAL 4 - customer: Liza M.", url: pexels(32420851, 240) },
};

// ===== CAR IMAGES =====
// Real fleet photos (side or three-quarter views), one per car in CARS order.

export const CAR_IMAGES: Record<string, ImgEntry> = {
  "car-1": { label: "CAR - Nissan Sylphy (Sedan)", url: "/centralAuto/car/SYLPHY.jpeg" },
  "car-2": { label: "CAR - Honda City RS (Sedan)", url: "/centralAuto/car/city%20rs.jpeg" },
  "car-3": { label: "CAR - Mitsubishi Mirage GLS (Hatchback)", url: "/centralAuto/car/mirage%20gls.jpeg" },
  "car-4": { label: "CAR - Mitsubishi Mirage G4 (Sedan)", url: "/centralAuto/car/mirageg4.jpeg" },
  "car-5": { label: "CAR - Mitsubishi Destinator GLX (SUV)", url: "/centralAuto/car/destiantor%20glx.jpeg" },
  "car-6": { label: "CAR - Toyota Innova XE (MPV)", url: "/centralAuto/car/inovaxe.jpeg" },
  "car-7": { label: "CAR - Toyota Innova XE Red (MPV)", url: "/centralAuto/car/inovaxe%20red.jpeg" },
  "car-8": { label: "CAR - Mitsubishi Xpander GLS (MPV)", url: "/centralAuto/car/xpander%20gls.jpeg" },
  "car-9": { label: "CAR - Mitsubishi Xpander GLS Gray (MPV)", url: "/centralAuto/car/xpandergls%20gray.jpeg" },
  "car-10": { label: "CAR - Mitsubishi Xpander GLS White (MPV)", url: "/centralAuto/car/xpander%20gls%20white.jpeg" },
  "car-11": { label: "CAR - Nissan Navara (Pickup)", url: "/centralAuto/car/navara.jpeg" },
  "car-12": { label: "CAR - Toyota Hilux (Pickup)", url: "/centralAuto/car/hilux.jpeg" },
  "car-13": { label: "CAR - Mitsubishi Xpander GLS Gray (MPV)", url: "/centralAuto/car/xpandergls%20gray.jpeg" },
};

// ===== MAP =====

export const MAP_CONFIG = {
  label: "Pickup location on the map (Malolos, Bulacan)",
  lat: 14.878642399342548,
  lng: 120.81301886542047,
  zoom: 15,
  markerLabel: "Pickup office",
};

// ===== DESIGN TOKENS + CSS =====

export type Group = "Economy" | "Family" | "Group & Cargo";

export interface Car {
  id: string;
  name: string;
  brand: string;
  year: number;
  category: string;
  group: Group;
  seats: number;
  transmission: string;
  fuel: string;
  engine: string;
  mileage: string;
  rate: number;
  desc: string;
  bestFor: string;
  perks: string[];

  pricing: {
    longTerm: { days: string[]; rates: number[] };
  };
}

export const CARS: Car[] = [
  {
    id: "car-1",
    name: "Nissan Sylphy",
    brand: "Nissan",
    year: 2019,
    category: "Sedan",
    group: "Economy",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "1.6L",
    mileage: "Unlimited mileage within declared destinations",
    rate: 1095,
    desc: "A spacious and comfortable sedan with a smooth ride, perfect for family trips, business travel, and everyday driving.",
    bestFor: "Families, business travelers, and long-distance trips",
    perks: [
      "5-seater capacity",
      "Unlimited mileage within declared destinations",
      "Comfortable sedan interior",
      "Automatic transmission",
    ],
    pricing: {
      longTerm: {
        days: ["7 days", "10 days", "15 days", "30 days", "Promo"],
        rates: [1795, 1695, 1595, 1495, 1350],
      },
    },
  },
  {
    id: "car-2",
    name: "Honda City RS",
    brand: "Honda",
    year: 2025,
    category: "Sedan",
    group: "Economy",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "1.5L",
    mileage: "Unlimited mileage within declared destinations",
    rate: 1195,
    desc: "A modern and stylish sedan offering a comfortable driving experience, excellent for city drives, business trips, and weekend getaways.",
    bestFor: "Couples, business travelers, and city driving",
    perks: [
      "5-seater capacity",
      "Unlimited mileage within declared destinations",
      "Sporty RS styling",
      "Modern and comfortable interior",
    ],
    pricing: {
      longTerm: {
        days: ["7 days", "10 days", "15 days", "30 days", "Promo"],
        rates: [2195, 2095, 1995, 1895, 1650],
      },
    },
  },
  {
    id: "car-3",
    name: "Mitsubishi Mirage GLS",
    brand: "Mitsubishi",
    year: 2024,
    category: "Hatchback",
    group: "Economy",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "1.2L",
    mileage: "Unlimited mileage within declared destinations",
    rate: 1195,
    desc: "A compact and fuel-efficient hatchback that's easy to maneuver and park, ideal for everyday errands and budget-friendly trips.",
    bestFor: "Solo travelers, couples, and budget-conscious renters",
    perks: [
      "5-seater capacity",
      "Unlimited mileage within declared destinations",
      "Compact and easy to park",
      "Fuel-efficient gasoline engine",
    ],
    pricing: {
      longTerm: {
        days: ["7 days", "10 days", "15 days", "30 days", "Promo"],
        rates: [1995, 1895, 1795, 1695, 1550],
      },
    },
  },
  { id: "car-4", name: "Mitsubishi Mirage G4", brand: "Mitsubishi", year: 2026, category: "Sedan", group: "Economy", seats: 5, transmission: "Automatic", fuel: "Gasoline", engine: "1.2L", mileage: "Unlimited mileage within declared destinations", rate: 1195, desc: "A compact and fuel-efficient sedan, ideal for everyday errands, city driving, and comfortable budget-friendly trips.", bestFor: "Couples, small families, and city driving", perks: ["5-seater capacity", "Unlimited mileage within declared destinations", "Fuel-efficient 1.2L engine", "Compact and comfortable sedan"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [1995, 1895, 1795, 1695, 1550] } } },
  { id: "car-5", name: "Mitsubishi Destinator GLX", brand: "Mitsubishi", year: 2026, category: "SUV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L Turbocharged", mileage: "Unlimited mileage within declared destinations", rate: 2495, desc: "A spacious 7-seater SUV with a turbocharged engine, designed for comfortable family adventures and long-distance road trips.", bestFor: "Families, group travel, and provincial road trips", perks: ["7-seater capacity", "1.5L turbocharged gasoline engine", "Unlimited mileage within declared destinations", "Spacious SUV interior"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2995, 2895, 2695, 2495, 2150] } } },
  { id: "car-6", name: "Toyota Innova XE", brand: "Toyota", year: 2026, category: "MPV", group: "Family", seats: 8, transmission: "Automatic", fuel: "Diesel", engine: "2.8L", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A spacious and dependable family MPV with seating for eight passengers, perfect for family vacations and group transportation.", bestFor: "Large families, group trips, and airport transfers", perks: ["8-seater capacity", "2.8L diesel engine", "Unlimited mileage within declared destinations", "Spacious passenger cabin"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1950] } } },
  { id: "car-7", name: "Toyota Innova XE", brand: "Toyota", year: 2024, category: "MPV", group: "Family", seats: 8, transmission: "Automatic", fuel: "Diesel", engine: "2.8L", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A versatile 8-seater family MPV with a distinctive red exterior, offering generous passenger space for comfortable group journeys.", bestFor: "Large families and group transportation", perks: ["8-seater capacity", "2.8L diesel engine", "Unlimited mileage within declared destinations", "Distinctive red exterior"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1950] } } },
  { id: "car-8", name: "Mitsubishi Xpander GLS", brand: "Mitsubishi", year: 2026, category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L MIVEC", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A practical and spacious 7-seater MPV with a comfortable interior, perfect for family outings and weekend adventures.", bestFor: "Families and group road trips", perks: ["7-seater capacity", "1.5L MIVEC gasoline engine", "Unlimited mileage within declared destinations", "Spacious and versatile interior"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1850] } } },
  { id: "car-9", name: "Mitsubishi Xpander GLS", brand: "Mitsubishi", year: 2026, category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L MIVEC", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A stylish gray 7-seater MPV offering generous cabin space and comfortable driving for family trips and group travel.", bestFor: "Families and group road trips", perks: ["7-seater capacity", "1.5L MIVEC gasoline engine", "Unlimited mileage within declared destinations", "Gray exterior finish"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1850] } } },
  { id: "car-10", name: "Mitsubishi Xpander GLS", brand: "Mitsubishi", year: 2026, category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L MIVEC", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A clean and modern white 7-seater MPV, providing a comfortable and spacious ride for families and group adventures.", bestFor: "Families and group road trips", perks: ["7-seater capacity", "1.5L MIVEC gasoline engine", "Unlimited mileage within declared destinations", "White exterior finish"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1850] } } },
  { id: "car-11", name: "Nissan Navara", brand: "Nissan", year: 2020, category: "Pickup", group: "Group & Cargo", seats: 5, transmission: "Automatic", fuel: "Diesel", engine: "2.5L", mileage: "Unlimited mileage within declared destinations", rate: 1795, desc: "A capable double-cab pickup built for versatility, provincial travel, outdoor adventures, and transporting bulky cargo.", bestFor: "Outdoor trips, provincial travel, and cargo", perks: ["5-seater double cab", "2.5L diesel engine", "Unlimited mileage within declared destinations", "Open cargo bed"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2495, 2295, 2150] } } },
  { id: "car-12", name: "Toyota Hilux", brand: "Toyota", year: 2022, category: "Pickup", group: "Group & Cargo", seats: 5, transmission: "Automatic", fuel: "Diesel", engine: "2.4L", mileage: "Unlimited mileage within declared destinations", rate: 2695, desc: "A tough and reliable pickup built for long drives, heavy-duty use, and comfortable travel across Luzon.", bestFor: "Provincial trips, cargo hauling, and rugged road travel", perks: ["5-seater double cab", "2.4L diesel engine", "Unlimited mileage within declared destinations", "Durable pickup for long-distance travel"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2495, 2295, 2150] } } },
  { id: "car-13", name: "Mitsubishi Xpander GLS", brand: "Mitsubishi", year: 2026, category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L MIVEC", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A stylish gray 7-seater MPV offering generous cabin space and comfortable driving for family trips and group travel.", bestFor: "Families and group road trips", perks: ["7-seater capacity", "1.5L MIVEC gasoline engine", "Unlimited mileage within declared destinations", "Gray exterior finish"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1850] } } },
];

export const FILTERS: string[] = ["All", ...Array.from(new Set(CARS.map((c) => c.group)))];

export const peso = (n: number): string => `₱${n.toLocaleString("en-US")}`;
// Minimum rental is 7 days, so cards and headers show the 7-day per-day rate.

export const dailyRate = (car: Car): number => car.pricing.longTerm.rates[0];
// Cards show the per-day range: 30-day rate (lowest) up to the 7-day rate (highest).

export const rateRange = (car: Car): string => {
  const rates = car.pricing.longTerm.rates;
  return `${peso(rates[rates.length - 1])} – ${peso(rates[0])}`;
};

export interface Item { icon: IconName; title: string; text: string }

export interface InclusionOption { title: string; note?: string; bullets: string[] }

export interface Inclusion { num: number; title: string; intro: string; options?: InclusionOption[]; minor?: { title: string; text: string } }

export const INCLUSIONS: Inclusion[] = [
  {
    num: 1,
    title: "Comprehensive Insurance",
    intro: "All our rental units are covered by comprehensive insurance. However, we also offer two options for handling major damages:",
    options: [
      {
        title: "Option 1 – Insurance Claim",
        note: "Applicable to total loss, severe damage, or major accidents.",
        bullets: [
          "Parts and labor are covered by insurance.",
          "The renter must provide a police report and a photocopy of the driver’s license.",
          "The applicable insurance participation fee must be settled.",
          "Any downtime or loss of income charges will be billed separately.",
        ],
      },
      {
        title: "Option 2 – Direct Shop Repair",
        note: "Alternatively, renters may opt for direct shop repairs, even in cases involving total loss, severe damage, or major accidents.",
        bullets: [
          "Only the actual cost of parts and labor will be charged.",
          "No additional downtime or loss of income charges will apply.",
        ],
      },
    ],
    minor: {
      title: "Minor Damages",
      text: "For minor scratches, dents, paint chips, and other minor damages, only the repainting cost per affected panel will be charged. No additional downtime or loss of income charges will apply.",
    },
  },
  {
    num: 2,
    title: "Roadside Assistance",
    intro: "Roadside assistance is included for added convenience and peace of mind throughout your rental period.",
  },
  {
    num: 3,
    title: "Unlimited Mileage Within Luzon",
    intro: "Enjoy unlimited mileage anywhere within Luzon. Travel freely without mileage restrictions, except for destinations requiring sea or ferry crossings.",
  },
];

export const EXCLUSIONS: { title: string; text: string }[] = [
  { title: "Toll Fees and Fuel", text: "Toll fees and fuel expenses are not included in the rental rate and shall be shouldered by the renter." },
  { title: "Fuel Policy", text: "The vehicle will be delivered with a full tank of fuel. Please ensure that the vehicle is returned with the same full tank level upon completion of the rental period." },
  { title: "RFID Balance", text: "The vehicle’s RFID account will be preloaded with ₱2,000. Any amount utilized during the rental period will be settled by the renter upon return of the vehicle." },
  { title: "Airport Transfers and Services", text: "We don’t offer airport transfers or airport services. We only offer self-drive car rentals." },
];

export interface Requirement { title: string; text: string; example: ImgEntry }

export const REQUIREMENTS: Requirement[] = [
  {
    title: "Driver's License",
    text: "International and foreign driver's licenses are also accepted. They are valid for driving in the Philippines for up to 90 days from the date of arrival, provided the license is valid and appropriate for the vehicle being driven.",
    example: { label: "Example driver's license", url: "/centralAuto/redDriverLicence.jpg" },
  },
  {
    title: "Additional Primary ID & Passport",
    text: "Please provide a second valid government-issued ID or passport. We accept both Philippine and foreign-issued IDs, especially for OFWs and balikbayans. Simply send a clear photo of your ID for verification.",
    example: { label: "Example primary ID and passport", url: "/centralAuto/redPriamryId.jpg" },
  },
  {
    title: "Proof of Address",
    text: "Simply send a clear photo of your proof of address. It can be under your name, a relative's name, or the address where you will be staying or parking the rental vehicle.",
    example: { label: "Example proof of billing", url: "/centralAuto/redProofOfBilling.jpg" },
  },
  {
    title: "Flight Ticket, Hotel Booking & Reservation Fee",
    text: "For airport pickups, please provide your flight ticket to verify your arrival and departure details. For hotel stays, kindly send your booking confirmation. A 10% reservation fee based on the total rental amount is required to secure your booking. This amount will be deducted from your total rental balance.",
    example: { label: "Example flight ticket", url: "/centralAuto/reqFlightTicket.jpg" },
  },
];

export const WHY: Item[] = [
  { icon: "wrench", title: "Brand new & well-maintained units", text: "Every unit is new or recently refreshed, serviced, and inspected before each handover." },
  { icon: "key", title: "Fast and easy rental process", text: "Send an inquiry, confirm with the office, and pick up. Paperwork takes about 15 minutes." },
  { icon: "calendar", title: "Daily, weekly, and monthly rent available", text: "Rent for a day, a week, or a month, with lower rates on longer bookings." },
  { icon: "pin", title: "Car pick-up and drop-off service to your location", text: "We can bring the car to your home, hotel, or office and collect it when you are done." },
  { icon: "phone", title: "Customer support", text: "Call or message the office during your rental and get a real person, not a script." },
];

export const STEPS: { title: string; text: string }[] = [
  { title: "Choose Your Vehicle", text: "Browse our fleet and select your preferred vehicle." },
  { title: "Send an Inquiry", text: "Provide your rental dates, location, and travel details." },
  { title: "Confirm Your Booking", text: "Submit the requirements and pay the 10% reservation fee to secure your booking." },
  { title: "Vehicle Delivery & Pickup", text: "Receive your vehicle at your confirmed pickup location and enjoy your trip." },
];

export const STATS: { to: number; label: string; suffix?: string; decimals?: number }[] = [
  { to: CARS.length, label: "Cars in the fleet" },
  { to: 300, label: "Happy renters", suffix: "+" },
  { to: 2, label: "Years operating" },
  { to: 4.9, label: "Average rating", decimals: 1 },
];

export interface Review { name: string; car: string; length: string; stars: number; text: string; photo: ImgEntry }

export const REVIEWS: Review[] = [
  { name: "Marites D.", car: "Compact SUV", length: "5 days", stars: 5, text: "We picked up on a Friday morning and the SUV was spotless. Five days around Tagaytay and Batangas with the kids and not one problem. Return took ten minutes.", photo: SITE_IMAGES.testimonial1 },
  { name: "Daniel R.", car: "City Sedan", length: "3 days", stars: 5, text: "I rent for client meetings in Makati and Alabang. Central Auto sends the exact rate up front, and the car is always clean and on time.", photo: SITE_IMAGES.testimonial2 },
  { name: "Jopay S.", car: "Passenger Van", length: "2 days", stars: 5, text: "Twelve of us went to Batangas for a barkada weekend. The van had strong aircon, the staff explained the fuel policy clearly, and the deposit came back in two days.", photo: SITE_IMAGES.testimonial3 },
  { name: "Liza M.", car: "7-Seater MPV", length: "1 week", stars: 4, text: "Our visiting relatives needed a big car for a full week. The MPV was comfortable and the child seat was already installed when we arrived.", photo: SITE_IMAGES.testimonial4 },
];

// ===== PAST CUSTOMERS =====
// Gallery of customers with the car they rented. Change a url to swap the photo,
// or the car text to match the car in the picture.

export const PAST_CUSTOMERS: { car: string; photo: ImgEntry }[] = [
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 1", url: "/centralAuto/proof1.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 2", url: "/centralAuto/proof2.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 3", url: "/centralAuto/proof3.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 4", url: "/centralAuto/proof4.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 5", url: "/centralAuto/proof5.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 6", url: "/centralAuto/proof6.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 7", url: "/centralAuto/proof7.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 8", url: "/centralAuto/proof8.jpg" } },
];

// ===== TIKTOK =====
// Short clips from the Central Auto TikTok page. The mp4 files live in
// public/centralAuto/tiktok so the videos play inside the page instead of
// redirecting visitors to TikTok.

export const REEL_DROP = [40, 0];

export const TIKTOKS: { id: string; caption: string; video: string; poster: string }[] = [
  { id: "7560608741960273160", caption: "Xpander GLS, kaka-unwrap lang — what if ikaw na ang mag-break in?", video: "/centralAuto/tiktok/reel-01.mp4", poster: "/centralAuto/tiktok/reel-01.jpg" },
  { id: "7549635940491250964", caption: "Now accepting advance bookings for Midnight.", video: "/centralAuto/tiktok/reel-02.mp4", poster: "/centralAuto/tiktok/reel-02.jpg" },
  { id: "7605891096119446792", caption: "Worry-free drives, every time — our cars are in top condition.", video: "/centralAuto/tiktok/reel-03.mp4", poster: "/centralAuto/tiktok/reel-03.jpg" },
  { id: "7605512301277465863", caption: "Free delivery and pick-up for long-term rentals.", video: "/centralAuto/tiktok/reel-04.mp4", poster: "/centralAuto/tiktok/reel-04.jpg" },
  { id: "7605447563000499463", caption: "A reservation fee secures your unit and your date.", video: "/centralAuto/tiktok/reel-05.mp4", poster: "/centralAuto/tiktok/reel-05.jpg" },
  { id: "7604285373753216264", caption: "Few slots left for February, March, April, and May.", video: "/centralAuto/tiktok/reel-06.mp4", poster: "/centralAuto/tiktok/reel-06.jpg" },
  { id: "7603963188735970580", caption: "How to book your ride with CentralAuto.", video: "/centralAuto/tiktok/reel-07.mp4", poster: "/centralAuto/tiktok/reel-07.jpg" },
  { id: "7603633994374139157", caption: "More clips from the Central Auto fleet.", video: "/centralAuto/tiktok/reel-08.mp4", poster: "/centralAuto/tiktok/reel-08.jpg" },
  { id: "7602091613061500178", caption: "7–8 seaters with room for the whole family.", video: "/centralAuto/tiktok/reel-09.mp4", poster: "/centralAuto/tiktok/reel-09.jpg" },
];

export const TIKTOK_PROFILE = "https://www.tiktok.com/@centralautocarrental_?_r=1&_d=secCgYIASAHKAESPgo8Ei5rrhA9mFgfeRbHJ1j0jK03ZJLMXmIzTamiXN%2FfQ5WYIedpi4rZpAWd2aINadoIUwtMSIEX7TBM4EYxGgA%3D&_svg=1&checksum=4f425444027dc956ac57a1289372fe5e608fc852a579cf0e4d1d1fee5f650ea7&item_author_type=2&reflow_sign_scene=7&rgssign=8.1.a1Z0sYX9zzPYZ5ao2b9VBQ&sec_uid=MS4wLjABAAAASDwAuEDw79Di1lJzry8WlxtSB38NEdEn8LWOYv4oBxPHMHTtahqfaGgeXZO9JX3C&sec_user_id=MS4wLjABAAAAlzi0RQCYEgb1mqx6Mn5Zg8u8r9rCqRSzR6IEBz7Jp3SCl8-AX2QYGuvX-bVNzTTh&share_app_id=1180&share_author_id=7049813965790807067&share_link_id=9856D24B-97F9-48C2-B371-D5AF4B612D0D&share_region=PH&share_scene=1&sharer_language=en&social_share_type=5&source=h5_t&timestamp=1797325623&tt_from=copy&u_code=eeiagh3afede6k&ug_btm=b6880%2Cb5836&user_id=7380908811438212102&utm_campaign=client_share&utm_medium=ios&utm_source=copy";

export interface Faq { q: string; a: string }

export const FAQ_GROUPS: { topic: string; label: string; items: Faq[] }[] = [
  { topic: "Before the rental", label: "Before", items: [
    { q: "Can tourists rent a car?", a: "Yes. Foreign guests need a passport, their home-country license, and an International Driving Permit." },
    { q: "Can I rent a driver?", a: "Our vehicles are available for self-drive rental only." },
    { q: "How much is the reservation fee?", a: "A 10% reservation fee is required to pencil-book and secure your rental period." },
  ] },
  { topic: "During the rental", label: "During", items: [
    { q: "What if the car breaks down or I have an accident?", a: "1. Stay safe and call our office immediately. We'll assist with roadside support or a replacement vehicle if available." },
    { q: "Can I take the car on a ferry?", a: "No. Our vehicles are only allowed for land travel within Luzon. Ferry and RORO transportation are not permitted." },
    { q: "Is there a mileage limit?", a: "No. Enjoy unlimited mileage anywhere in Luzon by land." },
  ] },
  { topic: "After the rental", label: "After", items: [
    { q: "What happens if I return the car late?", a: "There is a 1-hour grace period. After that it is PHP 300 per hour for up to 5 hours, then an extra rental day applies. Call us early if your plans change." },
  ] },
];

export const CONTACT = {
  address: "Blk 30 Lot 7 Ph7A, Grand Royale Subdivision Rd, Malolos, Bulacan",
  phone: "0935 627 9748",
  tel: "+639356279748",
  whatsapp: "+63 935 627 9748",
  whatsappHref: "https://wa.me/639356279748",
  email: "centralautocarrentals@gmail.com",
  hours: "Daily, 8:00 AM to 8:00 PM",
};

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/1E66nrKd47/",
  instagram: "https://www.instagram.com/cntrlauto?gwpx=MW90MHJlc3VscTRpbg==",
  tiktok: "https://www.tiktok.com/@centralautocarrental_?_r=1&_d=secCgYIASAHKAESPgo8Ei5rrhA9mFgfeRbHJ1j0jK03ZJLMXmIzTamiXN%2FfQ5WYIedpi4rZpAWd2aINadoIUwtMSIEX7TBM4EYxGgA%3D&_svg=1&checksum=4f425444027dc956ac57a1289372fe5e608fc852a579cf0e4d1d1fee5f650ea7&item_author_type=2&reflow_sign_scene=7&rgssign=8.1.a1Z0sYX9zzPYZ5ao2b9VBQ&sec_uid=MS4wLjABAAAASDwAuEDw79Di1lJzry8WlxtSB38NEdEn8LWOYv4oBxPHMHTtahqfaGgeXZO9JX3C&sec_user_id=MS4wLjABAAAAlzi0RQCYEgb1mqx6Mn5Zg8u8r9rCqRSzR6IEBz7Jp3SCl8-AX2QYGuvX-bVNzTTh&share_app_id=1180&share_author_id=7049813965790807067&share_link_id=9856D24B-97F9-48C2-B371-D5AF4B612D0D&share_region=PH&share_scene=1&sharer_language=en&social_share_type=5&source=h5_t&timestamp=1797325623&tt_from=copy&u_code=eeiagh3afede6k&ug_btm=b6880%2Cb5836&user_id=7380908811438212102&utm_campaign=client_share&utm_medium=ios&utm_source=copy",
};

export const NAV_LINKS: { id: string; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "cars", label: "Our Cars" },
  { id: "rates", label: "Rates & Requirements" },
  { id: "how", label: "How It Works" },
  { id: "about", label: "About Us" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const TRUST: { icon: IconName; title: string; sub: string }[] = [
  { icon: "globe", title: "Trusted by OFWs & Balikbayan", sub: "Booked from abroad, ready at pickup" },
  { icon: "certificate", title: "DTI-Registered", sub: "A legitimate, registered business" },
  { icon: "car", title: "Brand new units", sub: "Fresh cars, serviced and inspected" },
  { icon: "calendar", title: "Weekly/Long-Term Rent", sub: "From a single day to a full month" },
];

export const PROMO_RATES: { name: string; seats: string; price: number; regular: number; note?: string }[] = [
  { name: "Nissan Sylphy", seats: "5-seater", price: 1350, regular: 1795, note: "Manual" },
  { name: "Mitsubishi Mirage", seats: "5-seater", price: 1550, regular: 1995 },
  { name: "Honda City RS", seats: "5-seater", price: 1650, regular: 2195 },
  { name: "Mitsubishi Xpander", seats: "7–8 seater", price: 1850, regular: 2695 },
  { name: "Toyota Innova", seats: "8-seater", price: 1950, regular: 2695 },
  { name: "Mitsubishi Destinator SUV", seats: "8-seater", price: 2150, regular: 2995 },
  { name: "Nissan Navara Pick Up", seats: "5-seater", price: 2150, regular: 2695 },
  { name: "Toyota Hilux", seats: "5-seater", price: 2150, regular: 2695 },
];

// ===== HOOKS =====
