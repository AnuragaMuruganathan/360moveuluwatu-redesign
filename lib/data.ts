export const WHATSAPP = "https://wa.me/6282144816669";
export const wa = (text: string) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const EMAIL = "hello@360moveuluwatu.com";
export const PHONE = "+62 821 4481 6669";
export const PHONE_HREF = "tel:+6282144816669";
export const INSTAGRAM = "https://www.instagram.com/360move_uluwatu/";
export const FACEBOOK = "https://www.facebook.com/360moveuluwatu";
export const MAPS = "https://maps.app.goo.gl/kvSbQXte3QL9mRtC9";
export const ADDRESS = ["Pantai Suluban St, Pecatu, South Kuta", "Uluwatu, Bali 80361"];

export const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "Community" },
  { href: "#classes", label: "Classes" },
  { href: "#schedule", label: "Schedule" },
  { href: "#membership", label: "Membership" },
  { href: "#contact", label: "Contact" },
];

export const HERO_SLIDES = [
  { src: "hero-dumbbell", alt: "Member training with an orange dumbbell at 360 MOVE", pos: "50% 40%" },
  { src: "hero-pilates", alt: "Hot Pilates class balancing on mats", pos: "50% 50%" },
  { src: "hero-rig", alt: "Members training on the pull-up rig", pos: "50% 35%" },
  { src: "hero-core", alt: "Core workout on the turf", pos: "50% 50%" },
  { src: "hero-kettlebell", alt: "Kettlebell squats in a group class", pos: "50% 45%" },
];

export type ClassItem = {
  id: string;
  name: string;
  kind: string;
  img: string;
  alt: string;
  pos: string;
  points: string[];
};

export const CLASSES: ClassItem[] = [
  {
    id: "stronger",
    name: "Stronger",
    kind: "Strength & endurance",
    img: "class-stronger",
    alt: "Coach guiding a strength session at the rig",
    pos: "50% 30%",
    points: ["Surf-specific workout for everyone", "Build strength, power and explosiveness", "Correct muscular imbalances", "Prevent surf-related injuries"],
  },
  {
    id: "pilates",
    name: "Hot Pilates",
    kind: "Body toning",
    img: "class-pilates",
    alt: "Hot Pilates class in the heated studio",
    pos: "50% 50%",
    points: ["High-intensity, low-impact", "Heated room for a deeper sweat", "Strengthens muscles", "Improves flexibility and mobility"],
  },
  {
    id: "coach",
    name: "Personal Coach",
    kind: "Surf coaching & workouts",
    img: "class-coach",
    alt: "Personal coach with a member",
    pos: "50% 25%",
    points: ["Tailored coaching for all levels", "In the water or at the gym", "Strength, endurance and technique", "A personal plan to progress faster"],
  },
  {
    id: "gym",
    name: "Open Gym",
    kind: "Functional fitness",
    img: "class-gym",
    alt: "Air-conditioned open gym floor",
    pos: "50% 50%",
    points: ["Free weights, cardio and functional kit", "Train indoors with AC or outdoors", "Upper body, lower body and cardio zones", "Fully equipped for every level"],
  },
  {
    id: "hiit",
    name: "HIIT the Cliff",
    kind: "Fat burn & endurance",
    img: "class-hiit",
    alt: "Battle ropes workout outdoors",
    pos: "50% 50%",
    points: ["High-intensity interval training", "Workout with a cliff view", "Burns fat, builds endurance", "Full-body workout"],
  },
  {
    id: "body",
    name: "Body Control",
    kind: "Mobility",
    img: "class-body",
    alt: "Mobility and stretching class",
    pos: "50% 45%",
    points: ["Holistic surf training and coaching", "Designed for everyone, not just surfers", "Mobility, balance and control", "Move better, recover faster"],
  },
];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const SLOTS = ["08:00", "09:00", "10:00", "11:00"] as const;
export type Session = { name: string; time: string; end: string };
export const TIMETABLE: Record<(typeof DAYS)[number], Session[]> = {
  Mon: [{ name: "Hot Pilates", time: "09:00", end: "10:00" }, { name: "Conditioning", time: "11:00", end: "12:00" }],
  Tue: [{ name: "HIIT the Cliff", time: "08:00", end: "09:00" }, { name: "Hot Pilates", time: "09:00", end: "10:00" }, { name: "Stronger", time: "10:00", end: "11:00" }],
  Wed: [{ name: "Hot Pilates", time: "09:00", end: "10:00" }, { name: "Conditioning", time: "11:00", end: "12:00" }],
  Thu: [{ name: "HIIT the Cliff", time: "08:00", end: "09:00" }, { name: "Hot Pilates", time: "09:00", end: "10:00" }, { name: "Stronger", time: "10:00", end: "11:00" }],
  Fri: [{ name: "Hot Pilates", time: "09:00", end: "10:00" }, { name: "Conditioning", time: "11:00", end: "12:00" }],
  Sat: [{ name: "Hot Pilates", time: "09:00", end: "10:00" }],
};
export const CLASS_FILTERS = ["All", "Hot Pilates", "HIIT the Cliff", "Stronger", "Conditioning"];

