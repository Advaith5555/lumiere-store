export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: "INR";
  category: string;
  collection?: string;
  colors: { name: string; hex: string }[];
  sizes?: string[];
  images: string[];
  features: string[];
  specs: { label: string; value: string }[];
  rating: number;
  reviewCount: number;
  badge?: "New" | "Bestseller" | "Limited" | "Restocked";
  inStock: boolean;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  location: string;
};
