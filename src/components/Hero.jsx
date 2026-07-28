import React, { useState } from 'react';
import { Sparkles, Flame, MessageCircle, MapPin, Package, ChevronRight, ShieldCheck } from 'lucide-react';
import { FACTORY_INFO } from '../data/productsData';

// 3 Exact Main Products in line-by-line order specified by User
const TOP_3_HERO_PRODUCTS = [
  {
    id: 'hero-1',
    titleGujarati: '૧. વિશ્વા લીકવીડ લોન્ડ્રી ડિટરજન્ટ',
    titleEnglish: 'Vishwa Liquid Laundry Detergent (Advanced Formula 1L)',
    size: '1 Litre Bottle',
    badgeText: '૧. લોન્ડ્રી લીકવીડ',
    tag: '👑 ૧. મોસ્ટ પોપ્યુલર લીકવીડ',
    image: '/images/products/hero-vishwa-liquid-laundry-detergent-1l.png',
    description: 'અદ્યતન એડવાન્સ્ડ ફોર્મ્યુલા સાથે કપડાંને નયા જેવા ચમકદાર અને સુગંધીદાર બનાવતું વિશ્વા લીકવીડ લોન્ડ્રી ડિટરજન્ટ.',
  },
  {
    id: 'hero-2',
    titleGujarati: '૨. વિશ્વા એક્ટિવ ડિટરજન્ટ કેક / સાબુ (રેડ બોક્સ પેટી)',
    titleEnglish: 'Vishwa Active Detergent Cake (Red Box & Packs)',
    size: 'Box / Pack',
    badgeText: '૨. એક્ટિવ સાબુ',
    tag: '⚡ ૨. વિશ્વા ડિટરજન્ટ સાબુ',
    image: '/images/products/hero-vishwa-active-detergent-cake-redbox.png',
    description: 'એક્સ્ટ્રા સફેદી અને હાથની સુરક્ષા આપતો અમારો લોકપ્રિય વિશ્વા એક્ટિવ ડિટરજન્ટ સાબુ પેક.',
  },
  {
    id: 'hero-3',
    titleGujarati: '૩. વિશ્વા સેમી ડિટરજન્ટ કેક (યેલો બોક્સ પેટી)',
    titleEnglish: 'Vishwa Semi Detergent Cake (Yellow Box - Bina Mitti)',
    size: 'Box / Pack',
    badgeText: '૩. સેમી સાબુ',
    tag: '⭐ ૩. બિના મીટ્ટી કા સાબૂ',
    image: '/images/products/hero-vishwa-semi-detergent-cake-yellowbox.png',
    description: 'બિના મીટ્ટી કા સાબૂ! 100% શુદ્ધ અને મોળા તથા મીઠા બંને પાણીમાં કપડાંની સફેદી જાળવી રાખતો સેમી સાબુ.',
  },
];

