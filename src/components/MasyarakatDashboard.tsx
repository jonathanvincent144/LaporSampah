import { PlusCircle, Search, Clock, FileText, CheckCircle2, ChevronRight, AlertCircle, HelpCircle, MapPin, Calendar, Layers } from 'lucide-react';
import { useState } from 'react';
import { Report, User } from '../types';

interface MasyarakatDashboardProps {
  currentUser: User;
  reports: Report[];
  onNewReportClick: () => void;
  onViewDetail: (report: Report) => void;
}

export default function MasyarakatDashboard({
  currentUser,
  reports,
  onNewReportClick,
  onViewDetail
}: MasyarakatDashboardProps) {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState('');

  // Filter user's specific reports
  const userReports = reports.filter((r) => r.reporterId === currentUser.id);

  const filteredReports = userReports.filter((r) => {
    const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
    const matchesSearch =
      r.address.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate stats
  const total = userReports.length;
  const pending = userReports.filter((r) => r.status === 'Menunggu').length;
  const processing = userReports.filter((r) => r.status === 'Diproses').length;
  const completed = userReports.filter((r) => r.status === 'Selesai').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in text-left">
      {/* Greetings Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-linear-to-r from-emerald-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg shadow-emerald-950/10 relative overflow-hidden">
        {/* Background blobs for visual richness */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-60 h-60 bg-emerald-400/5 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-1.5 z-10">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">Halo, {currentUser.name}!</h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl font-medium leading-relaxed">
            Laporkansampah liar di sekitarmu agar ditangani oleh instansi kebersihan setempat. Bersama-sama, kita ciptakan lingkungan yang sehat, bersih, dan bebas bau tak sedap.
          </p>
        </div>

        <button
          onClick={onNewReportClick}
          className="bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-sm px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl active:scale-95 transition duration-150 flex items-center gap-2 cursor-pointer shrink-0 z-10 self-start md:self-center"
        >
          <PlusCircle className="h-5 w-5 text-emerald-700" />
          Buat Laporan Baru
        </button>
      </div>

      {/* Progress Stats Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
            <Layers className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">TOTAL LAPORAN</p>
            <p className="text-xl sm:text-2xl font-black text-slate-800 mt-1">{total}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0 border border-amber-100">
            <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest leading-none">MENUNGGU</p>
            <p className="text-xl sm:text-2xl font-black text-amber-700 mt-1">{pending}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 border border-indigo-100">
            <FileText className="h-5 w-5 sm:h-6 sm:w-6 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest leading-none">DIPROSES</p>
            <p className="text-xl sm:text-2xl font-black text-indigo-700 mt-1">{processing}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 border border-emerald-100">
            <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest leading-none">SELESAI</p>
            <p className="text-xl sm:text-2xl font-black text-emerald-800 mt-1">{completed}</p>
          </div>
        </div>
      </div>

      {/* Main filter & dashboard content */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <h3 className="text-lg font-black text-slate-800 tracking-tight">Riwayat Pelaporan Saya</h3>

          {/* Filters & search */}
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Cari laporan..."
                className="pl-9 pr-3 py-1.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-800 placeholder:text-slate-400 min-w-[150px] xs:w-[180px] sm:w-[220px]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Status Filter */}
            <div className="flex bg-slate-100 rounded-xl p-0.5 border border-slate-200 text-xs font-bold divide-x divide-slate-200">
              {['All', 'Menunggu', 'Diproses', 'Selesai'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 rounded-lg transition duration-150 cursor-pointer ${
                    filterStatus === status
                      ? 'bg-white text-slate-800 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {status === 'All' ? 'Semua' : status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reports List */}
        {filteredReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                onClick={() => onViewDetail(report)}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-md hover:border-emerald-500/20 transition duration-200 flex flex-col sm:flex-row cursor-pointer text-left group"
              >
                {/* Visual Thumbnail */}
                <div className="relative w-full sm:w-44 h-40 sm:h-full min-h-[160px] bg-slate-100 shrink-0 overflow-hidden">
                  <img
                    src={report.photoUrl}
                    alt={report.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Status Overlay for Quick Glance */}
                  <span
                    className={`absolute top-3 left-3 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md z-10 border ${
                      report.status === 'Menunggu'
                        ? 'bg-amber-500/90 text-white border-amber-600'
                        : report.status === 'Diproses'
                          ? 'bg-indigo-600/90 text-white border-indigo-700'
                          : 'bg-emerald-600/90 text-white border-emerald-700'
                    }`}
                  >
                    ● {report.status === 'Menunggu' ? 'Menunggu Konfirmasi' : report.status === 'Diproses' ? 'Sedang Ditangani' : 'Selesai Ditangani'}
                  </span>
                </div>

                {/* Info Text Area */}
                <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                  <div className="space-y-2">
                    {/* Category and Level badge row */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="bg-emerald-50 text-emerald-800 font-extrabold text-[10px] px-2 py-0.5 rounded-md border border-emerald-100">
                        {report.category}
                      </span>
                      <span
                        className={`font-bold text-[10px] px-2 py-0.5 rounded-md ${
                          report.pilingLevel === 'Ringan'
                            ? 'bg-slate-50 text-slate-600 border border-slate-200'
                            : report.pilingLevel === 'Sedang'
                              ? 'bg-orange-50 text-orange-700 border border-orange-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200 animate-pulse'
                        }`}
                      >
                        Sampah {report.pilingLevel}
                      </span>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-800 group-hover:text-emerald-700 transition leading-snug line-clamp-1">
                      {report.address}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {report.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                    <span className="flex items-center gap-1 font-mono">
                      <Calendar className="h-3 w-3 text-slate-400" />
                      {report.date}
                    </span>
                    <span className="text-emerald-600 font-bold group-hover:translate-x-1 transition flex items-center gap-1 cursor-pointer">
                      Lihat Detail <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center max-w-lg mx-auto shadow-xs space-y-4">
            <div className="h-16 w-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto border border-slate-100">
              <AlertCircle className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="text-md font-bold text-slate-800">Tidak ada laporan ditemukan</h4>
              <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                {userReports.length === 0
                  ? 'Anda belum pernah mengirim laporan. Klik tombol "Buat Laporan Baru" di atas untuk melaporkan polusi sampah.'
                  : 'Cobalah gunakan kata kunci filter lain atau pilih kategori status "Semua".'}
              </p>
            </div>
            {userReports.length === 0 && (
              <button
                onClick={onNewReportClick}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition duration-150 inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <PlusCircle className="h-4 w-4" />
                Laporkan Masalah Sekarang
              </button>
            )}
          </div>
        )}
      </div>

      {/* Edu Section */}
      <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-medium">
        <div className="p-3 bg-white rounded-xl border border-slate-100 space-y-1">
          <span className="text-xl">📸</span>
          <h5 className="font-bold text-slate-800">1. Foto Bukti Sampah</h5>
          <p className="text-slate-500 leading-relaxed">Ambil gambar jelas daerah penumpukan sampah liar agar mempermudah tim petugas menilai volume.</p>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-100 space-y-1">
          <span className="text-xl">📍</span>
          <h5 className="font-bold text-slate-800">2. Tentukan Pin Lokasi</h5>
          <p className="text-slate-500 leading-relaxed">Letakkan pin peta secara akurat dan jelaskan alamat spesifik agar truk pengangkut dapat langsung ke target.</p>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-100 space-y-1">
          <span className="text-xl">💪</span>
          <h5 className="font-bold text-slate-800">3. Pantau Hingga Selesai</h5>
          <p className="text-slate-500 leading-relaxed">Petugas akan memperbarui perkembangan, menyertakan catatan lapangan, dan mengangkut sampah ke TPA.</p>
        </div>
      </div>
    </div>
  );
}
