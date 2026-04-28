import { AlertTriangle, Boxes, Layers3, PlusCircle } from 'lucide-react';
import LoadingState from '../components/LoadingState';
import SummaryCard from '../components/SummaryCard';
import { useInventory } from '../hooks/useInventory';
import type { NavKey } from '../types/navigation';
import { formatCurrency, formatNumber } from '../utils/formatters';

interface DashboardProps {
  onNavigate: (page: NavKey) => void;
}

function Dashboard({ onNavigate }: DashboardProps) {
  const { products, lowStockLimit } = useInventory();

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, product) => sum + product.quantity, 0);
  const lowStockItems = products.filter((product) => product.quantity <= lowStockLimit);
  const inventoryValue = products.reduce((sum, product) => sum + product.price * product.quantity, 0);

  return (
    <section className="grid gap-5">
      <LoadingState />

      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          label="Total Products"
          value={formatNumber(totalProducts)}
          detail="Active SKUs"
          icon={Boxes}
        />
        <SummaryCard
          label="Total Stock"
          value={formatNumber(totalStock)}
          detail="Units available"
          icon={Layers3}
          tone="success"
        />
        <SummaryCard
          label="Low Stock Items"
          value={formatNumber(lowStockItems.length)}
          detail={`At or below ${lowStockLimit} units`}
          icon={AlertTriangle}
          tone="warning"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <article className="flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-extrabold uppercase text-brand-600">Stock Value</p>
            <h2 className="mb-1.5 text-3xl font-bold text-slate-950">{formatCurrency(inventoryValue)}</h2>
            <span className="text-sm text-slate-500">Estimated value based on current quantities.</span>
          </div>
          <button
            className="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-600 px-3.5 py-2.5 font-bold text-white transition hover:bg-brand-700"
            type="button"
            onClick={() => onNavigate('products')}
          >
            <PlusCircle size={18} />
            Manage Products
          </button>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-950">Low Stock Watchlist</h2>
            <span className="text-sm text-slate-500">{lowStockItems.length} items</span>
          </div>
          <div className="mt-4 grid gap-2.5">
            {lowStockItems.map((product) => (
              <div
                className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3"
                key={product.id}
              >
                <div>
                  <strong className="block text-slate-950">{product.name}</strong>
                  <span className="block text-sm text-slate-500">{product.category}</span>
                </div>
                <b className="text-orange-700">{product.quantity}</b>
              </div>
            ))}
            {lowStockItems.length === 0 && (
              <p className="m-0 text-sm text-slate-500">All products have healthy stock.</p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

export default Dashboard;