export default function Hero({ onExploreClick }) {
  const [activeTab, setActiveTab] = useState(0);
  const currentProduct = TOP_3_HERO_PRODUCTS[activeTab];

  const whatsappMessage = encodeURIComponent(
    `નમસ્તે મારુતિ કેમિકલ્સ, મને તમારી હાઇલાઇટ પ્રોડક્ટ "${currentProduct.titleGujarati}" ના ઓર્ડર અને હોલસેલ રેટ વિશે પૂછપરછ કરવી છે.`
  );

  return (
    <section className="relative pt-36 sm:pt-40 lg:pt-44 pb-16 overflow-visible">
      
      {/* Background Decorative Glow Blobs */}
      <div className="absolute top-24 left-10 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none animate-glow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none animate-glow" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left pt-2 sm:pt-4">
            
            {/* Large Prominent Vishwa Logo Showcase Card on Front Page */}
            <div className="inline-flex items-center gap-4 p-3 pr-6 rounded-3xl glass-panel border-amber-500/30 shadow-xl shadow-amber-500/10 hover:scale-102 transition-transform mx-auto lg:mx-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-amber-500/50 bg-slate-900 flex-shrink-0 flex items-center justify-center">
                <img
                  src="/images/vishwa-logo.png"
                  alt="Vishwa Logo Emblem"
                  className="w-full h-full object-cover scale-105"
                />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-black text-amber-800 dark:text-amber-400 tracking-widest uppercase flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  OFFICIAL BRAND LOGO
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-slate-100">
                  VISHWA (વિશ્વા)
                </h3>
                <p className="text-xs text-slate-900 dark:text-slate-200 font-extrabold">
                  વિશ્વાસનું માત્ર એક જ પ્રતીક
                </p>
              </div>
            </div>

            {/* Main Title */}
            <div className="space-y-3 pt-2">
              <p className="text-xl sm:text-2xl font-black text-amber-800 dark:text-amber-400 tracking-wider leading-relaxed">
                મારુતિ કેમિકલ્સ (અમરેલી)
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-normal py-1">
                <span className="bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 dark:from-sky-400 dark:via-teal-400 dark:to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">
                  "વિશ્વા" બ્રાન્ડ પ્રોડક્ટ્સ
                </span>
              </h1>
            </div>

            {/* Subtitle / Description */}
            <p className="text-base sm:text-lg text-slate-950 dark:text-slate-200 max-w-2xl font-semibold leading-relaxed mx-auto lg:mx-0">
              મારુતિ કેમિકલ્સ (અમરેલી) દ્વારા ઉત્પાદિત ઉચ્ચ ગુણવત્તાવાળા વાસણ લીકવીડ, લોન્ડ્રી ડિટરજન્ટ, 
              ફ્લોર ક્લીનર, ફીનાઇલ અને ડિટરજન્ટ સાબુ. સીધા ફેક્ટરીમાંથી હોલસેલ અને રીટેલ સપ્લાય.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="glass-button text-base px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 font-black shadow-lg shadow-sky-500/25 transition-all hover:scale-105 text-white"
              >
                <Package className="w-5 h-5" />
                <span>જુઓ તમામ 47+ પ્રોડક્ટ્સ</span>
              </button>

              <a
                href={`https://wa.me/${FACTORY_INFO.whatsappNumber}?text=Hello%20Maruti%20Chemicals,%20I%20want%20wholesale%20price%20list%20for%20Vishwa%20products.`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button-secondary text-base px-6 py-3.5 rounded-2xl font-black border-emerald-500/40 text-emerald-900 dark:text-emerald-400 hover:bg-emerald-500/10 transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 text-emerald-700 dark:text-emerald-400 fill-current" />
                <span>હોલસેલ પૂછપરછ (WhatsApp)</span>
              </a>
            </div>

            {/* Trust Features Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-300/60 dark:border-slate-800/50 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-sky-800 dark:text-sky-400">47+</span>
                <span className="text-xs text-slate-950 dark:text-slate-200 font-black">બ્રાન્ડેડ પ્રોડક્ટ્સ</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-emerald-800 dark:text-emerald-400">100%</span>
                <span className="text-xs text-slate-950 dark:text-slate-200 font-black">ક્વોલિટી ગેરંટી</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-amber-800 dark:text-amber-400">અમરેલી</span>
                <span className="text-xs text-slate-950 dark:text-slate-200 font-black">ફેક્ટરી સપ્લાય</span>
              </div>
            </div>

          </div>

          {/* Right Column: TOP 3 HERO SHOWCASE CARD */}
          <div className="lg:col-span-6 pt-2 sm:pt-4">
            <div className="glass-panel p-6 sm:p-8 border-amber-500/40 dark:border-slate-700/60 shadow-2xl relative overflow-visible rounded-3xl space-y-6">
              
              {/* Card Badge Header */}
              <div className="flex items-center justify-between gap-2 border-b border-slate-400/20 dark:border-slate-500/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-400 flex items-center justify-center border border-amber-500/40">
                    <Flame className="w-6 h-6 fill-current text-amber-700 dark:text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-950 dark:text-slate-100 leading-tight">
                      મુખ્ય ૩ સેલિંગ પ્રોડક્ટ્સ
                    </h3>
                    <p className="text-xs text-slate-900 dark:text-slate-200 font-extrabold">
                      ૧. લિક્વિડ | ૨. વિશ્વા ડિટરજન્ટ | ૩. વિશ્વા સેમી ડિટરજન્ટ
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-900 dark:text-amber-300 border border-amber-500/40">
                  TOP BEST SELLERS
                </span>
              </div>

              {/* 3 Interactive Product Selector Pills */}
              <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-900/10 dark:bg-slate-800/50 backdrop-blur-xs border border-slate-300/50 dark:border-slate-700/50">
                {TOP_3_HERO_PRODUCTS.map((prod, idx) => (
                  <button
                    key={prod.id}
                    onClick={() => setActiveTab(idx)}
                    className={`py-2.5 px-2.5 rounded-xl text-xs font-black transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      activeTab === idx
                        ? 'bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 text-white shadow-md'
                        : 'text-slate-950 dark:text-slate-100 hover:bg-slate-500/20'
                    }`}
                  >
                    <span className="truncate w-full text-[11px] sm:text-xs font-black">
                      {prod.badgeText}
                    </span>
                  </button>
                ))}
              </div>

              {/* Active Hero Product Showcase Stage */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pt-2">
                
                {/* Product Photo Stage */}
                <div className="sm:col-span-5 relative aspect-square w-full rounded-2xl bg-gradient-to-b from-transparent via-slate-500/5 to-slate-500/15 p-4 flex items-center justify-center border border-slate-300/40 dark:border-slate-500/10">
                  <img
                    key={currentProduct.image}
                    src={currentProduct.image}
                    alt={currentProduct.titleEnglish}
                    className="max-h-56 max-w-full object-contain filter drop-shadow-2xl animate-fadeIn hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500 text-slate-950 shadow-md">
                    {currentProduct.tag}
                  </div>
                </div>

                {/* Details & WhatsApp Direct Inquiry */}
                <div className="sm:col-span-7 space-y-3">
                  <div>
                    <span className="text-xs font-black text-sky-800 dark:text-sky-400">
                      {currentProduct.size}
                    </span>
                    <h4 className="text-lg font-black text-slate-950 dark:text-slate-100 leading-snug mt-0.5">
                      {currentProduct.titleGujarati}
                    </h4>
                    <p className="text-xs font-extrabold text-slate-800 dark:text-slate-300 mt-1">
                      {currentProduct.titleEnglish}
                    </p>
                  </div>

                  <p className="text-xs text-slate-950 dark:text-slate-200 leading-relaxed font-semibold">
                    {currentProduct.description}
                  </p>

                  <div className="pt-2">
                    <a
                      href={`https://wa.me/${FACTORY_INFO.whatsappNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-button text-xs py-3 px-4 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white w-full justify-center shadow-lg shadow-emerald-500/20"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>આ પ્રોડક્ટ નો ભાવ પૂછો (WhatsApp)</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Bottom Factory Address Footnote */}
              <div className="p-3 rounded-xl bg-slate-900/10 dark:bg-slate-800/40 border border-slate-300/40 dark:border-slate-500/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-900 dark:text-slate-200 truncate">
                  <MapPin className="w-4 h-4 text-amber-700 dark:text-amber-400 flex-shrink-0" />
                  <span className="truncate font-black text-slate-950 dark:text-slate-100">ફેક્ટરી: શિવ ઇન્ડસ્ટ્રીઝ, લાઠી રોડ, અમરેલી</span>
                </div>
                <button
                  onClick={onExploreClick}
                  className="text-sky-800 dark:text-sky-400 font-black hover:underline flex items-center gap-0.5 flex-shrink-0"
                >
                  <span>તમામ જુઓ</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
