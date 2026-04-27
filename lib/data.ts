import { Category, Collection, Product } from "../types/commerce";

export const mockCategories: Category[] = [
  { id: "cat_1", name: "All Apparel", slug: "all" },
  { id: "cat_2", name: "Outerwear", slug: "outerwear" },
  { id: "cat_3", name: "Tees", slug: "tees" },
  { id: "cat_4", name: "Bottoms", slug: "bottoms" },
];

export const mockCollections: Collection[] = [
  { id: "col_1", name: "Drop 1: The Syndicate", slug: "the-syndicate" },
  { id: "col_2", name: "Limited Release", slug: "limited-release" },
];

export const mockProducts: Product[] = [
  {
    id: "prod_1",
    title: "Dragon Flame Wide-Leg",
    slug: "dragon-flame-wide-leg",
    description: "Heavyweight 14oz denim featuring hand-printed dragon motifs climbing the lower hem. Extremely wide, pooling silhouette mimicking traditional Panjabi silhouettes with modern brutalist cuts.",
    price: 180,
    stock_status: "in_stock",
    category_id: "cat_4",
    collection_id: "col_1",
    sku: "SYND-BTM-01",
    imageSrc: "/images/drop-1.jpg",
    galleryUrls: ["/images/drop-1.jpg"],
  },
  {
    id: "prod_2",
    title: "Fear Of God Heavy Hoodie",
    slug: "fear-of-god-heavy-hoodie",
    description: "A 500GSM ultra-heavyweight cotton fleece. Boxy, cropped fit dropping perfectly at the waistline with elongated sleeves. Features distressed Syndicate lettering on the chest.",
    price: 220,
    stock_status: "in_stock",
    category_id: "cat_2",
    collection_id: "col_1",
    sku: "SYND-OUT-01",
    imageSrc: "/images/drop-2.jpg",
    galleryUrls: ["/images/drop-2.jpg"],
  },
  {
    id: "prod_3",
    title: "Youngblood Skull Acid Tee",
    slug: "youngblood-skull-acid-tee",
    description: "Vintage washed acid-black t-shirt. Oversized drop-shoulder fit. The back features a massive crack-printed skull representing the Panjabi death-before-dishonor ethos.",
    price: 65,
    stock_status: "in_stock",
    category_id: "cat_3",
    collection_id: "col_2",
    sku: "LTD-TEE-01",
    imageSrc: "/images/drop-3.jpg",
    galleryUrls: ["/images/drop-3.jpg"],
  },
];

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  if (categorySlug === "all" || !categorySlug) return mockProducts;
  const category = mockCategories.find((c) => c.slug === categorySlug);
  if (!category) return [];
  return mockProducts.filter((p) => p.category_id === category.id);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return mockProducts.find((p) => p.slug === slug);
}
