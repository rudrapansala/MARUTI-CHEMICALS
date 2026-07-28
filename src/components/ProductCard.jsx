import React from 'react';
import { MessageCircle, Eye } from 'lucide-react';
import { FACTORY_INFO } from '../data/productsData';

export default function ProductCard({ product, onQuickView }) {
  const whatsappMessage = encodeURIComponent(
    `નમસ્તે મારુતિ કેમિકલ્સ, મને તમારાં પ્રોડક્ટ "${product.titleGujarati} (${product.titleEnglish})" વિશે માહિતી/ઓર્ડર માટે પૂછપરછ કરવી છે.`
  );

  return (
    <div className="glass-card group flex flex-col h-full relative overflow-hidden p-5 transition-all duration-300">
      
      {/* Badge Ribbon */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-sky-500/15 text-sky-900 dark:text-sky-300 border border-sky-500/30">
          {product.size}
        </span>
        {product.badge && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/20 text-amber-950 dark:text-amber-300 border border-amber-500/40">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Image Stage */}
      <div 
        onClick={() => onQuickView(product)}
        className="relative aspect-square w-full rounded-2xl bg-gradient-to-b from-transparent via-slate-500/5 to-slate-500/10 p-4 flex items-center justify-center cursor-pointer overflow-hidden group-hover:scale-105 transition-transform duration-300 border border-slate-300/40 dark:border-slate-500/10"
      >
        <img
          src={product.image}
          alt={product.titleEnglish}
          loading="lazy"
          className="max-h-full max-w-full object-contain filter drop-shadow-xl group-hover:scale-110 transition-transform duration-500"
        />

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button className="glass-button text-xs py-2 px-4 rounded-xl font-black bg-white/95 text-slate-950 hover:bg-white transition-all shadow-lg">
            <Eye className="w-4 h-4" />
            <span>મોટો ફોટો / વિગત</span>
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="mt-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Gujarati Title */}
          <h3 className="text-base sm:text-lg font-black text-slate-950 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-400 line-clamp-2 leading-snug transition-colors">
            {product.titleGujarati}
          </h3>

          {/* English Title */}
          <p className="text-xs text-slate-800 dark:text-slate-300 font-black mt-1 truncate">
            {product.titleEnglish}
          </p>

          {/* Short Description */}
          <p className="text-xs text-slate-950 dark:text-slate-200 mt-2 line-clamp-2 leading-relaxed font-extrabold">
            {product.description}
          </p>
        </div>

        {/* Action Buttons Footer */}
        <div className="mt-4 pt-3 border-t border-slate-300/50 dark:border-slate-800/50 flex items-center gap-2">
          <a
            href={`https://wa.me/${FACTORY_INFO.whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 glass-button text-xs py-2.5 px-3 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/15"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp પૂછપરછ</span>
          </a>

          <button
            onClick={() => onQuickView(product)}
            aria-label="Quick View"
            className="p-2.5 rounded-xl glass-button-secondary hover:border-sky-500 text-slate-950 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
