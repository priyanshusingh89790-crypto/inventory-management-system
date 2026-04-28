import { type FormEvent, useMemo, useState } from 'react';
import type { StockMode } from '../types/product';
import { useInventory } from './useInventory';

export function useStockMovement() {
  const { products, updateStock } = useInventory();
  const [productId, setProductId] = useState(products[0]?.id ?? '');
  const [mode, setMode] = useState<StockMode>('in');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === productId),
    [products, productId],
  );
  const stockWidth = `${Math.min((selectedProduct?.quantity ?? 0) * 2, 100)}%`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');

    if (!selectedProduct) {
      setMessage('Select a product first.');
      return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setMessage('Quantity must be greater than 0.');
      return;
    }

    const success = updateStock(productId, quantity, mode);
    setMessage(success ? 'Stock updated successfully.' : 'Stock out cannot make quantity negative.');
  };

  return {
    products,
    productId,
    setProductId,
    mode,
    setMode,
    quantity,
    setQuantity,
    message,
    selectedProduct,
    stockWidth,
    handleSubmit,
  };
}
