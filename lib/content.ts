// Single source of truth for all site copy.
// Services, features and contact details carried over from teeloffelgalley.com.

export const site = {
  name: "Teeloffel Galley",
  tagline: "the teaspoon kitchen",
  chef: "Chef Jasirah Dalvi",
  phone: "8169901943",
  phoneIntl: "918169901943",
  email: "teeloffelgalley@gmail.com",
  hours: "Monday – Saturday, 12pm – 9pm",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/teeloffelgalley/" },
    { label: "Facebook", href: "https://www.facebook.com/chefjasirah" },
    { label: "WhatsApp", href: "https://wa.me/918169901943" },
  ],
};

export const nav = [
  { label: "Home", href: "/", note: "Start here" },
  { label: "About", href: "/about", note: "Our story" },
  { label: "Services", href: "/services", note: "What we offer" },
  { label: "Features", href: "/features", note: "In the press" },
  { label: "Gallery", href: "/gallery", note: "70 plates" },
  { label: "Contact", href: "/contact", note: "Say hello" },
];

/* ---------- Timeline ---------- */

export type Role = { place: string; role: string; level: number };

// level = seniority step, used to draw the rising career line (1 → 6)
export const career: Role[] = [
  { place: "Taj Lands End", role: "Internship", level: 1 },
  { place: "Foodhall", role: "Management Trainee", level: 2 },
  { place: "Arth", role: "Commis III", level: 3 },
  { place: "Sorrentina", role: "Commis I", level: 4 },
  { place: "Perch Wine & Coffee Bar", role: "Sous Chef", level: 5 },
  { place: "Javaphile", role: "Head Chef", level: 6 },
];

export const freelance = [
  "Chef Aditi Goel",
  "Chef Esdres Ochoa",
  "Chef Darren Maclean",
  "Chef Aabhas Mehrotra",
];

export const brands = [
  { name: "Devarshi Smoothie Bar" },
  { name: "Bonzai" },
  { name: "Plate and Pint" },
  { name: "Affogato" },
  { name: "Shelter Cafe" },
  { name: "Origin Kitchen" },
  { name: "Nutricraft" },
  { name: "Coffee Connect" },
  { name: "Adiva Residency Beacon", note: "Grant Road, Mumbai" },
];

/* ---------- Services ---------- */

export const services = [
  {
    no: "01",
    title: "Restaurant Consultation",
    text: "Carrying forward my knowledge to help you grow your dream café / restaurant / hotel into reality.",
  },
  {
    no: "02",
    title: "Catering Events & Cravings Being Fulfilled at Home",
    text: "There's always a need for good food when friends and family come together.",
  },
];

export const offerings = [
  "Restaurant & café setup",
  "Menu development",
  "Culinary branding",
  "Staff training",
  "Food styling & content",
  "Global cuisine concepts",
  "Private catering",
];

/* ---------- Features (press) ---------- */
// Each card links to the original article (opens in a new tab).

export type Feature = { outlet: string; title: string; text: string; img: string; href?: string };

export const features: Feature[] = [
  { outlet: "Economic Times", href: "https://hospitality.economictimes.indiatimes.com/news/restaurants/affagato-launches-in-khar-mumbai/102267718", img: "croissant-gelato", title: "Bread, coffee & gelato", text: "A 600 sq ft gelataria built around three elements — bread, coffee and gelato." },
  { outlet: "Mint Lounge", href: "https://lifestyle.livemint.com/food/discover/croissant-trends-laminated-pastries-111690611518050.html", img: "bicolour-croissant", title: "The rise of laminated pastry", text: "How flaky, buttery laminated pastries overtook the humble layer cake." },
  { outlet: "Indian Community Cook Book Project", href: "https://communitycookbooks.wixsite.com/website/post/hyderabadi-haleem", img: "hyderabadi-haleem", title: "Hyderabadi Haleem", text: "A contributed recipe to the Indian Community Cook Book Project." },
  { outlet: "FEA Magazines", href: "https://www.feamag.com/barley-recipe/", img: "salmon-bowl", title: "Cooking with Barley", text: "A magazine feature on cooking with barley." },
  { outlet: "Tourism Quest", href: "https://tourismquest.com/2023/07/28/for-the-love-of-coffee-gelato/", img: "chocolate-croissant", title: "Bread, coffee & gelato", text: "The 600 sq ft gelataria serving bread, coffee and gelato." },
  { outlet: "World of Hospitality", href: "https://worldofhospitality.in/for-the-love-of-coffee-gelato/", img: "affogato-croissant", title: "Affogato arrives in Khar", text: "A new upscale gelateria in Khar, Mumbai, named after the Italian affogato al caffè." },
  { outlet: "Hotelier India", href: "https://www.hotelierindia.com/fb/mumbai-welcomes-affogato-a-new-upscale-gelateria", img: "cookie-stack", title: "Mumbai welcomes Affogato", text: "A pet-friendly 600 sq ft gelateria seating up to 25 guests." },
  { outlet: "Food, Drinks & Innovations", href: "https://fooddrinkinnovations.com/news-pr/for-the-love-of-coffee-gelato/", img: "pear-tart", title: "Affogato, Khar", text: "Inside Mumbai's newest upscale gelateria." },
  { outlet: "IFEA", href: "https://www.feamag.com/recipe/", img: "khao-suey", title: "Regional Recipe", text: "Chef Jasirah Dalvi on travel, social media and learning hospitality around the world." },
];

/* ---------- About ---------- */

export const about = {
  intro:
    "Teeloffel Galley began with an early love of baking alongside a grandmother, and grew into a hospitality consultancy helping people decide what to serve — at dinner parties, in restaurants, and everywhere in between.",
  training:
    "Trained with renowned chefs across Indian, Japanese & Asian, Mexican and Italian cuisine. B.A. in Culinary Arts, Queen Margaret University, Edinburgh.",
  credits: "Has cooked for celebrities across the Bollywood, Tollywood and Mollywood film industries.",
  belief: "Food isn't just how it looks — it's the love, passion and precision behind it.",
};
