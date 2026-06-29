import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function ProductTable() {
  const {
    categories,
    cart,
    increaseQty,
    decreaseQty,
    updateQty,
  } = useStore();

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedCategories, setCollapsedCategories] = useState(new Set());

  const toggleCategoryCollapse = (slug) => {
    const newCollapsed = new Set(collapsedCategories);
    if (newCollapsed.has(slug)) {
      newCollapsed.delete(slug);
    } else {
      newCollapsed.add(slug);
    }
    setCollapsedCategories(newCollapsed);
  };

  const shouldShowCategory = (slug) => {
    if (activeCategory !== 'all' && activeCategory !== slug) {
      return false;
    }
    return true;
  };

  const shouldShowProduct = (categorySlug, product) => {
    if (activeCategory !== 'all' && activeCategory !== categorySlug) {
      return false;
    }
    if (collapsedCategories.has(categorySlug)) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      return product.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  };

  // Helper to format currency
  const formatCurrency = (val) => {
    return parseFloat(val).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  };

  // Compute number of filtered products currently shown
  let totalFilteredProductsCount = 0;
  categories.forEach((cat) => {
    if (shouldShowCategory(cat.slug)) {
      cat.products.forEach((prod) => {
        if (shouldShowProduct(cat.slug, prod)) {
          totalFilteredProductsCount++;
        }
      });
    }
  });

  return (
    <section id="quick-order" className="container mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8 items-start">
      {/* Left: Category sidebar filters (Hidden on Mobile, Sticky on Desktop) */}
      <aside className="hidden lg:block lg:w-64 flex-shrink-0 lg:sticky lg:top-24 space-y-4 select-none">
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest border-b border-slate-150 pb-2.5 mb-3 flex justify-between items-center">
            <span>Categories</span>
            <i className="fa-solid fa-filter text-slate-400 text-xs"></i>
          </h3>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => setActiveCategory('all')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs flex items-center gap-2 whitespace-nowrap transition-all duration-200 ${
                activeCategory === 'all'
                  ? 'bg-crimson-600 text-white font-extrabold shadow'
                  : 'text-slate-650 hover:bg-slate-100'
              }`}
            >
              <i className="fa-solid fa-boxes-stacked text-[11px] opacity-80"></i> All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs flex items-center gap-2 whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.slug
                    ? 'bg-crimson-600 text-white font-extrabold shadow'
                    : 'text-slate-655 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-fire-flame-curved text-[11px] opacity-80"></i> {cat.name}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Right: Product list spreadsheet */}
      <div className="flex-grow w-full space-y-6">
        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
          <div className="relative w-full sm:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
              <i className="fa-solid fa-magnifying-glass text-xs"></i>
            </span>
            <input
              type="text"
              placeholder="Search firecrackers by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-slate-350 focus:bg-white rounded-xl py-2 pl-10 pr-4 text-xs text-slate-700 placeholder-slate-400 focus:ring-1 focus:ring-slate-300 focus:outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold select-none">
            <span>Showing <strong className="text-crimson-600">{totalFilteredProductsCount}</strong> products</span>
          </div>
        </div>

        {/* Dynamic Spreadsheet Grid */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto sm:overflow-visible">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-100/60 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px] select-none">
                  <th className="py-4 px-3 sm:px-4">Cracker Details</th>
                  <th className="hidden sm:table-cell py-4 px-4 w-28 text-center">Unit / Box</th>
                  <th className="py-4 px-3 sm:px-4 w-24 sm:w-36 text-right">Price (₹)</th>
                  <th className="py-4 px-3 sm:px-4 w-28 sm:w-40 text-center">Order Qty</th>
                  <th className="hidden md:table-cell py-4 px-4 w-28 text-right pr-6">Total (₹)</th>
                  <th className="py-4 px-3 sm:px-4 w-28 text-right pr-4">Sub Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {categories.map((cat) => {
                  if (!shouldShowCategory(cat.slug)) return null;

                  const isCollapsed = collapsedCategories.has(cat.slug);
                  
                  return (
                    <React.Fragment key={cat.id}>
                      {/* Category Header Row */}
                      <tr
                        onClick={() => toggleCategoryCollapse(cat.slug)}
                        className="bg-slate-50 font-bold text-slate-700 border-b border-slate-200/80 select-none cursor-pointer hover:bg-slate-100 transition-colors"
                      >
                        <td colSpan={6} className="py-3 px-3 sm:px-4 flex items-center justify-between text-crimson-655 tracking-wider">
                          <div className="flex items-center gap-2">
                            <i className="fa-solid fa-fire text-[10px] text-crimson-500"></i>
                            <span>{cat.name}</span>
                          </div>
                          <i
                            className={`fa-solid fa-chevron-down text-[10px] text-slate-400 transition-transform duration-200 ${
                              isCollapsed ? '-rotate-90' : 'rotate-0'
                            }`}
                          ></i>
                        </td>
                      </tr>

                      {/* Products list within Category */}
                      {!isCollapsed && cat.products.map((prod) => {
                        if (!shouldShowProduct(cat.slug, prod)) return null;

                        const cartItem = cart[prod.id];
                        const qty = cartItem ? cartItem.qty : 0;
                        const rowTotal = qty * parseFloat(prod.selling_price);

                        return (
                          <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors">
                            {/* Product Info */}
                            <td className="py-3.5 px-3 sm:px-4 flex items-center gap-2 sm:gap-3">
                              <div className="hidden sm:flex w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 items-center justify-center text-slate-400 overflow-hidden flex-shrink-0">
                                {prod.image ? (
                                  <img src={`/${prod.image}`} alt={prod.name} className="object-cover w-full h-full" />
                                ) : (
                                  <i className="fa-solid fa-sparkles text-sm text-crimson-450/40"></i>
                                )}
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-extrabold text-slate-800 text-xs leading-normal">{prod.name}</h4>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest">{cat.name}</span>
                                  <span className="sm:hidden text-[9px] font-bold text-slate-500 bg-slate-100 border border-slate-150 px-1.5 py-0.5 rounded-md font-mono">{prod.pack_size}</span>
                                </div>
                              </div>
                            </td>

                            {/* Pack size */}
                            <td className="hidden sm:table-cell py-3.5 px-4 text-center text-slate-650 font-bold font-mono">
                              {prod.pack_size}
                            </td>

                            {/* Prices */}
                            <td className="py-3.5 px-3 sm:px-4 text-right">
                              <div className="text-slate-400 text-[10px] line-through">₹{formatCurrency(prod.mrp)}</div>
                              <div className="text-crimson-650 font-extrabold">₹{formatCurrency(prod.selling_price)}</div>
                            </td>

                            {/* Qty selectors */}
                            <td className="py-3.5 px-3 sm:px-4 text-center">
                              <div className="inline-flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5 sm:p-1 select-none">
                                <button
                                  onClick={() => decreaseQty(prod.id)}
                                  className="w-6 h-6 sm:w-7 sm:h-7 text-slate-655 hover:text-slate-900 hover:bg-white rounded flex items-center justify-center font-bold text-xs transition-colors shadow-sm"
                                >
                                  <i className="fa-solid fa-minus text-[8px] sm:text-[9px]"></i>
                                </button>
                                <input
                                  type="number"
                                  value={qty || ''}
                                  onChange={(e) => updateQty(prod, e.target.value)}
                                  placeholder="0"
                                  className="w-8 sm:w-12 text-center bg-transparent border-0 text-xs font-black text-slate-800 placeholder-slate-400 focus:ring-0 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                />
                                <button
                                  onClick={() => increaseQty(prod)}
                                  className="w-6 h-6 sm:w-7 sm:h-7 text-slate-655 hover:text-slate-900 hover:bg-white rounded flex items-center justify-center font-bold text-xs transition-colors shadow-sm"
                                >
                                  <i className="fa-solid fa-plus text-[8px] sm:text-[9px]"></i>
                                </button>
                              </div>
                            </td>

                            {/* Row Total (Desktop only) */}
                            <td className="hidden md:table-cell py-3.5 px-4 text-right font-extrabold text-slate-800 pr-6">
                              ₹{formatCurrency(rowTotal)}
                            </td>

                            {/* Sub Total (always visible) */}
                            <td className="py-3.5 px-3 sm:px-4 text-right pr-4">
                              <span className="font-extrabold text-crimson-600">
                                {qty > 0 ? `₹${formatCurrency(rowTotal)}` : '—'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
