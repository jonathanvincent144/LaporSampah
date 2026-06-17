import React, { useState, useRef } from 'react';
import { Camera, MapPin, Calendar, HelpCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, AlertCircle, FileText, Upload, Trash2 } from 'lucide-react';
import { User, WasteCategory, PilingLevel, Report } from '../types';
import MockMap from './MockMap';
// @ts-ignore
import rep002Trash from '../assets/images/rep_002_leaves_trash_1781666941527.jpg';
// @ts-ignore
import rep003Trash from '../assets/images/rep_003_aerosol_cans_1781667089863.jpg';

interface MasyarakatNewReportProps {
  currentUser: User;
  onBackToDashboard: () => void;
  onSubmitReport: (newReport: Report) => void;
}

const PRESET_TRASH_IMAGES = [
  {
    name: 'Kantong Plastik Liar',
    url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=600&q=85',
    category: 'Plastik' as WasteCategory
  },
  {
    name: 'Sampah Dapur/Organik',
    url: rep002Trash,
    category: 'Organik' as WasteCategory
  },
  {
    name: 'Puing Bekas Bangunan',
    url: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=85',
    category: 'Konstruksi & Puing' as WasteCategory
  },
  {
    name: 'Aki & Wadah Kimia Liar',
    url: rep003Trash,
    category: 'B3 (Bahan Berbahaya)' as WasteCategory
  }
];

