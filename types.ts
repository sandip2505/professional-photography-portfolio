export enum Category {
  ALL = 'All',
  WEDDING = 'Wedding',
  EVENTS = 'Events',
  MATERNITY = 'Maternity',
  FASHION = 'Fashion',
  PRODUCT = 'Product',
  WILDLIFE = 'Wildlife',
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: Category;
  imageUrl: string;
  description: string;
  exif?: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  price?: string;
  features: string[];
  iconName: string;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: string;
  duration: string;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  imageUrl: string;
}