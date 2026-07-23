export interface Category {
  id: string;
  name: string;
  displayOrder: number;
  children: Category[];
  productCount: number;
  hasProducts: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  displayOrder: number;
  isAdHoc: boolean;
}

export interface ProductsResponse {
  data: Product[];
  page: number;
  limit: number;
  items: number;
  totalPages: number;
  totalItems: number;
  isLastPage: boolean;
  isFirstPage: boolean;
  product_id?: string;
}
