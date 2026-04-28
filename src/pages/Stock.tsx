import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useStockMovement } from '../hooks/useStockMovement';

function Stock() {
  const {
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
  } = useStockMovement();

  return (
    <section className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
      <form
        className="grid content-start gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5"
        onSubmit={handleSubmit}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-950">Stock Movement</h2>
          <span className="text-sm text-slate-500">Current stock: {selectedProduct?.quantity ?? 0}</span>
        </div>

        <label className="grid gap-2 font-bold text-slate-700">
          <span>Product</span>
          <select
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
          >
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 font-extrabold transition ${
              mode === 'in'
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-brand-50 hover:text-slate-950'
            }`}
            type="button"
            onClick={() => setMode('in')}
          >
            <ArrowUpCircle size={18} />
            Stock In
          </button>
          <button
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 font-extrabold transition ${
              mode === 'out'
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-brand-50 hover:text-slate-950'
            }`}
            type="button"
            onClick={() => setMode('out')}
          >
            <ArrowDownCircle size={18} />
            Stock Out
          </button>
        </div>

        <label className="grid gap-2 font-bold text-slate-700">
          <span>Quantity</span>
          <input
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 font-normal text-slate-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            min="1"
            step="1"
            type="number"
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
          />
        </label>

        {message && (
          <p
            className={`m-0 rounded-lg px-3 py-2.5 font-bold ${
              message.includes('successfully')
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {message}
          </p>
        )}

        <button
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 px-3.5 py-2.5 font-bold text-white transition hover:bg-brand-700"
          type="submit"
        >
          Update Stock
        </button>
      </form>

      <aside className="grid content-start gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
        <p className="m-0 text-xs font-extrabold uppercase text-brand-600">Selected Product</p>
        <h2 className="text-2xl font-bold text-slate-950">{selectedProduct?.name ?? 'No product selected'}</h2>
        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <span
            className="block h-full rounded-full bg-emerald-500"
            style={{ '--stock-width': stockWidth, width: 'var(--stock-width)' } as CSSProperties}
          />
        </div>
        <dl className="m-0 grid gap-3">
          <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
            <dt className="text-slate-500">Category</dt>
            <dd className="m-0 text-right font-extrabold text-slate-950">{selectedProduct?.category ?? '-'}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
            <dt className="text-slate-500">SKU</dt>
            <dd className="m-0 text-right font-extrabold text-slate-950">{selectedProduct?.sku ?? '-'}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
            <dt className="text-slate-500">Available</dt>
            <dd className="m-0 text-right font-extrabold text-slate-950">
              {selectedProduct?.quantity ?? 0} units
            </dd>
          </div>
        </dl>
      </aside>
    </section>
  );
}

export default Stock;
