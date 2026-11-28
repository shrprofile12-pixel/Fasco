import { CategoryType } from "@/components/FilterProducts";

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: CategoryType;
  badge?: string;
}

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Classic Linen Shirt",
    price: 45,
    image: "/image.png",
    category: "Men's Fashion",
    badge: "New",
  },
  {
    id: 2,
    title: "Tailored Slim Blazer",
    price: 120,
    image: "/images.png",
    category: "Men's Fashion",
  },
  {
    id: 3,
    title: "Evening Silk Dress",
    price: 95,
    image: "/image 2 28.png",
    category: "Women's Fashion",
    badge: "Popular",
  },
  {
    id: 4,
    title: "Pleated Midi Skirt",
    price: 68,
    image: "/image 227.png",
    category: "Women's Fashion",
  },
  {
    id: 5,
    title: "Gold Layered Necklace",
    price: 35,
    image: "/image.png",
    category: "Women Accessories",
  },
  {
    id: 6,
    title: "Leather Crossbody Bag",
    price: 85,
    image: "/images.png",
    category: "Women Accessories",
  },
  {
    id: 7,
    title: "Minimalist Leather Belt",
    price: 30,
    image: "/image 2 28.png",
    category: "Men Accessories",
  },
  {
    id: 8,
    title: "Chronograph Wrist Watch",
    price: 150,
    image: "/image 227.png",
    category: "Men Accessories",
  },
  {
    id: 9,
    title: "Seasonal Bundle Set",
    price: 75,
    image: "/image.png",
    category: "Discount Deals",
    badge: "30% Off",
  },
  {
    id: 10,
    title: "Weekend Clearance Jacket",
    price: 60,
    image: "/images.png",
    category: "Discount Deals",
    badge: "Sale",
  },
];