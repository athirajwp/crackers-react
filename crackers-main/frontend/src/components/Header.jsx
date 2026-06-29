import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { settings } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Helper to check if a route is active
  const isActive = (path) => location.pathname === path;

  // Alerts array matching app.blade.php
  const marqueeAlerts = [
    { key: 'marquee_alert_1', icon: 'fa-bullhorn', color: 'text-gold-200' },
    { key: 'marquee_alert_2', icon: 'fa-circle-exclamation', color: '' },
    { key: 'marquee_alert_3', icon: 'fa-fire', color: '' },
    { key: 'marquee_alert_4', icon: 'fa-truck-fast', color: '' },
    { key: 'marquee_alert_5', icon: 'fa-phone', color: '' },
    { key: 'marquee_alert_6', icon: 'fa-shield-halved', color: '' },
  ];

  return (
    <>
      {/* 1. Scrolling Marquee Header Alert */}
      <div className="bg-crimson-700 border-b border-crimson-800 text-white py-2 text-xs font-semibold marquee-container shadow-sm select-none">
        <div className="marquee-content flex gap-12 items-center">
          {marqueeAlerts.map((alert, idx) => {
            const val = settings[alert.key];
            if (!val || val.trim() === '') return null;
            return (
              <span key={idx} className={alert.color}>
                <i className={`fa-solid ${alert.icon} text-gold-300 mr-2`}></i>
                {/* Render HTML tags like <strong> since settings can contain them */}
                <span dangerouslySetInnerHTML={{ __html: val }} />
              </span>
            );
          })}
        </div>
      </div>

      {/* 2. Main Premium Glass Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo / Branding */}
          <Link to="/" className="flex items-center gap-2 md:gap-3 group flex-shrink-0">
            <div className="bg-gradient-to-tr from-gold-500 to-crimson-600 p-1.5 md:p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300">
              <i className="fa-solid fa-fire-burner text-lg md:text-2xl text-white"></i>
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-xs sm:text-sm md:text-base lg:text-lg font-black tracking-tight bg-gradient-to-r from-crimson-600 to-gold-500 bg-clip-text text-transparent group-hover:opacity-95 transition-opacity leading-none">
                {settings.store_name?.toUpperCase() || 'CRACKER DEMO'}
              </h1>
              <p className="text-[8px] md:text-[9px] text-slate-500 tracking-widest uppercase font-semibold leading-none mt-1">
                Sivakasi Online Booking
              </p>
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-650">
            <Link
              to="/"
              className={`transition-colors flex items-center gap-1.5 ${isActive('/') ? 'text-crimson-600' : 'hover:text-crimson-600'}`}
            >
              <i className="fa-solid fa-house text-xs text-crimson-500"></i>Home
            </Link>
            <a
              href="/#quick-order"
              className="hover:text-crimson-600 transition-colors flex items-center gap-1.5"
            >
              <i className="fa-solid fa-basket-shopping text-xs text-crimson-500"></i>Quick Order
            </a>
            <Link
              to="/price-list"
              className={`transition-colors flex items-center gap-1.5 ${isActive('/price-list') ? 'text-crimson-600' : 'hover:text-crimson-600'}`}
            >
              <i className="fa-solid fa-list-check text-xs text-crimson-500"></i>Price List
            </Link>
            <Link
              to="/track"
              className={`transition-colors flex items-center gap-1.5 ${isActive('/track') ? 'text-crimson-600' : 'hover:text-crimson-600'}`}
            >
              <i className="fa-solid fa-magnifying-glass text-xs text-crimson-500"></i>Track Order
            </Link>
            <Link
              to="/about"
              className={`transition-colors flex items-center gap-1.5 ${isActive('/about') ? 'text-crimson-600' : 'hover:text-crimson-600'}`}
            >
              <i className="fa-solid fa-circle-info text-xs text-crimson-500"></i>About Us
            </Link>
          </nav>

          {/* CTA / Contact Actions */}
          <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
            <a
              href={`tel:${settings.store_phone}`}
              className="hidden lg:flex items-center gap-2 bg-slate-100 border border-slate-200 hover:border-slate-300 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:bg-slate-200 transition-all shadow-sm"
            >
              <i className="fa-solid fa-phone text-crimson-600"></i>
              <span>{settings.store_phone}</span>
            </a>

            {/* Desktop WhatsApp Button */}
            <a
              href={`https://wa.me/${settings.store_whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded-full text-xs font-extrabold items-center gap-1.5 shadow-sm hover:scale-105 transition-all"
            >
              <i className="fa-brands fa-whatsapp text-sm"></i>
              <span>WhatsApp Booking</span>
            </a>

            {/* Mobile Compact WhatsApp Button (Icon only) */}
            <a
              href={`https://wa.me/${settings.store_whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="sm:hidden flex bg-emerald-600 hover:bg-emerald-500 text-white w-8 h-8 rounded-xl items-center justify-center shadow-sm hover:scale-105 transition-all"
              title="WhatsApp Booking"
            >
              <i className="fa-brands fa-whatsapp text-base"></i>
            </a>

            {/* Admin login shortcut */}
            <a
              href="/admin/login"
              className="hidden sm:flex items-center gap-2 bg-slate-100 border border-slate-200 hover:border-slate-300 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:bg-slate-200 transition-all shadow-sm"
              title="Admin Portal"
            >
              <i className="fa-solid fa-lock text-crimson-600"></i>
              <span>Admin Portal</span>
            </a>

            {/* Mobile Menu Hamburger Toggler */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-500 hover:text-slate-800 p-2 rounded-xl border border-slate-200 focus:outline-none transition-colors"
              title="Toggle Navigation Menu"
            >
              <i className={mobileMenuOpen ? 'fa-solid fa-xmark text-sm' : 'fa-solid fa-bars text-sm'}></i>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200/80 px-4 py-4 space-y-3 shadow-md">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-bold text-slate-650 hover:bg-slate-50 hover:text-crimson-600 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-house text-crimson-500 text-[10px]"></i> Home
            </Link>
            <a
              href="/#quick-order"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-bold text-slate-650 hover:bg-slate-50 hover:text-crimson-600 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-basket-shopping text-crimson-500 text-[10px]"></i> Quick Order
            </a>
            <Link
              to="/price-list"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-bold text-slate-650 hover:bg-slate-50 hover:text-crimson-600 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-list-check text-crimson-500 text-[10px]"></i> Price List
            </Link>
            <Link
              to="/track"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-bold text-slate-650 hover:bg-slate-50 hover:text-crimson-600 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-magnifying-glass text-crimson-500 text-[10px]"></i> Track Order
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-bold text-slate-650 hover:bg-slate-50 hover:text-crimson-600 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-circle-info text-crimson-500 text-[10px]"></i> About Us
            </Link>
            <a
              href="/admin/login"
              className="block px-4 py-2.5 rounded-xl text-xs font-bold text-slate-650 hover:bg-slate-50 hover:text-crimson-600 transition-all flex items-center gap-2 border-t border-slate-100 pt-3"
            >
              <i className="fa-solid fa-lock text-crimson-500 text-[10px]"></i> Admin Portal
            </a>
          </div>
        )}
      </header>
    </>
  );
}
