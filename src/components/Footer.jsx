import React from 'react';
import { Phone, MapPin, ShieldCheck, ArrowUp, Mail } from 'lucide-react';
import { FACTORY_INFO } from '../data/productsData';

export default function Footer({ onCategorySelect }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="glass-nav relative mt-20 border-t border-slate-300/40 dark:border-slate-500/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500/10 to-emerald-500/10 p-1 flex items-center justify-center border border-sky-500/20 shadow-md bg-slate-900 overflow-hidden">
                <img
                  src="/images/vishwa-logo.png"
                  alt="VISHWA Logo"
                  className="w-full h-full object-cover scale-105 filter drop-shadow-md"
                />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 dark:from-sky-400 dark:to-emerald-400 bg-clip-text text-transparent">
                  {FACTORY_INFO.companyName}
                </h3>
                <p className="text-xs font-black text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                  Brand: {FACTORY_INFO.brandName}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-300 max-w-sm leading-relaxed font-semibold">
              "{FACTORY_INFO.tagline}" - અમારું લક્ષ્ય ઉચ્ચતમ ગુણવત્તાવાળા ક્લીનિંગ અને લોન્ડ્રી પ્રોડક્ટ્સ વ્યાજબી ભાવે દરેક ઘર અને વેપારીઓ સુધી પહોંચાડવાનું છે.
            </p>

            <div className="flex items-center gap-2 text-xs font-black text-emerald-800 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>100% Certified Chemical Manufacturing</span>
            </div>
          </div>

          {/* Quick Categories Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-black text-slate-950 dark:text-slate-100 uppercase tracking-wider">
              મુખ્ય પ્રોડક્ટ કેટેગરીઝ
            </h4>
            <ul className="space-y-2 text-xs font-extrabold text-slate-900 dark:text-slate-300">
              <li>
                <button onClick={() => onCategorySelect('main')} className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors font-black text-amber-700 dark:text-amber-400">
                  • ⭐ મુખ્ય હાઇલાઇટ પ્રોડક્ટ્સ
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('dishwash')} className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors">
                  • વાસણ લીકવીડ અને કીટ
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('laundry')} className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors">
                  • વોશીંગ લિક્વિડ અને પાવડર
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('soaps')} className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors">
                  • ડિટરજન્ટ સાબુ અને ટિકિયા
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('cleaners')} className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors">
                  • ફ્લોર, ટાઇલ્સ અને ફીનાઇલ ક્લીનર
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('fabric-care')} className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors">
                  • બલીચીંગ લીકવીડ અને લીકવીડ બ્લુ
                </button>
              </li>
            </ul>
          </div>

          {/* Factory Address Col */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-black text-slate-950 dark:text-slate-100 uppercase tracking-wider">
              ફેક્ટરી અને કસ્ટમર સપોર્ટ
            </h4>
            <div className="text-xs text-slate-900 dark:text-slate-300 space-y-2 font-semibold">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="font-extrabold text-slate-950 dark:text-slate-200">{FACTORY_INFO.address.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2 font-black text-sky-800 dark:text-sky-400">
                <Phone className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                <span>{FACTORY_INFO.contacts[0].formatted} / {FACTORY_INFO.contacts[1].formatted}</span>
              </p>
              {FACTORY_INFO.email && (
                <a
                  href={`mailto:${FACTORY_INFO.email}`}
                  className="flex items-center gap-2 font-black text-rose-800 dark:text-rose-400 hover:underline transition-colors"
                >
                  <Mail className="w-4 h-4 text-rose-700 dark:text-rose-400 flex-shrink-0" />
                  <span>{FACTORY_INFO.email}</span>
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-300/50 dark:border-slate-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-800 dark:text-slate-400 font-semibold">
          <p>© {new Date().getFullYear()} MARUTI CHEMICALS. All Rights Reserved. Manufactured in Amreli, Gujarat.</p>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="glass-panel p-2.5 rounded-full hover:border-sky-500 text-slate-900 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
