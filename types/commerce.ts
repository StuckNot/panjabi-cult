export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description?: string;
  launchedAt?: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  stock_status: 'in_stock' | 'out_of_stock' | 'preorder';
  category_id: string;
  collection_id: string;
  sku: string;
  imageSrc: string;
  galleryUrls: string[];
}
