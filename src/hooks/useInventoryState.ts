import { useMemo, useState } from 'react';
import { dummyProducts, LOW_STOCK_LIMIT } from '../data/products';
import type { InventoryContextValue } from '../context/InventoryContext';
import type { Product, ProductFormData, StockMode } from '../types/product';

const makeSku = (name: string, category: string) => {
  const categoryCode = category.slice(0, 2).toUpperCase().padEnd(2, 'X');
  const nameCode = name.slice(0, 3).toUpperCase().padEnd(3, 'X');
  return `${categoryCode}-${nameCode}-${Math.floor(1000 + Math.random() * 9000)}`;
};

const today = () => new Date().toISOString().slice(0, 10);

export function useInventoryState(): InventoryContextValue {
  const [products, setProducts] = useState<Product[]>(dummyProducts);

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))).sort(),
    [products],
  );

  const addProduct = (product: ProductFormData) => {
    const newProduct: Product = {
      ...product,
      id: crypto.randomUUID(),
      sku: makeSku(product.name, product.category),
      updatedAt: today(),
    };
    setProducts((current) => [newProduct, ...current]);
  };

  const updateProduct = (id: string, product: ProductFormData) => {
    setProducts((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              ...product,
              updatedAt: today(),
            }
          : item,
      ),
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((current) => current.filter((product) => product.id !== id));
  };

  const updateStock = (productId: string, quantity: number, mode: StockMode) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return false;
    if (mode === 'out' && product.quantity - quantity < 0) return false;

    setProducts((current) =>
      current.map((item) => {
        if (item.id !== productId) return item;
        return {
          ...item,
          quantity: mode === 'in' ? item.quantity + quantity : item.quantity - quantity,
          updatedAt: today(),
        };
      }),
    );
    return true;
  };

  return useMemo(
    () => ({
      products,
      categories,
      lowStockLimit: LOW_STOCK_LIMIT,
      addProduct,
      updateProduct,
      deleteProduct,
      updateStock,
    }),
    [products, categories],
  );
}
