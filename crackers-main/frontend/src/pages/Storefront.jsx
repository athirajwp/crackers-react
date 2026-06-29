import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import HeroSlider from '../components/HeroSlider';
import ProductTable from '../components/ProductTable';
import CartFooter from '../components/CartFooter';
import CheckoutDrawer from '../components/CheckoutDrawer';

export default function Storefront() {
  const { settings, loading } = useStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const formatCurrency = (val) => {
    return parseFloat(val).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <i className="fa-solid fa-spinner animate-spin text-3xl text-crimson-600"></i>
        <p className="text-sm font-semibold text-slate-500">Loading Sivakasi Fireworks store...</p>
      </div>
    );
  }

  return (
    <div className="relative text-slate-800">
      
      {/* 1. Hero Image Slider Section */}
      <HeroSlider />

      {/* 2. Welcome & Quick Order CTA Section */}
      <section className="container mx-auto px-4 py-8 select-none z-10 relative">
        <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-sm text-center w-full space-y-6">
          <span className="inline-flex items-center gap-1.5 bg-crimson-50 border border-crimson-100 text-crimson-700 text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full shadow-sm animate-pulse">
            <i className="fa-solid fa-gift"></i> Sivakasi Wholesale Booking Open
          </span>
          
          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 leading-tight">
              Get Best Sivakasi Crackers with <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-crimson-600 to-crimson-500 bg-clip-text text-transparent">
                Flat {settings.discount_percent}% Discount!
              </span>
            </h2>
            <p className="text-xs md:text-sm text-slate-650 max-w-2xl mx-auto leading-relaxed font-semibold">
              Add Sivakasi-manufactured fireworks directly from our price list. Minimum order value is ₹
              {formatCurrency(settings.min_order_value)}. Place your order, check out, and receive shipment details via WhatsApp!
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4 pt-2">
            <a
              href="#quick-order"
              className="bg-gradient-to-r from-crimson-600 to-crimson-500 hover:from-crimson-700 hover:to-crimson-600 text-white font-extrabold px-6 py-3 md:px-8 md:py-3.5 rounded-full text-xs uppercase tracking-wider shadow-md shadow-crimson-100/50 hover:scale-102 active:scale-98 transition-all duration-300 flex items-center gap-2"
            >
              <i className="fa-solid fa-basket-shopping text-sm"></i>
              <span>Start Quick Order</span>
            </a>
            <a
              href="/price-list"
              className="bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-700 font-extrabold px-6 py-3 md:px-8 md:py-3.5 rounded-full text-xs uppercase tracking-wider shadow-sm hover:scale-102 active:scale-98 transition-all duration-300 flex items-center gap-2"
            >
              <i className="fa-solid fa-list-check text-sm text-crimson-655"></i>
              <span>Wholesale Price List</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-xl text-[10px] font-bold text-slate-600">
              <i className="fa-solid fa-truck text-crimson-600 text-[11px]"></i> Lorry Transport Delivery
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-xl text-[10px] font-bold text-slate-600">
              <i className="fa-solid fa-badge-check text-crimson-600 text-[11px]"></i> Sulphurless Sparklers
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-xl text-[10px] font-bold text-slate-600">
              <i className="fa-solid fa-circle-check text-crimson-600 text-[11px]"></i> Easy Offline Booking
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Spreadsheet Grid Section */}
      <ProductTable />

      {/* 4. Sticky Floating Footer Cart Tally */}
      <CartFooter onCheckoutClick={() => setCheckoutOpen(true)} />

      {/* 5. Slide-out Checkout Drawer */}
      <CheckoutDrawer isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />

    </div>
  );
}
