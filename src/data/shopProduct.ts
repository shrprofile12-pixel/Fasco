export interface ShopProductItem {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  colors: string[];
  sizes: string[];
  brand: string;
  collection: string;
  tags: string[];
  soldOut?: boolean;
  badge?: string;
}

export const SHOP_PRODUCTS: ShopProductItem[] = [
  {
    id: 1,
    title: "Classic Linen Shirt",
    price: 45,
    image: "/image.png",
    colors: ["#FF6B6B", "#5CA6FF", "#222222"],
    sizes: ["S", "M", "L", "XL"],
    brand: "Minimog",
    collection: "New arrivals",
    tags: ["Fashion", "Minimog"],
    badge: "New",
  },
  {
    id: 2,
    title: "Tailored Slim Blazer",
    price: 120,
    oldPrice: 150,
    image: "/images.png",
    colors: ["#222222", "#697BFF"],
    sizes: ["M", "L", "XL"],
    brand: "Retrolie Brook",
    collection: "Best sellers",
    tags: ["Fashion", "Vagabond"],
  },
  {
    id: 3,
    title: "Evening Silk Dress",
    price: 95,
    image: "/image 2 28.png",
    colors: ["#F26BFF", "#FF6B6B", "#63F5C8"],
    sizes: ["S", "M", "L"],
    brand: "Learts",
    collection: "Best sellers",
    tags: ["Fashion", "Beachwear"],
    badge: "Popular",
  },
  {
    id: 4,
    title: "Pleated Midi Skirt",
    price: 68,
    image: "/image 227.png",
    colors: ["#FFF159", "#67F59A", "#8A6BFF"],
    sizes: ["S", "M", "L"],
    brand: "Abby",
    collection: "All products",
    tags: ["Fashion", "Denim"],
  },
  {
    id: 5,
    title: "Gold Layered Necklace",
    price: 35,
    image: "/image.png",
    colors: ["#FFF159", "#FF7A2F"],
    sizes: ["S", "M"],
    brand: "Learts",
    collection: "Accessories",
    tags: ["Fashion", "Sunglasses"],
  },
  {
    id: 6,
    title: "Leather Crossbody Bag",
    price: 85,
    image: "/images.png",
    colors: ["#FF7A2F", "#222222", "#B66BFF"],
    sizes: ["M", "L"],
    brand: "Vagabond",
    collection: "Accessories",
    tags: ["Bags", "Fashion", "Vagabond"],
    soldOut: true,
  },
  {
    id: 7,
    title: "Minimalist Leather Belt",
    price: 30,
    image: "/image 2 28.png",
    colors: ["#222222", "#9BFF6B"],
    sizes: ["S", "M", "L", "XL"],
    brand: "Minimog",
    collection: "Accessories",
    tags: ["Belt", "Minimog"],
  },
  {
    id: 8,
    title: "Chronograph Wrist Watch",
    price: 150,
    image: "/image 227.png",
    colors: ["#64B5FF", "#222222"],
    sizes: ["M", "L"],
    brand: "Retrolie Brook",
    collection: "New arrivals",
    tags: ["Fashion", "Sunglasses"],
  },
  {
    id: 9,
    title: "Seasonal Bundle Set",
    price: 75,
    oldPrice: 105,
    image: "/image.png",
    colors: ["#63F5F0", "#FF6363", "#FFF159"],
    sizes: ["S", "M", "L", "XL"],
    brand: "Abby",
    collection: "All products",
    tags: ["Fashion", "Hats", "Sandal"],
    badge: "30% Off",
  },
  {
    id: 10,
    title: "Weekend Clearance Jacket",
    price: 60,
    oldPrice: 85,
    image: "/images.png",
    colors: ["#FF6B6B", "#697BFF"],
    sizes: ["M", "L", "XL"],
    brand: "Vagabond",
    collection: "All products",
    tags: ["Denim", "Snacker", "Vagabond"],
    badge: "Sale",
  },
];