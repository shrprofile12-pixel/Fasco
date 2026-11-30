export interface ShopProductItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  colors: string[];
  sizes: string[];
  brand: string;
  collection: string;
  tags: string[];
  soldOut?: boolean;
  badge?: string;
}

export function getProductBySlug(slug: string): ShopProductItem | undefined {
  return SHOP_PRODUCTS.find((item) => item.slug === slug);
}

export const SHOP_PRODUCTS: ShopProductItem[] = [
  {
    id: 1,
    slug: "classic-linen-shirt",
    title: "Classic Linen Shirt",
    description:
      "Lightweight, breathable linen shirt crafted for effortless everyday wear with a clean collar and relaxed silhouette.",
    price: 45,
    image: "/image.png",
    images: ["/image.png", "/images.png", "/image 2 28.png"],
    colors: ["#FF6B6B", "#5CA6FF", "#222222"],
    sizes: ["S", "M", "L", "XL"],
    brand: "Minimog",
    collection: "New arrivals",
    tags: ["Fashion", "Minimog"],
    badge: "New",
  },
  {
    id: 2,
    slug: "tailored-slim-blazer",
    title: "Tailored Slim Blazer",
    description:
      "Structured slim-fit blazer tailored for sharp smart-casual and evening outfits with a smooth inner lining.",
    price: 120,
    oldPrice: 150,
    image: "/images.png",
    images: ["/images.png", "/image.png", "/image 227.png"],
    colors: ["#222222", "#697BFF"],
    sizes: ["M", "L", "XL"],
    brand: "Retrolie Brook",
    collection: "Best sellers",
    tags: ["Fashion", "Vagabond"],
  },
  {
    id: 3,
    slug: "evening-silk-dress",
    title: "Evening Silk Dress",
    description:
      "Fluid silk-blend dress designed with a flattering drape and subtle sheen for dinners, parties, and special occasions.",
    price: 95,
    image: "/image 2 28.png",
    images: ["/image 2 28.png", "/image 227.png", "/image.png"],
    colors: ["#F26BFF", "#FF6B6B", "#63F5C8"],
    sizes: ["S", "M", "L"],
    brand: "Learts",
    collection: "Best sellers",
    tags: ["Fashion", "Beachwear"],
    badge: "Popular",
  },
  {
    id: 4,
    slug: "pleated-midi-skirt",
    title: "Pleated Midi Skirt",
    description:
      "Crisp pleated midi skirt with comfortable waist movement that pairs easily with tees, blouses, or knits.",
    price: 68,
    image: "/image 227.png",
    images: ["/image 227.png", "/image 2 28.png", "/images.png"],
    colors: ["#FFF159", "#67F59A", "#8A6BFF"],
    sizes: ["S", "M", "L"],
    brand: "Abby",
    collection: "All products",
    tags: ["Fashion", "Denim"],
  },
  {
    id: 5,
    slug: "gold-layered-necklace",
    title: "Gold Layered Necklace",
    description:
      "Delicate multi-strand gold-tone necklace built for everyday layering and adding a refined finish to neckline cuts.",
    price: 35,
    image: "/image.png",
    images: ["/image.png", "/image 227.png"],
    colors: ["#FFF159", "#FF7A2F"],
    sizes: ["S", "M"],
    brand: "Learts",
    collection: "Accessories",
    tags: ["Fashion", "Sunglasses"],
  },
  {
    id: 6,
    slug: "leather-crossbody-bag",
    title: "Leather Crossbody Bag",
    description:
      "Compact textured crossbody bag with an adjustable strap and practical compartments for daily essentials.",
    price: 85,
    image: "/images.png",
    images: ["/images.png", "/image 2 28.png", "/image 227.png"],
    colors: ["#FF7A2F", "#222222", "#B66BFF"],
    sizes: ["M", "L"],
    brand: "Vagabond",
    collection: "Accessories",
    tags: ["Bags", "Fashion", "Vagabond"],
    soldOut: true,
  },
  {
    id: 7,
    slug: "minimalist-leather-belt",
    title: "Minimalist Leather Belt",
    description:
      "Clean everyday leather belt finished with a classic metal buckle for trousers, jeans, and tailored pants.",
    price: 30,
    image: "/image 2 28.png",
    images: ["/image 2 28.png", "/image.png"],
    colors: ["#222222", "#9BFF6B"],
    sizes: ["S", "M", "L", "XL"],
    brand: "Minimog",
    collection: "Accessories",
    tags: ["Belt", "Minimog"],
  },
  {
    id: 8,
    slug: "chronograph-wrist-watch",
    title: "Chronograph Wrist Watch",
    description:
      "Modern chronograph timepiece featuring a clean dial layout and durable strap suited for work or weekend wear.",
    price: 150,
    image: "/image 227.png",
    images: ["/image 227.png", "/images.png", "/image.png"],
    colors: ["#64B5FF", "#222222"],
    sizes: ["M", "L"],
    brand: "Retrolie Brook",
    collection: "New arrivals",
    tags: ["Fashion", "Sunglasses"],
  },
  {
    id: 9,
    slug: "seasonal-bundle-set",
    title: "Seasonal Bundle Set",
    description:
      "Curated multi-piece seasonal bundle offering coordinated staples and bundled value for effortless outfit planning.",
    price: 75,
    oldPrice: 105,
    image: "/image.png",
    images: ["/image.png", "/images.png", "/image 2 28.png", "/image 227.png"],
    colors: ["#63F5F0", "#FF6363", "#FFF159"],
    sizes: ["S", "M", "L", "XL"],
    brand: "Abby",
    collection: "All products",
    tags: ["Fashion", "Hats", "Sandal"],
    badge: "30% Off",
  },
  {
    id: 10,
    slug: "weekend-clearance-jacket",
    title: "Weekend Clearance Jacket",
    description:
      "Versatile transitional jacket with easy layering fit and pocket utility for cool mornings and casual outings.",
    price: 60,
    oldPrice: 85,
    image: "/images.png",
    images: ["/images.png", "/image 227.png", "/image 2 28.png"],
    colors: ["#FF6B6B", "#697BFF"],
    sizes: ["M", "L", "XL"],
    brand: "Vagabond",
    collection: "All products",
    tags: ["Denim", "Snacker", "Vagabond"],
    badge: "Sale",
  },
];