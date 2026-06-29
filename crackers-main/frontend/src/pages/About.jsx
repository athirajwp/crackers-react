import React from 'react';
import { useStore } from '../context/StoreContext';

export default function About() {
  const { settings } = useStore();

  return (
    <div className="relative text-slate-800 select-none">
      {/* 1. Premium Glassmorphic Hero Banner */}
      <section className="relative bg-white border-b border-slate-200 overflow-hidden py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-crimson-100/20 via-white to-slate-50 opacity-90 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-gold-50 border border-gold-200 text-gold-700 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-sm">
            <i className="fa-solid fa-fire text-crimson-600"></i> Pure Sivakasi Manufactured
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            About {settings.store_name}
          </h2>
          <p className="text-sm text-slate-550 max-w-xl mx-auto leading-relaxed font-semibold">
            Reputed and reliable Sivakasi fireworks dealers offering premium quality, highly colorful, and 100% safe crackers for all your celebrations.
          </p>

          {(settings.license_name || settings.license_no) && (
            <div className="inline-flex flex-wrap justify-center items-center gap-x-6 gap-y-2 bg-slate-50 border border-slate-200 px-6 py-3 rounded-2xl shadow-sm text-xs font-bold text-slate-600 max-w-xl mx-auto mt-4">
              {settings.license_name && (
                <div className="flex items-center gap-1.5">
                  <i className="fa-solid fa-scale-balanced text-emerald-600 text-sm"></i>
                  <span>License Name: <strong className="text-slate-800 font-extrabold">{settings.license_name}</strong></span>
                </div>
              )}
              {settings.license_no && (
                <>
                  <div className="h-4 w-px bg-slate-350 hidden md:block"></div>
                  <div className="flex items-center gap-1.5">
                    <i className="fa-solid fa-file-signature text-crimson-600 text-sm"></i>
                    <span>License No: <strong className="text-slate-850 font-mono font-black">{settings.license_no}</strong></span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 2. Premium Core Company Showcase Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-tr from-gold-500 to-crimson-600 rounded-3xl opacity-10 blur-xl group-hover:opacity-15 transition-opacity duration-500"></div>
            <div className="relative bg-white border border-slate-200 p-3.5 rounded-3xl shadow-lg overflow-hidden transform group-hover:scale-[1.01] transition-transform duration-300">
              <img
                src={settings.aboutus_image_1 ? `/${settings.aboutus_image_1}` : 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80'}
                alt="Sivakasi Fireworks Showcase"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Right Column: Text content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-black text-crimson-600 uppercase tracking-widest block">Our Legacy</span>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                Wholesale Sivakasi Fireworks Direct to Your Celebrations
              </h3>
            </div>
            
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-semibold">
              With a commitment to bringing colors, sounds, and joyous sparks to all your special occasions, we provide Sivakasi crackers directly from licensed manufacturers. Our items are stored in state-of-the-art secure godowns, ensuring full statutory compliance and topmost safety.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
                <i className="fa-solid fa-award text-crimson-500 text-lg mb-2"></i>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">Premium Quality</h4>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Sourced from certified manufacturers following the highest industry standards.
                </p>
              </div>
              
              <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
                <i className="fa-solid fa-shield-check text-crimson-500 text-lg mb-2"></i>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">100% Legal & Safe</h4>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Strictly compliant with Supreme Court directions and PESO requirements.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
