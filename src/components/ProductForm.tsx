import { useProductForm } from '../hooks/useProductForm';
import type { Product, ProductFormData } from '../types/product';

interface ProductFormProps {
  product?: Product;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
}

function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const { formData, errors, mode, handleSubmit, updateField } = useProductForm(product, onSubmit);

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-950">{mode}</h2>
        <button
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-bold text-slate-600 transition hover:bg-slate-100"
          type="button"
          onClick={onCancel}
        >
          Close
        </button>
      </div>

      <label className="grid gap-2 font-bold text-slate-700">
        <span>Name</span>
        <input
          className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          value={formData.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Product name"
        />
        {errors.name && <small className="font-semibold text-red-600">{errors.name}</small>}
      </label>

      <label className="grid gap-2 font-bold text-slate-700">
        <span>Category</span>
        <input
          className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          value={formData.category}
          onChange={(event) => updateField('category', event.target.value)}
          placeholder="Category"
        />
        {errors.category && <small className="font-semibold text-red-600">{errors.category}</small>}
      </label>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="grid gap-2 font-bold text-slate-700">
          <span>Price</span>
          <input
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            min="0"
            step="0.01"
            type="number"
            value={formData.price}
            onChange={(event) => updateField('price', event.target.value)}
          />
          {errors.price && <small className="font-semibold text-red-600">{errors.price}</small>}
        </label>

        <label className="grid gap-2 font-bold text-slate-700">
          <span>Quantity</span>
          <input
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            min="0"
            step="1"
            type="number"
            value={formData.quantity}
            onChange={(event) => updateField('quantity', event.target.value)}
          />
          {errors.quantity && <small className="font-semibold text-red-600">{errors.quantity}</small>}
        </label>
      </div>

      <button
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 px-3.5 py-2.5 font-bold text-white transition hover:bg-brand-700"
        type="submit"
      >
        Save Product
      </button>
    </form>
  );
}

export default ProductForm;
