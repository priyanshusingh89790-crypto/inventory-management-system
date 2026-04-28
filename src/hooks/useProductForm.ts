import { type FormEvent, useMemo, useState } from 'react';
import type { Product, ProductFormData } from '../types/product';

interface FormErrors {
  name?: string;
  category?: string;
  price?: string;
  quantity?: string;
}

const emptyForm: ProductFormData = {
  name: '',
  category: '',
  price: 0,
  quantity: 0,
};

const getInitialFormData = (product?: Product): ProductFormData =>
  product
    ? {
        name: product.name,
        category: product.category,
        price: product.price,
        quantity: product.quantity,
      }
    : emptyForm;

export function useProductForm(product: Product | undefined, onSubmit: (data: ProductFormData) => void) {
  const [formData, setFormData] = useState<ProductFormData>(() => getInitialFormData(product));
  const [errors, setErrors] = useState<FormErrors>({});

  const mode = useMemo(() => (product ? 'Edit Product' : 'Add Product'), [product]);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim()) nextErrors.name = 'Product name is required';
    if (!formData.category.trim()) nextErrors.category = 'Category is required';
    if (!Number.isFinite(formData.price) || formData.price <= 0) {
      nextErrors.price = 'Price must be greater than 0';
    }
    if (!Number.isInteger(formData.quantity) || formData.quantity < 0) {
      nextErrors.quantity = 'Quantity must be a positive whole number';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    });
  };

  const updateField = (field: keyof ProductFormData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: field === 'name' || field === 'category' ? value : Number(value),
    }));
  };

  return {
    formData,
    errors,
    mode,
    handleSubmit,
    updateField,
  };
}
