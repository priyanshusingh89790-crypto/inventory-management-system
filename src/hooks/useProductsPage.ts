import { useMemo, useState } from 'react';
import type { Product, ProductFormData } from '../types/product';
import { useInventory } from './useInventory';

type SortDirection = 'asc' | 'desc';

export function useProductsPage() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useInventory();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => product.name.toLowerCase().includes(query.trim().toLowerCase()))
      .filter((product) => category === 'all' || product.category === category)
      .sort((a, b) =>
        sortDirection === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
      );
  }, [products, query, category, sortDirection]);

  const openAddForm = () => {
    setEditingProduct(undefined);
    setIsFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setEditingProduct(undefined);
    setIsFormOpen(false);
  };

  const handleSubmit = (formData: ProductFormData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
    } else {
      addProduct(formData);
    }
    closeForm();
  };

  const toggleSortDirection = () => {
    setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
  };

  return {
    categories,
    query,
    setQuery,
    category,
    setCategory,
    isFormOpen,
    editingProduct,
    filteredProducts,
    deleteProduct,
    openAddForm,
    openEditForm,
    closeForm,
    handleSubmit,
    toggleSortDirection,
  };
}
