import { createContext, type ReactNode } from 'react';
import { useInventoryState } from '../hooks/useInventoryState';
import type { Product, ProductFormData, StockMode } from '../types/product';

export interface InventoryContextValue {
    products: Product[];
    categories: string[];
    lowStockLimit: number;
    addProduct: (product: ProductFormData) => void;
    updateProduct: (id: string, product: ProductFormData) => void;
    deleteProduct: (id: string) => void;
    updateStock: (productId: string, quantity: number, mode: StockMode) => boolean;
}

export const InventoryContext = createContext<InventoryContextValue | undefined>(undefined);

export function InventoryProvider({ children }: { children: ReactNode }) {
    const value = useInventoryState();

    return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}
