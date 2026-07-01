import { SkipSize, ServiceItem, GalleryItem, Testimonial } from "./types";

import logoImg from "./assets/images/cjb_logo_1782920379074.jpg";
import heroImg from "./assets/images/cjb_hero_lorry_1782920396109.jpg";
import miniSkipImg from "./assets/images/cjb_mini_skip_1782920413460.jpg";
import builderSkipImg from "./assets/images/cjb_builder_skip_1782920428975.jpg";
import bulkSkipImg from "./assets/images/cjb_bulk_skip_1782920449664.jpg";
import lorryActionImg from "./assets/images/cjb_lorry_action_1782920465986.jpg";

// Asset paths based on actual generated filenames
export const IMAGES = {
  logo: logoImg,
  hero: heroImg,
  miniSkip: miniSkipImg,
  builderSkip: builderSkipImg,
  bulkSkip: bulkSkipImg,
  lorryAction: lorryActionImg
};

export const CONTACT_INFO = {
  phoneDisplay: "+44 28 9076 0760",
  phoneLink: "tel:+442890760760",
  whatsappDisplay: "07747 47471515",
  whatsappLink: "https://wa.me/44774747471515",
  email: "CJB-SKIP-HIRE@HOTMAIL.COM",
  emailLink: "mailto:CJB-SKIP-HIRE@HOTMAIL.COM",
  hours: "Always Open / 24 Hours / 7 Days a Week",
  address: "Antrim & Surrounding Areas, Northern Ireland",
  facebook: "https://facebook.com",
};

export const HIGHLIGHTS = [
  "Cheapest skip hire in Antrim and Belfast areas — guaranteed",
  "Same great service as other hire companies — only cheaper!",
  "Range of sizes: 6 ton, 10 ton, and bulk roll-on/roll-off containers",
  "Fast same-day or next-day delivery and swift collection",
  "Fully licensed, environment-agency registered waste carriers",
  "Proudly serving domestic households & commercial contractors",
  "Open 7 days a week, always available to take your call"
];

export const COVERED_AREAS = [
  "Antrim",
  "Belfast",
  "Ballymena",
  "Newtownabbey",
  "Glengormley",
  "Templepatrick",
  "Carrickfergus",
  "Larne",
  "Crumlin",
  "Randalstown",
  "Lisburn",
  "And surrounding areas in Northern Ireland"
];

