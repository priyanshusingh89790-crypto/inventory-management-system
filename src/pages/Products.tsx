import { Plus, Search } from 'lucide-react';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import { useProductsPage } from '../hooks/useProductsPage';

function Products() {
  const {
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
  } = useProductsPage();

  return (
    <section className="grid gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <label className="inline-flex min-h-10 w-full items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-slate-500 shadow-sm sm:max-w-md">
            <Search size={18} />
            <input
              className="min-h-10 w-full border-0 bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search product name"
            />
          </label>

          <select
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-slate-900 shadow-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 px-3.5 py-2.5 font-bold text-white transition hover:bg-brand-700"
          type="button"
          onClick={openAddForm}
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {isFormOpen && (
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
          <ProductForm product={editingProduct} onSubmit={handleSubmit} onCancel={closeForm} />
        </div>
      )}

      <ProductTable
        products={filteredProducts}
        onEdit={openEditForm}
        onDelete={deleteProduct}
        onSort={toggleSortDirection}
      />
    </section>
  );
}

export default Products;
