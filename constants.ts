import { Category, PortfolioItem, ServiceItem, PricingPlan, Testimonial } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: "Mountain Elopement",
    category: Category.WEDDING,
    imageUrl: "https://picsum.photos/id/1015/800/1200",
    description: "Intimate ceremony in the Alps.",
    exif: "Canon R5, 50mm f/1.2"
  },
  {
    id: 2,
    title: "Urban Fashion",
    category: Category.FASHION,
    imageUrl: "https://picsum.photos/id/1027/800/1000",
    description: "Street style editorial.",
    exif: "Sony A7IV, 85mm f/1.4"
  },
  {
    id: 3,
    title: "Golden Hour Joy",
    category: Category.MATERNITY,
    imageUrl: "https://picsum.photos/id/106/800/1200",
    description: "Capturing new beginnings.",
    exif: "Canon R6, 35mm f/1.4"
  },
  {
    id: 4,
    title: "Corporate Gala",
    category: Category.EVENTS,
    imageUrl: "https://picsum.photos/id/158/800/600",
    description: "Annual tech innovators awards.",
    exif: "Nikon Z9, 24-70mm f/2.8"
  },
  {
    id: 5,
    title: "Luxury Watch",
    category: Category.PRODUCT,
    imageUrl: "https://picsum.photos/id/175/800/800",
    description: "Macro details of craftsmanship.",
    exif: "Sony A7RV, 90mm Macro"
  },
  {
    id: 6,
    title: "Safari Morning",
    category: Category.WILDLIFE,
    imageUrl: "https://picsum.photos/id/219/800/500",
    description: "Lioness at sunrise.",
    exif: "Canon R3, 400mm f/2.8"
  },
  {
    id: 7,
    title: "Rustic Barn Wedding",
    category: Category.WEDDING,
    imageUrl: "https://picsum.photos/id/306/800/1200",
    description: "Classic rustic vibes.",
    exif: "Canon R5, 85mm f/1.2"
  },
  {
    id: 8,
    title: "Neon Nights",
    category: Category.FASHION,
    imageUrl: "https://picsum.photos/id/338/800/1000",
    description: "Cyberpunk inspired shoot.",
    exif: "Sony A7SIII, 35mm f/1.4"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Wedding Photography",
    description: "Capturing every tear, laugh, and dance move of your special day.",
    price: "From $2,500",
    features: ["8-12 Hours Coverage", "Second Shooter", "Online Gallery", "Printed Album"],
    iconName: "Heart"
  },
  {
    id: 2,
    title: "Fashion & Editorial",
    description: "High-impact imagery for models, brands, and magazines.",
    price: "From $500/session",
    features: ["Studio or Location", "Professional Retouching", "Moodboard Planning", "Commercial Rights"],
    iconName: "Camera"
  },
  {
    id: 3,
    title: "Product Photography",
    description: "Clean, crisp images that make your products sell themselves.",
    price: "Custom Quote",
    features: ["White Background", "Lifestyle Shots", "Macro Details", "Fast Turnaround"],
    iconName: "Box"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 1,
    name: "Basic",
    price: "$450",
    duration: "2 Hours",
    features: ["20 Edited Photos", "1 Location", "Online Delivery", "Print Release"],
    isPopular: false
  },
  {
    id: 2,
    name: "Standard",
    price: "$1,200",
    duration: "6 Hours",
    features: ["60 Edited Photos", "Cinematic Video Clip", "2 Locations", "Priority Editing"],
    isPopular: true
  },
  {
    id: 3,
    name: "Premium",
    price: "$3,500",
    duration: "Full Day",
    features: ["Unlimited Photos", "Drone Coverage", "Luxury Album", "Full Video Highlight"],
    isPopular: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah & James",
    role: "Newlyweds",
    text: "The photos are absolutely breathtaking. We relived our wedding day just looking through them!",
    imageUrl: "https://picsum.photos/id/1011/100/100"
  },
  {
    id: 2,
    name: "Elena R.",
    role: "Fashion Director",
    text: "Professional, creative, and efficient. The editorial spread was exactly what we envisioned.",
    imageUrl: "https://picsum.photos/id/1027/100/100"
  }
];

export const FEATURED_CATEGORIES = [
  { title: 'Wedding Photography', img: 'https://picsum.photos/id/1059/600/800' },
  { title: 'Fashion', img: 'https://picsum.photos/id/342/600/800' },
  { title: 'Nature', img: 'https://picsum.photos/id/1018/600/800' },
  { title: 'Portrait', img: 'https://picsum.photos/id/1011/600/800' },
  { title: 'Events', img: 'https://picsum.photos/id/1060/600/800' },
];