export const SKIP_SIZES: SkipSize[] = [
  {
    id: "6-ton",
    name: "6 Ton Mini Skip",
    capacity: "approx. 50-60 Bin Bags",
    equivalent: "6 Cubic Yards / Small Builder Size",
    dimensions: "3.1m L x 1.5m W x 0.9m H",
    description: "Ideal for garden clearances, small kitchen or bathroom renovations, soil, brick, and DIY home projects. Compact enough to fit on most driveways comfortably.",
    image: IMAGES.miniSkip,
    suitableFor: [
      "Garden soil and hedge clearance",
      "Bathroom & kitchen renovation waste",
      "Heavy waste like soil, rubble, or concrete",
      "General household decluttering"
    ],
    features: [
      "Fits on standard driveways",
      "Easy loading design",
      "Suitable for heavy waste materials",
      "Same-day delivery available"
    ]
  },
  {
    id: "10-ton",
    name: "10 Ton Builder Skip",
    capacity: "approx. 90-100 Bin Bags",
    equivalent: "10 Cubic Yards / Large Builder Size",
    dimensions: "3.7m L x 1.8m W x 1.2m H",
    description: "Our most popular size for general construction, medium-to-large house clearance, shopfitting, and bulky commercial waste. Generous space for all non-hazardous rubbish.",
    image: IMAGES.builderSkip,
    suitableFor: [
      "Major home renovations",
      "Full garage or house clearances",
      "Construction & demolition rubble",
      "Commercial shop fittings and shop waste"
    ],
    features: [
      "Best-selling builder size",
      "High capacity for bulky furniture",
      "Sturdy heavy-grade steel construction",
      "Perfect for mixed construction waste"
    ],
    bestValue: true
  },
  {
    id: "bulk-skip",
    name: "Bulk Roll-on/Roll-off Skips",
    capacity: "approx. 180-220 Bin Bags",
    equivalent: "20+ Cubic Yards / Large Commercial Size",
    dimensions: "6.1m L x 2.4m W x 1.4m H",
    description: "Designed for massive commercial, agricultural, and industrial demolition projects. Perfectly suited for high volumes of light, bulky commercial waste or industrial wood/plastics.",
    image: IMAGES.bulkSkip,
    suitableFor: [
      "Commercial site clearances",
      "Industrial waste management",
      "Large-scale factory or farm scrap",
      "Major demolition & construction works"
    ],
    features: [
      "Ultimate industrial capacity",
      "Roll-on roll-off mechanism",
      "Saves cost on multiple smaller runs",
      "Available for long-term contract hire"
    ]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-6t",
    title: "6 Ton Mini Skips",
    description: "The ideal heavy-waste solution for homeowners and gardeners. Perfect for soil, concrete, bricks, and household clearances.",
    iconName: "Trash2"
  },
  {
    id: "srv-10t",
    title: "10 Ton Builder Skips",
    description: "Our standard builder skip handles general building waste, large renovation rubble, and complete household clear-outs.",
    iconName: "Hammer"
  },
  {
    id: "srv-bulk",
    title: "Bulk Skip Containers",
    description: "Massive roll-on/roll-off (RoRo) containers designed for industrial, retail, demolition, and commercial project waste.",
    iconName: "Truck"
  },
  {
    id: "srv-delivery",
    title: "Fast Delivery & Collection",
    description: "Prompt dispatch with modern hydraulic loaders. Choose your slot, and we will place the skip exactly where you need it.",
    iconName: "CalendarDays"
  },
  {
    id: "srv-clearance",
    title: "Garden & House Clearance",
    description: "Take the stress out of bulky waste. Easily dispose of old sofas, garden hedges, old soil, wardrobes, carpets, and general rubbish.",
    iconName: "Home"
  },
  {
    id: "srv-waste",
    title: "Domestic & Commercial Waste",
    description: "We are environment-agency registered waste carriers. We process commercial contracts, shop clearances, and domestic waste legally.",
    iconName: "ShieldCheck"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "6 Ton Mini Skip sitting on a neat paved driveway",
    category: "skips",
    image: IMAGES.miniSkip
  },
  {
    id: "gal-2",
    title: "Premium CJB Skip Loader lorry carrying yellow containers",
    category: "vehicles",
    image: IMAGES.hero
  },
  {
    id: "gal-3",
    title: "10 Ton Builder Skip on construction site loaded with brick waste",
    category: "skips",
    image: IMAGES.builderSkip
  },
  {
    id: "gal-4",
    title: "CJB Hydraulic skip loader unloading container on-site",
    category: "vehicles",
    image: IMAGES.lorryAction
  },
  {
    id: "gal-5",
    title: "Massive 20 Cubic Yard bulk waste skip for commercial clearances",
    category: "skips",
    image: IMAGES.bulkSkip
  },
  {
    id: "gal-6",
    title: "Tidy house renovation clearance using our standard builder skip",
    category: "clearance",
    image: IMAGES.builderSkip
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Thomas McCrea",
    location: "Antrim",
    rating: 5,
    text: "Rang CJB after getting ridiculously high quotes from other places. They delivered a 6-ton skip the same afternoon. Absolutely brilliant service, way cheaper than the rest, and very friendly driver.",
    date: "June 2026"
  },
  {
    id: "test-2",
    name: "Sarah Johnstone",
    location: "Belfast",
    rating: 5,
    text: "Needed a builder skip for clearing out my mother's loft and garage. CJB was recommended by a builder friend. The pricing was the lowest around and they let us keep it for a few extra days without any hassle. Highly recommend!",
    date: "May 2026"
  },
  {
    id: "test-3",
    name: "David Millar",
    location: "Ballymena",
    rating: 5,
    text: "Commercial builder here. I've used CJB Skip Hire for several jobs now. Their reliability is top-tier — skips are dropped and picked up exactly when scheduled. Saving hundreds per project with their rates.",
    date: "April 2026"
  },
  {
    id: "test-4",
    name: "Mark & Brenda",
    location: "Glengormley",
    rating: 5,
    text: "Extremely professional. They made sure to place wood blocks under the skip so it wouldn't mark our newly bricked driveway. Fast delivery, cheap prices, and always open to help.",
    date: "March 2026"
  }
];
