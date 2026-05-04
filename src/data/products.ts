import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: "Men" | "Women" | "Kids" | "Accessories";
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  colors: string[];
  sizes: string[];
  description: string;
};

export const products: Product[] = [
  { id: "1", name: "Camel Wool Overcoat", brand: "Atelier", category: "Women", price: 289, originalPrice: 360, rating: 4.8, reviews: 128, image: p1, colors: ["#d4b896", "#1a1a1a", "#5b3a29"], sizes: ["XS","S","M","L","XL"], description: "Tailored from soft Italian wool, this oversized overcoat is the cornerstone of a refined cold-weather wardrobe." },
  { id: "2", name: "Court Leather Sneakers", brand: "Nordic", category: "Men", price: 145, rating: 4.6, reviews: 342, image: p2, colors: ["#ffffff", "#1a1a1a"], sizes: ["7","8","9","10","11","12"], description: "Hand-finished smooth leather low-top sneakers with a cushioned cork insole." },
  { id: "3", name: "Saddle Crossbody Bag", brand: "Maison", category: "Accessories", price: 220, originalPrice: 280, rating: 4.9, reviews: 87, image: p3, colors: ["#8b4a2b", "#1a1a1a", "#d4b896"], sizes: ["One Size"], description: "Hand-stitched full-grain leather crossbody with adjustable strap and brass hardware." },
  { id: "4", name: "Cashmere Turtleneck", brand: "Atelier", category: "Women", price: 175, rating: 4.7, reviews: 215, image: p4, colors: ["#1a1a1a", "#ffffff", "#d4b896"], sizes: ["XS","S","M","L"], description: "Pure Mongolian cashmere knit in a relaxed silhouette for everyday luxury." },
  { id: "5", name: "Slim Light Wash Denim", brand: "Nordic", category: "Men", price: 98, originalPrice: 130, rating: 4.4, reviews: 512, image: p5, colors: ["#a3c4e3", "#1a3a5c"], sizes: ["28","30","32","34","36"], description: "Five-pocket slim-fit jean in soft-wash organic denim with stretch comfort." },
  { id: "6", name: "Tortoise Round Sunglasses", brand: "Maison", category: "Accessories", price: 165, rating: 4.5, reviews: 96, image: p6, colors: ["#5b3a29", "#1a1a1a"], sizes: ["One Size"], description: "Hand-polished acetate frames with UV-400 polarized lenses." },
  { id: "7", name: "Striped Kids Overalls", brand: "Tinies", category: "Kids", price: 58, rating: 4.7, reviews: 64, image: p5, colors: ["#a3c4e3"], sizes: ["2T","3T","4T","5T"], description: "Playful denim overalls in soft cotton, built for movement." },
  { id: "8", name: "Minimal Black Sweater", brand: "Atelier", category: "Men", price: 132, rating: 4.6, reviews: 178, image: p4, colors: ["#1a1a1a"], sizes: ["S","M","L","XL"], description: "Mid-weight merino crewneck in jet black, tailored for a modern silhouette." },
];

export const categories = [
  { name: "Women", slug: "Women" },
  { name: "Men", slug: "Men" },
  { name: "Kids", slug: "Kids" },
  { name: "Accessories", slug: "Accessories" },
] as const;

export const brands = ["Atelier", "Nordic", "Maison", "Tinies"];