export default function MasyarakatNewReport({
  currentUser,
  onBackToDashboard,
  onSubmitReport
}: MasyarakatNewReportProps) {
  const [step, setStep] = useState<number>(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State Page 1
  const [photoUrl, setPhotoUrl] = useState<string>(PRESET_TRASH_IMAGES[0].url);
  const [category, setCategory] = useState<WasteCategory>('Plastik');
  const [pilingLevel, setPilingLevel] = useState<PilingLevel>('Sedang');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  
  // Form State Page 2
  const [latitude, setLatitude] = useState<number>(-6.1824);
  const [longitude, setLongitude] = useState<number>(106.8294);
  const [address, setAddress] = useState<string>('Jl. Kranggan Barat Blok C, No. 14, Gg. 3 No. 12, Kec. Menteng Sekitar');
  const [description, setDescription] = useState<string>('');

  // Local drag/drop state
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Handle local photo load
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setPhotoUrl(reader.result);
          setValidationError('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setValidationError('File harus berupa gambar (JPG, PNG).');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setPhotoUrl(reader.result);
          setValidationError('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Step Navigations
  const handleGoToStep2 = () => {
    if (!photoUrl) {
      setValidationError('Silakan unggah foto bukti sampah atau pilih dari templat di bawah.');
      return;
    }
    setValidationError('');
    setStep(2);
  };

  const handleGoToStep3 = () => {
    if (!address.trim()) {
      setValidationError('Alamat wajib diisi. Silakan klik peta atau ketik alamat fisik yang jelas.');
      return;
    }
    if (description.trim().length < 10) {
      setValidationError('Deskripsi terlalu pendek. Harap jelaskan kondisi minimal 10 karakter agar ditindaklanjuti.');
      return;
    }
    setValidationError('');
    setStep(3);
  };

  const handleSubmit = () => {
    const newReport: Report = {
      id: `REP-${Math.floor(100 + Math.random() * 900)}`,
      reporterId: currentUser.id,
      reporterName: currentUser.name,
      reporterPhone: currentUser.phone,
      photoUrl,
      category,
      pilingLevel,
      date,
      latitude,
      longitude,
      address,
      description,
      status: 'Menunggu',
      createdAt: new Date().toISOString()
    };
    
    onSubmitReport(newReport);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 text-left">
      {/* Navigation and Title */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToDashboard}
          className="bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 text-xs sm:text-sm font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Dashboard
        </button>

        <div className="text-right hidden sm:block">
          <p className="text-xs text-slate-400 font-bold tracking-wider uppercase">Langkah Pembuatan</p>
          <p className="text-emerald-700 font-extrabold text-sm">Langkah {step} dari 3</p>
        </div>
      </div>

      {/* Progress Stepper indicators */}
      <div className="flex items-center gap-2 bg-white rounded-2xl border border-slate-100 p-3 shadow-xs">
        {[
          { num: 1, label: 'Form Sampah & Tanggal' },
          { num: 2, label: 'Koordinat Map Serta Deskripsi' },
          { num: 3, label: 'Konfirmasi Data Laporan' }
        ].map((s) => (
          <React.Fragment key={s.num}>
            <div className="flex-1 flex items-center gap-2 justify-center">
              <span
                className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-xs font-black ${
                  step === s.num
                    ? 'bg-emerald-600 text-white shadow-md'
                    : step > s.num
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-400'
                }`}
              >
                {step > s.num ? <Check className="h-3.5 w-3.5" /> : s.num}
              </span>
              <span
                className={`text-[10px] sm:text-xs font-bold hidden md:inline ${
                  step === s.num ? 'text-slate-800' : 'text-slate-400'
                }`}
              >
                {s.label}
              </span>
            </div>
            {s.num < 3 && <div className="h-0.5 w-8 bg-slate-100 shrink-0 hidden md:block" />}
          </React.Fragment>
        ))}
      </div>

      {/* Main Form Fields wrapper */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-6 sm:p-8 space-y-6">
        
        {/* Error notification banner */}
        {validationError && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl flex items-start gap-2 text-xs sm:text-sm">
            <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* ================= STEP 1: FOTO & METADATA SAMPAH ================= */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">Kondisi & Kategori Sampah</h3>
              <p className="text-xs text-slate-500">Unggah foto penumpukan sampah liar dan tentukan kategori serta tingkat keparahannya.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Image upload area */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700 tracking-wide block">
                  1. Foto Bukti Penumpukan Sampah <span className="text-rose-500">*</span>
                </label>

                {/* Main preview or drag drop container */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-2xl h-52 flex flex-col items-center justify-center overflow-hidden transition ${
                    isDragging
                      ? 'border-emerald-600 bg-emerald-50/40 scale-[0.99]'
                      : 'border-slate-200 hover:border-emerald-500 bg-slate-50/50'
                  }`}
                >
                  {photoUrl ? (
                    <>
                      <img
                        src={photoUrl}
                        alt="Preview Laporan"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition duration-150 flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-white/90 hover:bg-white text-slate-800 font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Camera className="h-3.5 w-3.5 text-emerald-600" /> Ubah Foto
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhotoUrl('')}
                          className="bg-rose-600 text-white font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer hover:bg-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Hapus
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-6 space-y-2 text-center pointer-events-none text-slate-400">
                      <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center border border-slate-100 shadow-xs text-slate-500">
                        <Upload className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-700 leading-none">Seret foto ke sini atau seret file</p>
                        <p className="text-[10px] text-slate-400 mt-1">Format JPG, PNG ukuran maks 5MB</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-emerald-600 text-white font-bold text-[11px] px-3.5 py-1.5 rounded-lg transition pointer-events-auto cursor-pointer hover:bg-emerald-700"
                      >
                        Pilih File Gambar
                      </button>
                    </div>
                  )}

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </div>

                {/* Predefined template images (Extremely handy for immediate visual testing) */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    PILIHAN SAMPEL CEPAT (BISA DIKLIK)
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {PRESET_TRASH_IMAGES.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setPhotoUrl(preset.url);
                          setCategory(preset.category);
                          setValidationError('');
                        }}
                        className={`group border-2 rounded-xl overflow-hidden h-14 relative transition cursor-pointer ${
                          photoUrl === preset.url
                            ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                            : 'border-slate-100 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-black/60 text-[8px] font-bold text-white text-center py-0.5 whitespace-nowrap overflow-hidden">
                          {preset.category}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Form Input Fields right column */}
              <div className="space-y-4">
                
                {/* Category selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 tracking-wide block">
                    2. Kategori Sampah <span className="text-rose-500">*</span>
                  </label>
                  <select
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-medium text-slate-800 bg-white"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as WasteCategory)}
                  >
                    <option value="Plastik">Plastik (Anorganik, Botol, Kresek)</option>
                    <option value="Organik">Organik (Makanan, Daun, Ranting Basah)</option>
                    <option value="B3 (Bahan Berbahaya)">B3 (Kimia, Aki, Elektrik, Obat)</option>
                    <option value="Konstruksi & Puing">Konstruksi & Puing (Batu, Semen, Kayu)</option>
                    <option value="Lainnya">Lainnya (Kasur rusak, Sepatu, Kain, dll)</option>
                  </select>
                </div>

                {/* Severity Level chips */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 tracking-wide block">
                    3. Tingkat Penumpukan Sampah <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'Ringan', desc: 'Satu kantong/kecil' },
                      { value: 'Sedang', desc: 'Menutupi trotoar' },
                      { value: 'Parah / Sangat Menumpuk', desc: 'Menutup jalan/sungai' }
                    ].map((lvl) => (
                      <button
                        key={lvl.value}
                        type="button"
                        onClick={() => setPilingLevel(lvl.value as PilingLevel)}
                        className={`p-2.5 rounded-xl border text-left flex flex-col justify-between h-20 transition cursor-pointer ${
                          pilingLevel === lvl.value
                            ? 'bg-emerald-50/50 border-emerald-500 ring-2 ring-emerald-500/15'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className={`text-xs font-bold capitalize ${
                          pilingLevel === lvl.value ? 'text-emerald-900 font-extrabold' : 'text-slate-700'
                        }`}>
                          {lvl.value.split(' / ')[0]}
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium leading-none">
                          {lvl.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 tracking-wide block">
                    4. Tanggal Kejadian Temuan <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-medium text-slate-800 bg-white"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                    <Calendar className="absolute right-3.5 top-3 h-4 w-4 text-slate-400 pointer-events-none hidden" />
                  </div>
                </div>

              </div>

            </div>

            {/* Navigation block */}
            <div className="pt-6 border-t border-slate-50 flex justify-end">
              <button
                type="button"
                onClick={handleGoToStep2}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3 px-6 rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
              >
                Melanjutkan Ke Lokasi <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: MAP & DESKRIPSI ================= */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">Peta Lokasi & Deskripsi Kondisi</h3>
              <p className="text-xs text-slate-500">Tandai lokasi penumpukan sampah liar pada peta interaktif dan jelaskan apa kendalanya.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Map */}
              <div className="lg:col-span-7 space-y-2">
                <label className="text-xs font-bold text-slate-700 tracking-wide block">
                  Tentukan Lokasi di Peta <span className="text-rose-500">*</span>
                </label>
                <MockMap
                  selectedLat={latitude}
                  selectedLng={longitude}
                  selectedAddress={address}
                  onLocationSelect={(lat, lng, addr) => {
                    setLatitude(lat);
                    setLongitude(lng);
                    setAddress(addr);
                    setValidationError('');
                  }}
                />
              </div>

              {/* Right Column: Address and description Details */}
              <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
                
                {/* Physical address input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 tracking-wide block">
                    Alamat Fisik Spesifik <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-xs sm:text-sm font-medium text-slate-800 bg-white"
                    placeholder="Contoh: Jl. Diponegoro Samping Warung Kopi Pokok, RT 2/RW 3."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                  <p className="text-[10px] text-slate-400">
                    Alamat disinkronkan otomatis saat Anda mengklik peta. Anda juga bisa mengedit manual untuk petunjuk yang lebih detail (no rumah, warna pagar, dsb).
                  </p>
                </div>

                {/* Garbage pile description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 tracking-wide block">
                    Deskripsi Situasi Lapangan <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-xs sm:text-sm font-medium text-slate-800 bg-white"
                    placeholder="Tulis kondisi sampah yang menumpuk. Contoh: Tumpukan limbah sisa ruko menimbulkan bau tidak sedap dan menyumbat got perumahan sejak minggu lalu."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  <p className="text-[10px] text-slate-400">
                    Sebutkan perkiraan ukuran volume tumpukan, sumber bau, jenis lalat, atau tingkat kekeruhan air jika menutupi sanitasi drainase.
                  </p>
                </div>

                <div className="bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100 flex gap-2.5 items-start text-xs text-emerald-800">
                  <FileText className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                  <p className="leading-relaxed font-semibold">
                    Setiap laporan divalidasi ke lokasi oleh petugas koordinasi wilayah kami demi ketertiban bersama.
                  </p>
                </div>

              </div>

            </div>

            {/* Navigation block */}
            <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl transition cursor-pointer"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={handleGoToStep3}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm py-3 px-6 rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
              >
                Tinjau Ulang Laporan <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: HALAMAN KONFIRMASI (SUMMARY REVIEW) ================= */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">Halaman Konfirmasi Laporan</h3>
              <p className="text-xs text-slate-500">Periksa kembali keakuratan seluruh data sebelum mengirimkannya ke dinas kebersihan petugas.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-50/50 rounded-2xl p-4 sm:p-6 border border-slate-100">
              
              {/* Photo representation in confirmation */}
              <div className="md:col-span-5 space-y-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                  BUKTI DOKUMENTASI VISUAL
                </span>
                <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-video md:aspect-square bg-slate-100 shadow-xs relative">
                  <img
                    src={photoUrl}
                    alt="Bukti Akhir"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur-xs text-white text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-md">
                    {category}
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-100 text-xs space-y-1">
                  <p className="text-slate-400 font-bold">REPORTER IDENTITAS</p>
                  <p className="font-extrabold text-slate-800 leading-none">{currentUser.name}</p>
                  <p className="font-mono text-[10px] text-slate-500">{currentUser.phone}</p>
                </div>
              </div>

              {/* Text summaries compiled */}
              <div className="md:col-span-7 space-y-4">
                
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                  RINCIAN KELUHAN & LOKASI GEOGRAFIS
                </span>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-3 rounded-xl border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-bold">KATEGORI</p>
                    <p className="text-xs font-black text-slate-700 font-sans mt-0.5 capitalize">{category}</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-bold">TINGKAT KEPARAHAN</p>
                    <p className="text-xs font-black text-rose-700 mt-0.5 capitalize">{pilingLevel}</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-bold">TANGGAL TEMUAN</p>
                    <p className="text-xs font-black text-slate-700 font-mono mt-0.5">{date}</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-bold">KOORDINAT GPS</p>
                    <p className="text-xs font-bold text-slate-700 font-mono mt-0.5">{latitude}, {longitude}</p>
                  </div>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-slate-100 space-y-1">
                  <p className="text-slate-400 text-[10px] font-bold">ALAMAT LENGKAP LOKASI</p>
                  <p className="text-xs font-extrabold text-slate-800 leading-relaxed underline decoration-emerald-200 decoration-2">{address}</p>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-slate-100 space-y-1">
                  <p className="text-slate-400 text-[10px] font-bold">DESKRIPSI MASALAH</p>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold italic">"{description}"</p>
                </div>

              </div>

            </div>

            <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 flex gap-3 text-emerald-800">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs space-y-0.5">
                <p className="font-extrabold">Data Sudah Benar dan Akurat?</p>
                <p className="leading-relaxed font-medium">
                  Saat Anda menekan tombol "Konfirmasi & Kirim Laporan", laporan sampah liar ini akan langsung diterbitkan secara publik sehingga petugas kebersihan wilayah dapat segera memobilisasi kru armada kebersihan.
                </p>
              </div>
            </div>

            {/* Navigation block */}
            <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl transition cursor-pointer"
              >
                Perbaiki Data
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm py-3 px-8 rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer shadow-emerald-600/10 hover:shadow-lg active:scale-95"
              >
                Konfirmasi & Kirim Laporan <Check className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
