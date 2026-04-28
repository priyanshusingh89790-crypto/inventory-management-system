export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  sku: string;
  updatedAt: string;
}

export type ProductFormData = Omit<Product, 'id' | 'sku' | 'updatedAt'>;

export type StockMode = 'in' | 'out';