export type Price = { name: string; price: string; note?: string };
export const PRICES: { id: string; label: string; img: string; alt: string; book: string; items: Price[] }[] = [
  {
    id: "classes",
    label: "Classes",
    img: "plate",
    alt: "Member holding a weight plate",
    book: "Hi 360 MOVE, I'd like to book a class.",
    items: [
      { name: "Drop-in", price: "150K" },
      { name: "Day pass", price: "200K" },
      { name: "5 class pass", price: "650K" },
      { name: "10 class pass", price: "1.2M" },
      { name: "15 class pass", price: "1.8M" },
    ],
  },
  {
    id: "gym",
    label: "Open gym",
    img: "rig-duo",
    alt: "Two members training at the rig",
    book: "Hi 360 MOVE, I'd like to book open gym access.",
    items: [
      { name: "Drop-in", price: "100K" },
      { name: "7 days", price: "400K" },
      { name: "14 days", price: "675K" },
      { name: "30 days", price: "875K" },
      { name: "90 days", price: "1.75M" },
      { name: "180 days", price: "2.75M" },
    ],
  },
  {
    id: "personal",
    label: "Personal",
    img: "class-coach",
    alt: "Personal coach with a member",
    book: "Hi 360 MOVE, I'd like to book a personal session.",
    items: [
      { name: "Personal training", price: "1.2M" },
      { name: "Personal surf coaching", price: "1.2M" },
      { name: "Physiotherapy, 1 session", price: "1.4M" },
      { name: "Physiotherapy, 5 sessions", price: "6.5M" },
      { name: "Physiotherapy, 10 sessions", price: "12M" },
    ],
  },
];

export const WHY = [
  { title: "Your workout, your rules", text: "Choose your routine, set your pace, train on your terms.", img: "why-rules", alt: "Member training on the turf", sizes: "(min-width: 1024px) 56vw, 100vw" },
  { title: "Value without compromise", text: "Affordable plans and day passes, for a weekend or longer.", img: "why-value", alt: "Group workout on the outdoor turf", sizes: "(min-width: 1024px) 85vw, 128vw" },
  { title: "Progress is more than physical", text: "Meet like-minded people, train together, stay motivated.", img: "why-progress", alt: "Members together at the rig", sizes: "(min-width: 1024px) 56vw, 100vw" },
  { title: "Certified coaches & in-house physio", text: "In a class or one-to-one, we get you to your best.", img: "why-coaches", alt: "Coach-led TRX training", sizes: "(min-width: 1024px) 37vw, 100vw" },
];

export const FACILITIES = ["AC gym", "Weightlifting", "Boxing", "Cardio", "Yoga studio", "Physio room", "Cafe bar", "Shop", "Work area", "Showers"];
export const SPACE = [
  { img: "space-ac", alt: "Air-conditioned gym with the 360 MOVE wall" },
  { img: "space-cafe", alt: "Cafe bar counter" },
  { img: "space-weights", alt: "Weightlifting and functional area" },
  { img: "space-shop", alt: "360 MOVE shop" },
  { img: "space-boxing", alt: "Boxing area with heavy bags" },
  { img: "space-lobby", alt: "Lobby and lounge" },
  { img: "space-cardio", alt: "Cardio machines" },
  { img: "space-studio", alt: "Bright yoga studio" },
  { img: "space-bar", alt: "Coffee station" },
  { img: "space-lounge", alt: "Working area and lounge" },
];

export const TEAM = [
  { name: "Antonio", role: "CEO & founder", img: "team-antonio" },
  { name: "Thia", role: "General manager", img: "team-thia" },
  { name: "Selina", role: "Customer service", img: "team-selina" },
  { name: "Arya", role: "Customer service & barista", img: "team-arya" },
];

export const REVIEWS = [
  { name: "Nicole Austin", text: "Amazing service and such a lovely gym! The staff are amazing and the cutest cafe too. So affordable too!" },
  { name: "Angelica Nisbei", text: "Hot Pilates with Raquel was an amazing way to finish my trip to Bali. She explained each move perfectly." },
  { name: "Andrew Looker", text: "Awesome gym and great equipment, the ladies at reception are super friendly." },
  { name: "Lin Vartan", text: "Greeted by beautiful staff who make it all super easy, and it’s a hot workout! So good!" },
  { name: "Alberto A.", text: "Well-maintained equipment, perfect facilities, and excellent protein shakes." },
  { name: "Beatrice Costa", text: "Incredible facilities, all the equipment you need and AC. The staff are super friendly and the vibes are great." },
  { name: "Sasha Willis", text: "Great classes and super lovely staff! Would recommend coming here." },
];
