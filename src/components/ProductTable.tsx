import { ArrowDownUp, Pencil, Trash2 } from 'lucide-react';
import type { Product } from '../types/product';
import { formatCurrency } from '../utils/formatters';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onSort: () => void;
}

function ProductTable({ products, onEdit, onDelete, onSort }: ProductTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
        <thead>
          <tr>
            <th className="border-b border-slate-200 bg-slate-50 p-4 text-left align-middle text-xs font-extrabold uppercase text-slate-500">
              <button
                className="inline-flex items-center gap-2 bg-transparent p-0 font-extrabold uppercase text-inherit"
                type="button"
                onClick={onSort}
              >
                Name <ArrowDownUp size={14} />
              </button>
            </th>
            <th className="border-b border-slate-200 bg-slate-50 p-4 text-left align-middle text-xs font-extrabold uppercase text-slate-500">
              Category
            </th>
            <th className="border-b border-slate-200 bg-slate-50 p-4 text-left align-middle text-xs font-extrabold uppercase text-slate-500">
              Price
            </th>
            <th className="border-b border-slate-200 bg-slate-50 p-4 text-left align-middle text-xs font-extrabold uppercase text-slate-500">
              Quantity
            </th>
            <th className="border-b border-slate-200 bg-slate-50 p-4 text-left align-middle text-xs font-extrabold uppercase text-slate-500">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="border-b border-slate-200 p-4 align-middle">
                <strong className="block text-slate-950">{product.name}</strong>
                <span className="mt-1 block text-sm text-slate-500">{product.sku}</span>
              </td>
              <td className="border-b border-slate-200 p-4 align-middle text-slate-700">
                {product.category}
              </td>
              <td className="border-b border-slate-200 p-4 align-middle text-slate-700">
                {formatCurrency(product.price)}
              </td>
              <td className="border-b border-slate-200 p-4 align-middle">
                <span
                  className={`inline-grid min-w-11 place-items-center rounded-full px-2.5 py-1.5 font-extrabold ${
                    product.quantity <= 10
                      ? 'bg-orange-50 text-orange-700'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {product.quantity}
                </span>
              </td>
              <td className="border-b border-slate-200 p-4 align-middle">
                <div className="flex flex-wrap gap-2">
                  <button
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 font-bold text-slate-700 transition hover:bg-slate-50"
                    type="button"
                    onClick={() => onEdit(product)}
                  >
                    <Pencil size={16} />
                    <span>Edit</span>
                  </button>
                  <button
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 font-bold text-red-700 transition hover:bg-red-50"
                    type="button"
                    onClick={() => onDelete(product.id)}
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      {products.length === 0 && (
        <div className="grid place-items-center gap-1.5 p-10 text-slate-500">
          <strong className="text-slate-700">No products found</strong>
          <span className="text-sm">Try a different search or category filter.</span>
        </div>
      )}
    </div>
  );
}

export default ProductTable;
