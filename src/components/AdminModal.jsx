import React, { useState } from 'react';
import { X, Lock, KeyRound, Plus, Edit, Trash2, RefreshCw, Star, Search, ShieldCheck, AlertCircle, CheckCircle2, Key, Save } from 'lucide-react';
import ProductFormModal from './ProductFormModal';
import { CATEGORIES } from '../data/productsData';
import { syncProductsToCloud } from '../services/productStorage';

const PIN_STORAGE_KEY = 'maruti_admin_pin';

export default function AdminModal({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetCatalog,
  onClose,
}) {
  // Get active PIN from localStorage or default to '0202'
  const getActivePin = () => {
    return localStorage.getItem(PIN_STORAGE_KEY) || '0202';
  };

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Change Password state
  const [isChangingPin, setIsChangingPin] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinChangeSuccess, setPinChangeSuccess] = useState(false);
  const [pinChangeError, setPinChangeError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const [isSavingCloud, setIsSavingCloud] = useState(false);
  const [saveCloudSuccess, setSaveCloudSuccess] = useState(false);

  const handleManualSave = async () => {
    setIsSavingCloud(true);
    setSaveCloudSuccess(false);
    try {
      await syncProductsToCloud(products);
      setSaveCloudSuccess(true);
      setTimeout(() => setSaveCloudSuccess(false), 3500);
    } catch (e) {
      console.error('Error saving to cloud:', e);
    } finally {
      setIsSavingCloud(false);
    }
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    const activePin = getActivePin();
    if (pinInput.trim() === activePin) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleChangePinSubmit = (e) => {
    e.preventDefault();
    if (!newPin || newPin.length < 4) {
      setPinChangeError('પાસવર્ડ ઓછામાં ઓછો ૪ આંકડાનો હોવો જોઈએ!');
      return;
    }
    if (newPin !== confirmPin) {
      setPinChangeError('બંને પાસવર્ડ સરખા નથી!');
      return;
    }

    // Save new PIN to localStorage
    localStorage.setItem(PIN_STORAGE_KEY, newPin.trim());
    setPinChangeSuccess(true);
    setPinChangeError('');
    setTimeout(() => {
      setIsChangingPin(false);
      setPinChangeSuccess(false);
      setNewPin('');
      setConfirmPin('');
    }, 1500);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleFormSave = (formData) => {
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, formData);
    } else {
      onAddProduct(formData);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleToggleMain = (product) => {
    onUpdateProduct(product.id, { isMain: !product.isMain });
  };

  const filteredProducts = products.filter((p) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      !q ||
      p.titleGujarati.toLowerCase().includes(q) ||
      p.titleEnglish.toLowerCase().includes(q) ||
      p.size.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen bg-slate-950/95 backdrop-blur-xl overflow-y-auto p-4 sm:p-8 flex flex-col animate-fadeIn">
      
      {/* Full Screen Main Container */}
      <div 
        className="max-w-7xl w-full mx-auto my-auto relative rounded-3xl glass-panel border-sky-500/40 p-6 sm:p-10 shadow-2xl space-y-6 flex-grow flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Full Screen Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-3 rounded-full glass-panel hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        {!isAuthenticated ? (
          /* SECURITY PIN LOGIN SCREEN (NO PIN HINT DISPLAYED) */
          <div className="max-w-md mx-auto my-auto py-12 text-center space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-amber-500/20 text-amber-500 mx-auto flex items-center justify-center border border-amber-500/40 shadow-2xl shadow-amber-500/10">
              <Lock className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-slate-100">
                મારુતિ કેમિકલ્સ ઓનર લોગિન
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-400 font-bold mt-1">
                દિલીપભાઈ / ગિરીશભાઈ ઓનર એડમિન પોર્ટલ PIN પાસવર્ડ લખો
              </p>
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-4 max-w-xs mx-auto">
              <div className="relative">
                <KeyRound className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  maxLength="10"
                  required
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(false);
                  }}
                  placeholder="PIN પાસવર્ડ લખો"
                  className="glass-input pl-12 tracking-widest text-center text-xl font-black text-slate-950 dark:text-slate-100"
                />
              </div>

              {pinError && (
                <p className="text-xs font-bold text-rose-500 flex items-center justify-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  ખોટો PIN પાસવર્ડ! કૃપા કરીને સાચો પાસવર્ડ લખો.
                </p>
              )}

              <button
                type="submit"
                className="glass-button text-sm py-3.5 px-6 rounded-xl font-black bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 text-white w-full justify-center shadow-lg shadow-sky-500/25"
              >
                લોગિન કરો (Unlock Admin)
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED FULL PAGE OWNER ADMIN DASHBOARD */
          <div className="space-y-6 flex-grow flex flex-col">
            
            {/* Header Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-300/40 dark:border-slate-700/50 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-slate-100">
                    ઓનર પ્રોડક્ટ મેનેજર ડેશબોર્ડ (Full Page)
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-700 dark:text-amber-400 font-extrabold">
                    મારુતિ કેમિકલ્સ (અમરેલી) | કોડિંગ વગર પ્રોડક્ટ્સ કંટ્રોલ કરો
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleManualSave}
                  disabled={isSavingCloud}
                  className="glass-button text-xs sm:text-sm py-2.5 px-4.5 rounded-xl font-black bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 text-white shadow-lg shadow-sky-500/25 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Save className={`w-4.5 h-4.5 ${isSavingCloud ? 'animate-spin' : ''}`} />
                  <span>{isSavingCloud ? 'સેવ થઈ રહ્યું છે...' : '💾 ફેરફારો સેવ કરો (Save Changes)'}</span>
                </button>

                <button
                  onClick={handleOpenAdd}
                  className="glass-button text-xs sm:text-sm py-2.5 px-4 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20"
                >
                  <Plus className="w-4.5 h-4.5" />
                  <span>નવી પ્રોડક્ટ ઉમેરો</span>
                </button>

                <button
                  onClick={() => setIsChangingPin(true)}
                  className="glass-button-secondary text-xs sm:text-sm py-2.5 px-3.5 rounded-xl font-black text-sky-800 dark:text-sky-400 border-sky-500/30 hover:bg-sky-500/10"
                >
                  <Key className="w-4 h-4" />
                  <span>🔑 પાસવર્ડ બદલો</span>
                </button>

                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="glass-button-secondary text-xs sm:text-sm py-2.5 px-3.5 rounded-xl font-extrabold text-amber-700 dark:text-amber-400 border-amber-500/30 hover:bg-amber-500/10"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>રીસેટ કેટલોગ</span>
                </button>
              </div>
            </div>

            {/* Save Changes Cloud Success Banner */}
            {saveCloudSuccess && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-black flex items-center justify-between shadow-lg shadow-emerald-500/10 animate-fadeIn">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                  <span>✓ બધા જ ફેરફારો સફળતાપૂર્વક કલાઉડ ડેટાબેઝ અને મોબાઈલમાં સેવ થઈ ગયા છે!</span>
                </div>
                <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Live Cloud Sync Active
                </span>
              </div>
            )}

            {/* Change Password Modal Dialog */}
            {isChangingPin && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
                <div className="glass-panel max-w-sm w-full p-6 rounded-3xl border-sky-500/40 space-y-4 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400 mx-auto flex items-center justify-center border border-sky-500/30">
                    <Key className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-slate-950 dark:text-slate-100">નવો પાસવર્ડ સેટ કરો</h4>
                  
                  <form onSubmit={handleChangePinSubmit} className="space-y-3">
                    <div>
                      <input
                        type="password"
                        required
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                        placeholder="નવો PIN પાસવર્ડ (દા.ત. 0202)"
                        className="glass-input text-center text-sm font-black text-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        required
                        value={confirmPin}
                        onChange={(e) => setConfirmPin(e.target.value)}
                        placeholder="નવો PIN ફરીથી લખો"
                        className="glass-input text-center text-sm font-black text-slate-950 dark:text-slate-100"
                      />
                    </div>

                    {pinChangeError && (
                      <p className="text-xs font-bold text-rose-500">{pinChangeError}</p>
                    )}

                    {pinChangeSuccess && (
                      <p className="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        પાસવર્ડ સફળતાપૂર્વક બદલાઈ ગયો!
                      </p>
                    )}

                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="glass-button text-xs py-2.5 px-4 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-white flex-1"
                      >
                        સેવ કરો
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsChangingPin(false)}
                        className="glass-button-secondary text-xs py-2.5 px-4 rounded-xl font-black text-slate-700 dark:text-slate-300"
                      >
                        રદ્દ કરો
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Emergency Reset Catalog Confirmation Modal */}
            {showResetConfirm && (
              <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-extrabold">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>શું તમે ખરેખર ફેક્ટરીનો ઓરિજિનલ કેટલોગ રીસેટ કરવા માંગો છો?</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onResetCatalog();
                      setShowResetConfirm(false);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white font-black hover:bg-rose-700"
                  >
                    હા, રીસેટ કરો
                  </button>
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="px-3.5 py-1.5 rounded-lg glass-panel font-bold text-slate-700 dark:text-slate-300"
                  >
                    રદ્દ કરો
                  </button>
                </div>
              </div>
            )}

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl glass-panel text-center">
                <span className="text-xs text-slate-700 dark:text-slate-400 font-bold block">કુલ પ્રોડક્ટ્સ</span>
                <span className="text-3xl font-black text-sky-600 dark:text-sky-400">{products.length}</span>
              </div>
              <div className="p-4 rounded-2xl glass-panel text-center">
                <span className="text-xs text-slate-700 dark:text-slate-400 font-bold block">મુખ્ય હાઇલાઇટ્સ</span>
                <span className="text-3xl font-black text-amber-600 dark:text-amber-400">
                  {products.filter((p) => p.isMain).length}
                </span>
              </div>
              <div className="p-4 rounded-2xl glass-panel text-center">
                <span className="text-xs text-slate-700 dark:text-slate-400 font-bold block">વાસણ & લોન્ડ્રી</span>
                <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                  {products.filter((p) => p.category === 'dishwash' || p.category === 'laundry').length}
                </span>
              </div>
              <div className="p-4 rounded-2xl glass-panel text-center">
                <span className="text-xs text-slate-700 dark:text-slate-400 font-bold block">સાબુ & ક્લીનર</span>
                <span className="text-3xl font-black text-purple-600 dark:text-purple-400">
                  {products.filter((p) => p.category === 'soaps' || p.category === 'cleaners').length}
                </span>
              </div>
            </div>

            {/* Search Filter Bar */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="પ્રોડક્ટનું નામ અથવા કદ શોધો..."
                className="glass-input pl-10 text-xs sm:text-sm text-slate-950 dark:text-slate-100 font-semibold"
              />
            </div>

            {/* Product Table (Full Screen Flex Grow) */}
            <div className="border border-slate-300/40 dark:border-slate-700/50 rounded-2xl overflow-hidden shadow-lg flex-grow flex flex-col">
              <div className="overflow-x-auto overflow-y-auto max-h-[500px] flex-grow">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-900/10 dark:bg-slate-800/60 text-slate-950 dark:text-slate-200 font-black uppercase border-b border-slate-300/40 dark:border-slate-700/50 sticky top-0 backdrop-blur-md">
                    <tr>
                      <th className="p-3.5">ફોટો</th>
                      <th className="p-3.5">પ્રોડક્ટનું નામ</th>
                      <th className="p-3.5">કેટેગરી</th>
                      <th className="p-3.5">વજન / પેકિંગ specs</th>
                      <th className="p-3.5 text-center">હાઇલાઇટ ⭐</th>
                      <th className="p-3.5 text-right">એક્શન (Action)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-300/30 dark:divide-slate-800/50">
                    {filteredProducts.map((p) => {
                      const categoryObj = CATEGORIES.find((c) => c.id === p.category);
                      return (
                        <tr key={p.id} className="hover:bg-slate-500/10 transition-colors">
                          
                          {/* Image */}
                          <td className="p-3.5">
                            <div className="w-12 h-12 rounded-xl bg-slate-900 p-1 flex items-center justify-center border border-slate-700 overflow-hidden">
                              <img src={p.image} alt={p.titleEnglish} className="max-h-full max-w-full object-contain" />
                            </div>
                          </td>

                          {/* Titles */}
                          <td className="p-3.5">
                            <span className="font-black text-slate-950 dark:text-slate-100 block">{p.titleGujarati}</span>
                            <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">{p.titleEnglish}</span>
                          </td>

                          {/* Category */}
                          <td className="p-3.5">
                            <span className="px-2.5 py-1 rounded-full text-xs font-black bg-sky-500/15 text-sky-800 dark:text-sky-400">
                              {categoryObj ? categoryObj.name : p.category}
                            </span>
                          </td>

                          {/* Packing Specs */}
                          <td className="p-3.5">
                            <span className="font-extrabold text-slate-900 dark:text-slate-200 block">{p.size}</span>
                            {p.packingInfo && (
                              <span className="text-xs text-emerald-800 dark:text-emerald-400 font-bold block">{p.packingInfo}</span>
                            )}
                          </td>

                          {/* Flagship Toggle */}
                          <td className="p-3.5 text-center">
                            <button
                              onClick={() => handleToggleMain(p)}
                              title="Toggle Flagship Product"
                              className={`p-2 rounded-xl border transition-all ${
                                p.isMain
                                  ? 'bg-amber-500/20 text-amber-500 border-amber-500/40 shadow-sm'
                                  : 'glass-panel text-slate-400 hover:text-amber-500'
                              }`}
                            >
                              <Star className={`w-5 h-5 ${p.isMain ? 'fill-amber-500' : ''}`} />
                            </button>
                          </td>

                          {/* Actions */}
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleOpenEdit(p)}
                                title="Edit Product"
                                className="p-2.5 rounded-xl glass-panel hover:border-sky-500 text-sky-700 dark:text-sky-400 hover:bg-sky-500/10"
                              >
                                <Edit className="w-4.5 h-4.5" />
                              </button>
                              <button
                                onClick={() => onDeleteProduct(p.id)}
                                title="Delete Product"
                                className="p-2.5 rounded-xl glass-panel hover:border-rose-500 text-rose-600 hover:bg-rose-500/10"
                              >
                                <Trash2 className="w-4.5 h-4.5" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Product Form Modal (Add / Edit) */}
        {isFormOpen && (
          <ProductFormModal
            productToEdit={editingProduct}
            onSave={handleFormSave}
            onClose={() => setIsFormOpen(false)}
          />
        )}

      </div>
    </div>
  );
}
