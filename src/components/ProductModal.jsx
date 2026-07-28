import React, { useEffect } from 'react';
import { X, MessageCircle, PhoneCall, ShieldCheck, CheckCircle2, Box, FileCheck } from 'lucide-react';
import { FACTORY_INFO } from '../data/productsData';

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const whatsappMessage = encodeURIComponent(
    `નમસ્તે મારુતિ કેમિકલ્સ, મને તમારાં પ્રોડક્ટ "${product.titleGujarati} (${product.titleEnglish})" ના ઓર્ડર અને હોલસેલ રેટ વિશે જાણકારી જોઈએ છે.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        className="glass-panel max-w-3xl w-full max-h-[90vh] overflow-y-auto relative rounded-3xl border-sky-500/30 p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2.5 rounded-full glass-panel hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* High Res Product Image Stage */}
          <div className="relative aspect-square w-full rounded-2xl bg-gradient-to-b from-transparent via-slate-500/10 to-slate-500/20 p-6 flex items-center justify-center border border-slate-500/10">
            <img
              src={product.image}
              alt={product.titleEnglish}
              className="max-h-full max-w-full object-contain filter drop-shadow-2xl hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-3 left-3 glass-pill px-3 py-1 text-xs font-black text-sky-900 dark:text-sky-300">
              {product.size}
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-4">
            
            {/* Manufacturer & GST Tag */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-900 dark:text-emerald-300 border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>MARUTI CHEMICALS - 100% Factory Product</span>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/15 text-amber-950 dark:text-amber-300 border border-amber-500/30">
                <FileCheck className="w-3 h-3" />
                <span>GST: {FACTORY_INFO.gstNumber}</span>
              </div>
            </div>

            {/* Title */}
            <div>
              <h2 className="text-2xl font-black text-slate-950 dark:text-slate-100 leading-tight">
                {product.titleGujarati}
              </h2>
              <p className="text-sm font-extrabold text-slate-800 dark:text-slate-300 mt-1">
                {product.titleEnglish}
              </p>
            </div>

            {/* Specifications Card */}
            <div className="p-4 rounded-2xl glass-panel space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between border-b border-slate-300/40 dark:border-slate-500/10 pb-2">
                <span className="text-slate-800 dark:text-slate-300 font-bold">બ્રાન્ડનું નામ:</span>
                <span className="font-black text-amber-900 dark:text-amber-300">{FACTORY_INFO.brandName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-300/40 dark:border-slate-500/10 pb-2">
                <span className="text-slate-800 dark:text-slate-300 font-bold">પેકિંગ વજન / સાઈઝ:</span>
                <span className="font-black text-slate-950 dark:text-slate-100">{product.size}</span>
              </div>
              {product.packingInfo && (
                <div className="flex justify-between border-b border-slate-300/40 dark:border-slate-500/10 pb-2">
                  <span className="text-slate-800 dark:text-slate-300 font-bold">કાર્ટન / બોક્સ પેકિંગ:</span>
                  <span className="font-black text-emerald-900 dark:text-emerald-300 flex items-center gap-1">
                    <Box className="w-3.5 h-3.5" />
                    {product.packingInfo}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-b border-slate-300/40 dark:border-slate-500/10 pb-2">
                <span className="text-slate-800 dark:text-slate-300 font-bold">ઉત્પાદક (મૂળ):</span>
                <span className="font-black text-emerald-950 dark:text-emerald-300">{product.mfg}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-950 dark:text-slate-200 leading-relaxed font-semibold">
              {product.description}
            </p>

            {/* Quality Checklist */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2 text-xs font-black text-slate-950 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>ઓરિજિનલ ફેક્ટરી શુદ્ધતા અને પેકેજિંગ (GST: {FACTORY_INFO.gstNumber})</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-black text-slate-950 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>સંપર્ક: દિલીપભાઈ પટેલ (9426961275) / ગિરીશભાઈ પટેલ (9924935404)</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${FACTORY_INFO.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button text-sm py-3 px-5 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white flex-1 justify-center shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp ઓર્ડર કરો</span>
              </a>

              <a
                href={`tel:${FACTORY_INFO.contacts[0].number}`}
                className="glass-button-secondary text-sm py-3 px-4 rounded-xl font-black text-sky-900 dark:text-sky-300 border-sky-500/30 hover:bg-sky-500/10 justify-center"
              >
                <PhoneCall className="w-4 h-4" />
                <span>કોલ કરો</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
