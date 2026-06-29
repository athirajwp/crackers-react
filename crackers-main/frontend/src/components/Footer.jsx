import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { settings } = useStore();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <footer className="bg-slate-100 border-t border-slate-200 mt-auto select-none pt-12 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Quick navigation */}
            <div>
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-slate-650">
                <li>
                  <Link to="/" className="hover:text-crimson-600 transition-colors flex items-center">
                    <i className="fa-solid fa-chevron-right mr-1.5 text-[8px] text-crimson-500"></i>Home Page
                  </Link>
                </li>
                <li>
                  <a href="/#quick-order" className="hover:text-crimson-600 transition-colors flex items-center">
                    <i className="fa-solid fa-chevron-right mr-1.5 text-[8px] text-crimson-500"></i>Quick Order Sheet
                  </a>
                </li>
                <li>
                  <Link to="/price-list" className="hover:text-crimson-600 transition-colors flex items-center">
                    <i className="fa-solid fa-chevron-right mr-1.5 text-[8px] text-crimson-500"></i>Price List Summary
                  </Link>
                </li>
                <li>
                  <Link to="/track" className="hover:text-crimson-600 transition-colors flex items-center">
                    <i className="fa-solid fa-chevron-right mr-1.5 text-[8px] text-crimson-500"></i>Track Order Status
                  </Link>
                </li>
                <li>
                  <a href="/admin/login" className="hover:text-crimson-600 transition-colors flex items-center">
                    <i className="fa-solid fa-chevron-right mr-1.5 text-[8px] text-crimson-500"></i>Admin Portal Login
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact details */}
            <div>
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4">
                Contact Details
              </h4>
              <ul className="space-y-3 text-xs text-slate-500 mb-4 font-semibold">
                <li className="flex items-start gap-2.5">
                  <i className="fa-solid fa-location-dot text-crimson-500 mt-0.5"></i>
                  <span>{settings.store_address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <i className="fa-solid fa-phone text-crimson-500"></i>
                  <span>{settings.store_phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <i className="fa-solid fa-envelope text-crimson-500"></i>
                  <span>{settings.store_email}</span>
                </li>
              </ul>
              
              {/* Google Map iframe */}
              <div className="map-container w-full h-24 rounded-xl overflow-hidden border border-slate-200 shadow-sm opacity-80 hover:opacity-100 transition-opacity">
                {settings.store_map_iframe ? (
                  <div dangerouslySetInnerHTML={{ __html: settings.store_map_iframe }} className="w-full h-full" />
                ) : (
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31484.78768782782!2d77.78440079999999!3d9.4475475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cee41fe51a8d%3A0xe964a2754897f1f!2sSivakasi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1717830000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                )}
              </div>
            </div>

            {/* Safety guidelines */}
            <div>
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4">
                Safety Disclaimer
              </h4>
              <div className="bg-white border border-slate-200 p-3 rounded-lg text-[10px] text-slate-500 leading-normal space-y-1.5 font-semibold">
                <p className="text-crimson-600 font-bold">
                  <i className="fa-solid fa-triangle-exclamation mr-1"></i>Burst Wisely & Safely:
                </p>
                <p>1. Keep a water bucket & fire extinguisher handy when bursting crackers.</p>
                <p>2. Children must always perform fireworks under strict adult supervision.</p>
                <p>3. Do not wear loose synthetic clothes near crackers; prefer thick cotton.</p>
              </div>
            </div>

            {/* Supreme Court compliance notice */}
            <div>
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4">
                Supreme Court Compliance
              </h4>
              <div className="bg-white border border-slate-200 p-3 rounded-lg text-[10px] text-slate-500 leading-normal space-y-1.5 font-semibold">
                <p>
                  As per 2018 Supreme Court Order, Online Sale of Firecrackers is NOT permitted. We follow 100% legal & statutory compliances.
                </p>
                <p>
                  License Name: <strong className="text-slate-800 font-black">{settings.license_name}</strong>
                </p>
                <p>
                  License No: <strong className="text-slate-800 font-black">{settings.license_no}</strong>
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Credits */}
          <div className="border-t border-slate-200 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 gap-4">
            <p>&copy; 2026 {settings.store_name} Sivakasi. All Rights Reserved.</p>
            <div className="flex gap-4 font-semibold">
              <span className="hover:text-slate-655 cursor-pointer">Privacy Policy</span>
              <span>&bull;</span>
              <Link to="/terms" className="hover:text-slate-655 transition-colors">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top button */}
      {showScrollTop && (
        <div className="fixed bottom-6 right-6 z-45 select-none pointer-events-auto">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 bg-gradient-to-tr from-gold-500 to-amber-500 text-slate-950 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 border border-gold-400/30 group"
            title="Scroll to Top"
          >
            <i className="fa-solid fa-arrow-up text-sm group-hover:-translate-y-0.5 transition-transform"></i>
          </button>
        </div>
      )}
    </>
  );
}
