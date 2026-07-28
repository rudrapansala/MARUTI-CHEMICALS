import React from 'react';
import { Sun, Moon, PhoneCall, MessageCircle, ShieldCheck, KeyRound } from 'lucide-react';
import { FACTORY_INFO } from '../data/productsData';

export default function Navbar({ theme, toggleTheme, onOpenAdmin }) {
  return (
    <header className="glass-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-22">
          
          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3.5 group text-decoration-none py-1">
            
            {/* Rounded Corner Square Container Logo */}
            <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-2xl overflow-hidden flex items-center justify-center shadow-lg shadow-sky-500/20 border border-sky-500/30 group-hover:scale-105 transition-transform bg-slate-900 flex-shrink-0">
              <img
                src="/images/vishwa-logo.png"
                alt="VISHWA Logo"
                className="w-full h-full object-cover scale-105 filter drop-shadow-md"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  {FACTORY_INFO.companyName}
                </span>
                <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Factory Direct
                </span>
              </div>
              <p className="text-xs font-bold text-amber-400 tracking-wider uppercase flex items-center gap-1 mt-0.5">
                Brand: <span className="font-extrabold text-amber-300">{FACTORY_INFO.brandName}</span>
                <span className="text-[11px] text-slate-300 font-extrabold">| {FACTORY_INFO.tagline}</span>
              </p>
            </div>
          </a>

          {/* Quick Contact & Action Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Direct Phone Helpline */}
            <a
              href={`tel:${FACTORY_INFO.contacts[0].number}`}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black text-sky-300 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 transition-all"
            >
              <PhoneCall className="w-4 h-4 text-sky-400" />
              <span>{FACTORY_INFO.contacts[0].formatted}</span>
            </a>

            {/* Direct WhatsApp Order CTA */}
            <a
              href={`https://wa.me/${FACTORY_INFO.whatsappNumber}?text=Hello%20Maruti%20Chemicals,%20I%20want%20to%20inquire%20about%20Vishwa%20products.`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button text-xs sm:text-sm py-2.5 px-3.5 sm:px-4.5 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/20 hover:scale-105 transition-transform"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">WhatsApp Order</span>
            </a>

            {/* Owner Admin Panel Login Button */}
            <button
              onClick={onOpenAdmin}
              title="Owner Admin CMS"
              className="px-3 py-2 rounded-xl glass-panel text-amber-400 hover:border-amber-500 font-black text-xs flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {/* Dark/Light Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2.5 rounded-xl glass-panel text-slate-100 hover:text-sky-400 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-sky-600" />
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
