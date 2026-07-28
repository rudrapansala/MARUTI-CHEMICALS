import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle2, Factory, FileCheck, Mail } from 'lucide-react';
import { FACTORY_INFO } from '../data/productsData';

export default function FactoryInfoSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    productInterest: 'વાસણ લીકવીડ / કીટ',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappInquiryMessage = encodeURIComponent(
    `નમસ્તે મારુતિ કેમિકલ્સ,\nમારી વિગતો:\nનામ: ${formData.name}\nફોન: ${formData.phone}\nગામ/શહેર: ${formData.city}\nપ્રોડક્ટ રસ: ${formData.productInterest}\nસંદેશો: ${formData.message}`
  );

  return (
    <section id="factory" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Factory Info Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel p-6 sm:p-8 border-sky-500/30 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between gap-3 border-b border-slate-300/40 dark:border-slate-700/50 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/30">
                    <Factory className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-slate-100">
                      {FACTORY_INFO.companyName}
                    </h3>
                    <p className="text-xs text-amber-700 dark:text-amber-400 font-extrabold">
                      બ્રાન્ડ: {FACTORY_INFO.brandName} | {FACTORY_INFO.tagline}
                    </p>
                  </div>
                </div>

                {/* GST Number Badge */}
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[10px] font-black text-slate-700 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <FileCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    GST REGISTERED
                  </span>
                  <span className="text-xs font-black text-emerald-800 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                    {FACTORY_INFO.gstNumber}
                  </span>
                </div>
              </div>

              {/* Address & Owners Details */}
              <div className="space-y-4 text-xs sm:text-sm">
                
                {/* Full Address */}
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/10 dark:bg-slate-800/40 border border-slate-300/40 dark:border-slate-700/50">
                  <MapPin className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-black text-slate-950 dark:text-slate-100">ફેક્ટરી લોકેશન (સરનામું):</h4>
                    <p className="text-slate-900 dark:text-slate-300 font-semibold mt-0.5 leading-relaxed">
                      {FACTORY_INFO.address.fullAddress}
                    </p>
                  </div>
                </div>

                {/* Direct Owner Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FACTORY_INFO.contacts.map((c, idx) => (
                    <a
                      key={idx}
                      href={`tel:${c.number}`}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/10 dark:bg-slate-800/40 border border-slate-300/40 dark:border-slate-700/50 hover:border-sky-500/50 transition-all group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <Phone className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-700 dark:text-slate-400 block font-bold">{c.label}</span>
                        <span className="font-black text-slate-950 dark:text-slate-100">{c.formatted}</span>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Email Contact Card */}
                {FACTORY_INFO.email && (
                  <a
                    href={`mailto:${FACTORY_INFO.email}`}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/10 dark:bg-slate-800/40 border border-slate-300/40 dark:border-slate-700/50 hover:border-rose-500/50 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-700 dark:text-slate-400 block font-bold">ઈમેલ એડ્રેસ (Email Support):</span>
                      <span className="font-black text-slate-950 dark:text-slate-100 break-all">{FACTORY_INFO.email}</span>
                    </div>
                  </a>
                )}

                <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-emerald-500/15 text-emerald-950 dark:text-emerald-400 border border-emerald-500/30 text-xs font-black">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    <span>સમય: સવારે ૮:૦૦ થી સાંજે ૮:૦૦ (સોમવાર થી શનિવાર)</span>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-800 dark:text-emerald-300">GST: {FACTORY_INFO.gstNumber}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-6 sm:p-8 border-emerald-500/30 shadow-xl space-y-4">
              
              <div>
                <h3 className="text-xl font-black text-slate-950 dark:text-slate-100">
                  હોલસેલ ઓર્ડર / પૂછપરછ ફોર્મ
                </h3>
                <p className="text-xs text-slate-800 dark:text-slate-300 font-semibold mt-1">
                  તમારી વિગતો ભરો અને દિલીપભાઈ પટેલ તથા ગિરીશભાઈ પટેલ સાથે સીધા WhatsApp પર વાત કરો.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-3.5 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">તમારું નામ *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="દા.ત. રમેશભાઈ પટેલ"
                        className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">મોબાઇલ નંબર *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="9426961275"
                        className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">ગામ / શહેર *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="દા.ત. અમરેલી, રાજકોટ, સુરત..."
                      className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">પ્રોડક્ટ કેટેગરી રસ</label>
                    <select
                      value={formData.productInterest}
                      onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                      className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
                    >
                      <option value="વાસણ લીકવીડ / કીટ">વાસણ લીકવીડ / કીટ (700g Kit - ₹70/75)</option>
                      <option value="લોન્ડ્રી ડિટરજન્ટ / લીકવીડ">લોન્ડ્રી ડિટરજન્ટ / એડવાન્સ લીકવીડ (1L / 5L)</option>
                      <option value="ડિટરજન્ટ સાબુ પેટી">ડિટરજન્ટ સાબુ પેટી (200g / 850g / 2.5kg)</option>
                      <option value="ડિટરજન્ટ પાવડર">ડિટરજન્ટ પાવડર (₹10 થી 5kg)</option>
                      <option value="ફ્લોર અને ફીનાઇલ ક્લીનર">ફ્લોર, ટાઇલ્સ અને ફીનાઇલ ક્લીનર</option>
                      <option value="બલીચીંગ લીકવીડ અને બ્લુ">બલીચીંગ લીકવીડ અને લીકવીડ બ્લુ</option>
                      <option value="તમામ આઈટમ્સ હોલસેલ રેટ">તમામ આઈટમ્સ હોલસેલ રેટ લિસ્ટ</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-black text-slate-900 dark:text-slate-200 block mb-1">સંદેશો / ઓર્ડર વિગત</label>
                    <textarea
                      rows="2"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="તમને કેટલી ક્વોન્ટીટી અથવા વિગત જોઈએ છે..."
                      className="glass-input text-xs text-slate-950 dark:text-slate-100 font-semibold"
                    ></textarea>
                  </div>

                  <a
                    href={`https://wa.me/${FACTORY_INFO.whatsappNumber}?text=${whatsappInquiryMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-button text-xs py-3 px-4 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-white w-full justify-center shadow-lg shadow-emerald-500/20"
                  >
                    <Send className="w-4 h-4" />
                    <span>WhatsApp પર પૂછપરછ મોકલો</span>
                  </a>
                </form>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h4 className="text-lg font-black text-slate-950 dark:text-slate-100">આભાર!</h4>
                  <p className="text-xs text-slate-800 dark:text-slate-300 font-semibold">
                    તમારી વિગતો સફળતાપૂર્વક તૈયાર છે. કૃપા કરીને ઓપન થયેલ WhatsApp માં સેન્ડ બટન દબાવો.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
