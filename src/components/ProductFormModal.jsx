import React, { useState, useEffect } from 'react';
import { X, Save, Sparkles, Image as ImageIcon } from 'lucide-react';
import { CATEGORIES } from '../data/productsData';

export default function ProductFormModal({ productToEdit, onSave, onClose }) {
  const [formData, setFormData] = useState({
    titleGujarati: '',
    titleEnglish: '',
    category: 'soaps',
    size: '',
    packingInfo: '',
    image: '/images/products/hero-vishwa-liquid-laundry-detergent-1l.png',
    description: '',
    badge: '',
    isMain: false,
  });

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        titleGujarati: productToEdit.titleGujarati || '',
        titleEnglish: productToEdit.titleEnglish || '',
        category: productToEdit.category || 'soaps',
        size: productToEdit.size || '',
        packingInfo: productToEdit.packingInfo || '',
        image: productToEdit.image || '/images/products/hero-vishwa-liquid-laundry-detergent-1l.png',
        description: productToEdit.description || '',
        badge: productToEdit.badge || '',
        isMain: !!productToEdit.isMain,
      });
    }
  }, [productToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      
      <div 
        className="glass-panel max-w-2xl w-full max-h-[90vh] overflow-y-auto relative rounded-3xl border-emerald-500/40 p-6 sm:p-8 shadow-2xl space-y-6"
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

        {/* Title Header */}
        <div className="flex items-center gap-3 border-b border-slate-300/40 dark:border-slate-700/50 pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-950 dark:text-slate-100">
              {productToEdit ? 'પ્રોડક્ટ સુધારો (Edit Product)' : 'નવી પ્રોડક્ટ ઉમેરો (Add New Product)'}
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-400 font-bold">
              મારુતિ કેમિકલ્સ ઓનર કેટલોગ મેનેજર
            </p>
          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">
                ગુજરાતી ટાઇટલ *
              </label>
              <input
                type="text"
                required
                value={formData.titleGujarati}
                onChange={(e) => setFormData({ ...formData, titleGujarati: e.target.value })}
                placeholder="દા.ત. ૧૪. વિશ્વા વોશીંગ પાવડર 1KG"
                className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
              />
            </div>
            <div>
              <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">
                અંગ્રેજી નામ / Title *
              </label>
              <input
                type="text"
                required
                value={formData.titleEnglish}
                onChange={(e) => setFormData({ ...formData, titleEnglish: e.target.value })}
                placeholder="Vishwa Washing Powder 1KG"
                className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">
                કેટેગરી *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
              >
                {CATEGORIES.filter((c) => c.id !== 'all' && c.id !== 'main').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.englishName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">
                વજન / સાઈઝ *
              </label>
              <input
                type="text"
                required
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                placeholder="દા.ત. 1 Litre, 500 gm, 5 kg"
                className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">
              કાર્ટન / બોક્સ પેકિંગ વિગત (Packing Specs)
            </label>
            <input
              type="text"
              value={formData.packingInfo}
              onChange={(e) => setFormData({ ...formData, packingInfo: e.target.value })}
              placeholder="દા.ત. 12 Bottle Per Box Case / 6 Packet Bundle"
              className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
            />
          </div>

          <div>
            <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1 flex items-center justify-between">
              <span>પ્રોડક્ટ ફોટો લિંક / ઈમેજ પાથ *</span>
              <span className="text-[10px] text-sky-600 dark:text-sky-400 font-bold">Image URL</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="/images/products/vishwa-active-liquid-laundry-5l-canister.png"
                className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold flex-1"
              />
              <div className="w-10 h-10 rounded-xl bg-slate-900 overflow-hidden flex-shrink-0 flex items-center justify-center border border-slate-700">
                {formData.image ? (
                  <img src={formData.image} alt="Preview" className="w-full h-full object-contain" />
                ) : (
                  <ImageIcon className="w-5 h-5 text-slate-500" />
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">
              બેજ અથવા ઓફર ટેગ (રિબન)
            </label>
            <input
              type="text"
              value={formData.badge}
              onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              placeholder="દા.ત. ⭐ ૧. મોસ્ટ સેલિંગ, Extra Power, Heavy Duty"
              className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
            />
          </div>

          <div>
            <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">
              પ્રોડક્ટ વિગત / વર્ણન (Description)
            </label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="પ્રોડક્ટના ઉપયોગ અને ખાસિયતો વિશે વિગત..."
              className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
            ></textarea>
          </div>

          {/* Flagship Highlight Checkbox */}
          <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center gap-3">
            <input
              type="checkbox"
              id="isMainCheck"
              checked={formData.isMain}
              onChange={(e) => setFormData({ ...formData, isMain: e.target.checked })}
              className="w-5 h-5 rounded border-amber-500 text-amber-600 focus:ring-amber-500 cursor-pointer"
            />
            <label htmlFor="isMainCheck" className="text-xs font-black text-amber-900 dark:text-amber-300 cursor-pointer">
              ⭐ આ પ્રોડક્ટને ફ્રન્ટ પેજ પર "મુખ્ય હાઇલાઇટ પ્રોડક્ટ્સ" કેટેગરીમાં બતાવો (Flagship Product)
            </label>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="glass-button-secondary text-xs py-2.5 px-4 rounded-xl font-black text-slate-700 dark:text-slate-300"
            >
              રદ્દ કરો (Cancel)
            </button>

            <button
              type="submit"
              className="glass-button text-xs py-2.5 px-6 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20"
            >
              <Save className="w-4 h-4" />
              <span>{productToEdit ? 'ફેરફાર સેવ કરો (Save Changes)' : 'નવી પ્રોડક્ટ ઉમેરો (Save Product)'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
