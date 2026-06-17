import { useState } from 'react';
import { Eye, Shield, CheckCircle2, FileText, Clock, AlertCircle, Phone, MapPin, Calendar, Check, Play, User, RefreshCw, MessageSquare, Tag, Filter } from 'lucide-react';
import { Report, ReportStatus, User as UserModel } from '../types';

interface PetugasDashboardProps {
  currentUser: UserModel;
  reports: Report[];
  onUpdateReportStatus: (reportId: string, status: ReportStatus, notes?: string) => void;
}

export default function PetugasDashboard({
  currentUser,
  reports,
  onUpdateReportStatus
}: PetugasDashboardProps) {
  const [selectedReportId, setSelectedReportId] = useState<string | null>(
    reports.length > 0 ? reports[0].id : null
  );
  
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [severityFilter, setSeverityFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Field notes state for the currently processed ticket
  const [officerNotesText, setOfficerNotesText] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string>('');

  // Apply filters
  const filteredReports = reports.filter((r) => {
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchesSeverity = severityFilter === 'All' || r.pilingLevel.includes(severityFilter);
    const matchesSearch =
      r.reporterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSeverity && matchesSearch;
  });

  const selectedReport = reports.find((r) => r.id === selectedReportId) || filteredReports[0] || null;

  // Stats calculate
  const total = reports.length;
  const pending = reports.filter((r) => r.status === 'Menunggu').length;
  const processing = reports.filter((r) => r.status === 'Diproses').length;
  const resolved = reports.filter((r) => r.status === 'Selesai').length;

  // Handle status actions
  const handleTransitStatus = (ticketId: string, targetStatus: ReportStatus) => {
    setIsUpdating(true);
    setSuccessMsg('');
    
    setTimeout(() => {
      onUpdateReportStatus(ticketId, targetStatus, officerNotesText || undefined);
      setIsUpdating(false);
      setSuccessMsg(`Status laporan ${ticketId} berhasil diperbarui menjadi "${targetStatus}"!`);
      setOfficerNotesText('');
      // Auto clear success message
      setTimeout(() => setSuccessMsg(''), 4000);
    }, 450);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in text-left">
      
      {/* Officer Welcome Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-1.5 z-10">
          <div className="inline-flex items-center gap-1.5 bg-emerald-600/20 text-emerald-400 font-extrabold text-[10px] sm:text-xs px-3 py-1 rounded-full uppercase tracking-wider">
            <Shield className="h-3.5 w-3.5 fill-emerald-400/10" /> PANEL KONTROL DINAS KEBERSIHAN
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
            Selamat Bertugas, {currentUser.name}!
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Kelola, koordinasikan, dan selesaikan aduan penumpukan sampah liar masyarakat Menteng Sekitar. Silakan tinjau bukti foto dan perbarui status pengerjaan secara berkala.
          </p>
        </div>

        <div className="bg-slate-800/85 backdrop-blur-xs border border-slate-700/50 p-4 rounded-2xl flex flex-col justify-center h-20 shrink-0 z-10">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block leading-none">ID PETUGAS AKUN</span>
          <span className="text-sm font-black text-emerald-400 font-mono mt-1">{currentUser.badgeId || 'PETUGAS-DEFAULT'}</span>
          <span className="text-[9px] text-slate-400 mt-1">Sektor Menteng &bull; DKI Jakarta</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 flex items-center justify-center shrink-0">
            <Filter className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">TOTAL ADUAN</p>
            <p className="text-lg sm:text-xl font-black text-slate-800 mt-0.5">{total}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest leading-none">MENUNGGU VERIF</p>
            <p className="text-lg sm:text-xl font-black text-amber-700 mt-0.5">{pending}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
            <RefreshCw className="h-5 w-5 sm:h-6 sm:w-6 animate-spin-slow" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest leading-none">SEDANG AGENT</p>
            <p className="text-lg sm:text-xl font-black text-indigo-700 mt-0.5">{processing}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest leading-none">BERASAL TUNTAS</p>
            <p className="text-lg sm:text-xl font-black text-emerald-800 mt-0.5">{resolved}</p>
          </div>
        </div>
      </div>

      {/* Success Alert */}
      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Filters + tickets master list (cols 5) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs space-y-3">
            
            <h3 className="font-extrabold text-slate-800 text-sm tracking-tight flex items-center gap-1.5">
              <span>🗄️</span> Daftar Keluhan Masuk ({filteredReports.length})
            </h3>

            {/* Filter Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Cari ID, Reporter, Alamat..."
                className="w-full pl-3 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Grid Filters */}
            <div className="grid grid-cols-2 gap-2 text-[11px] font-bold">
              {/* Status Select */}
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Status</span>
                <select
                  className="w-full p-1.5 border border-slate-200 rounded-md text-slate-600 bg-white"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">Semua Status</option>
                  <option value="Menunggu">Menunggu</option>
                  <option value="Diproses">Diproses</option>
                  <option value="Selesai">Selesai</option>
                </select>
              </div>

              {/* Severity select */}
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Keparahan</span>
                <select
                  className="w-full p-1.5 border border-slate-200 rounded-md text-slate-600 bg-white"
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value)}
                >
                  <option value="All">Semua Tingkat</option>
                  <option value="Ringan">Ringan</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Parah">Parah</option>
                </select>
              </div>
            </div>

          </div>

          {/* Master List Scrollable */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => (
                <div
                  key={report.id}
                  onClick={() => {
                    setSelectedReportId(report.id);
                    setOfficerNotesText('');
                    setSuccessMsg('');
                  }}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition flex items-start gap-3.5 relative ${
                    selectedReport?.id === report.id
                      ? 'bg-emerald-50/40 border-emerald-500 shadow-md'
                      : 'bg-white border-slate-100 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  {/* Photo thumbnail */}
                  <img
                    src={report.photoUrl}
                    alt={report.category}
                    className="h-14 w-14 rounded-xl object-cover shrink-0 border border-slate-100"
                    referrerPolicy="no-referrer"
                  />

                  {/* Text details summary */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-extrabold text-slate-400">
                        {report.id}
                      </span>
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                        report.status === 'Menunggu'
                          ? 'bg-amber-100 text-amber-800'
                          : report.status === 'Diproses'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {report.status}
                      </span>
                    </div>

                    <h4 className="text-xs font-black text-slate-800 truncate leading-snug">
                      {report.address}
                    </h4>

                    <p className="text-[10px] text-slate-500 truncate leading-none">
                      Oleh: {report.reporterName}
                    </p>

                    <div className="flex items-center gap-2 text-[9px] text-slate-400 pt-0.5 font-bold leading-none">
                      <span className="bg-slate-100 text-slate-600 px-1 py-0.5 rounded uppercase font-extrabold text-[8px]">
                        {report.category}
                      </span>
                      <span>&bull;</span>
                      <span>{report.date}</span>
                    </div>
                  </div>

                  {/* Left accent bar */}
                  {report.status === 'Menunggu' && (
                    <div className="absolute left-0 top-3 bottom-3 w-1 bg-amber-500 rounded-r" />
                  )}
                  {report.status === 'Diproses' && (
                    <div className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-500 rounded-r" />
                  )}
                  {report.status === 'Selesai' && (
                    <div className="absolute left-0 top-3 bottom-3 w-1 bg-emerald-500 rounded-r" />
                  )}
                </div>
              ))
            ) : (
              <div className="bg-white p-12 text-center rounded-2xl border border-slate-100 space-y-3">
                <AlertCircle className="h-6 w-6 text-slate-400 mx-auto" />
                <div>
                  <p className="text-xs font-bold text-slate-700">Tidak ada aduan cocok</p>
                  <p className="text-[10px] text-slate-400 max-w-xs mx-auto mt-1 leading-normal">
                    Silakan ganti kata pencarian atau setel kembali saringan filter di atas.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right column: Ticket Detail View + Status Update triggers (cols 7) */}
        <div className="lg:col-span-7">
          {selectedReport ? (
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-lg space-y-6">
              
              {/* Top Banner Area with Badge ID */}
              <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-100 flex flex-col xs:flex-row xs:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-8 w-8 bg-emerald-100 text-emerald-800 font-extrabold rounded-lg flex items-center justify-center text-xs">
                    #
                  </span>
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-sm leading-tight">Detail Tiket Pelaporan</h3>
                    <p className="text-[10px] font-mono text-slate-400 font-semibold">{selectedReport.id} &bull; Sektor DKI-JKT</p>
                  </div>
                </div>

                <div className={`text-xs font-bold px-3 py-1.5 rounded-xl border self-start xs:self-center flex items-center gap-1.5 ${
                  selectedReport.status === 'Menunggu' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                  selectedReport.status === 'Diproses' ? 'bg-indigo-50 text-indigo-800 border-indigo-200' :
                  'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                  Status: <span className="font-extrabold">{selectedReport.status}</span>
                </div>
              </div>

              {/* Main Info Blocks with photos */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Photo evidence box */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  
                  {/* Photo area */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                      FOTO BUKTI ADUAN
                    </span>
                    <a
                      href={selectedReport.photoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-2xl overflow-hidden border border-slate-100 aspect-video relative shadow-xs"
                      title="Klik untuk perbesar"
                    >
                      <img
                        src={selectedReport.photoUrl}
                        alt="Evidence"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-150 flex items-center justify-center text-white text-[10px] uppercase tracking-wider font-extrabold">
                        <Eye className="h-4 w-4 mr-1" /> Perbesar Foto
                      </div>
                    </a>

                    <div className="bg-slate-50 p-2.5 rounded-xl text-[10px] text-slate-500 font-semibold text-center flex items-center justify-center gap-2 border border-slate-100 font-mono">
                      <span>LAT: {selectedReport.latitude}</span>
                      <span>LNG: {selectedReport.longitude}</span>
                    </div>
                  </div>

                  {/* Reporter context info card */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                      INFORMASI PELAPOR
                    </span>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5 text-xs text-slate-600">
                      
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center border border-slate-100 shadow-xs">
                          <User className="h-4 w-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-bold leading-none uppercase">NAMA MASYARAKAT</p>
                          <p className="font-extrabold text-slate-800 mt-1">{selectedReport.reporterName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center border border-slate-100 shadow-xs">
                          <Phone className="h-4 w-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-bold leading-none uppercase font-sans">NOMOR TELEPON</p>
                          <a
                            href={`tel:${selectedReport.reporterPhone}`}
                            className="font-mono font-bold text-emerald-700 hover:underline flex items-center gap-1 mt-1"
                          >
                            +62 {selectedReport.reporterPhone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center border border-slate-100 shadow-xs">
                          <Calendar className="h-4 w-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-bold leading-none uppercase">DIADUKAN PADA</p>
                          <p className="font-mono text-slate-700 font-bold mt-1">
                            {new Date(selectedReport.createdAt).toLocaleDateString('id-ID', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

                {/* Badges metadata area row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-50 p-2.5 rounded-xl text-center border border-slate-100">
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest block">KATEGORI</span>
                    <span className="text-[11px] font-black text-slate-700 block mt-0.5">{selectedReport.category}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl text-center border border-slate-100">
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest block">KEPARAHAN</span>
                    <span className="text-[11px] font-black text-rose-800 block mt-0.5">{selectedReport.pilingLevel.split(' / ')[0]}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl text-center border border-slate-100">
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest block">TANGGAL TEMUAN</span>
                    <span className="text-[11px] font-black text-slate-700 font-mono block mt-0.5">{selectedReport.date}</span>
                  </div>
                </div>

                {/* Full address details */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                    ALAMAT DETAL LOKASI
                  </span>
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-rose-500 mt-0.5 shrink-0" />
                    <p className="text-xs font-bold text-slate-800 leading-relaxed">
                      {selectedReport.address}
                    </p>
                  </div>
                </div>

                {/* Description and notes */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                    DESKRIPSI ADUAN MASYARAKAT
                  </span>
                  <div className="bg-emerald-50/20 p-4 rounded-2xl border border-emerald-100/40 text-xs text-slate-700 italic leading-relaxed">
                    "{selectedReport.description}"
                  </div>
                </div>

                {/* Progress flow timeline */}
                <div className="space-y-2.5 border-t border-slate-100 pt-5">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
                    RIWAYAT PENANGANAN LAPORAN
                  </span>

                  <div className="space-y-3 text-xs">
                    {/* Submitted time */}
                    <div className="flex gap-3">
                      <div className="h-5 w-5 bg-amber-50 rounded-full border border-amber-200 text-amber-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                        ✓
                      </div>
                      <div className="space-y-0.5">
                        <p className="font-extrabold text-slate-700">Laporan Diterima Sistem</p>
                        <p className="text-[10px] text-slate-400">{selectedReport.createdAt}</p>
                      </div>
                    </div>

                    {/* Progress tracking */}
                    {selectedReport.processedAt && (
                      <div className="flex gap-3">
                        <div className="h-5 w-5 bg-indigo-50 rounded-full border border-indigo-200 text-indigo-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                          ✓
                        </div>
                        <div className="space-y-0.5">
                          <p className="font-extrabold text-slate-700 font-sans">Sedang Ditindaklanjuti Petugas</p>
                          <p className="text-[10px] text-slate-400">{selectedReport.processedAt}</p>
                        </div>
                      </div>
                    )}

                    {/* Resolved tracking */}
                    {selectedReport.resolvedAt && (
                      <div className="flex gap-3">
                        <div className="h-5 w-5 bg-emerald-50 rounded-full border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                          ✓
                        </div>
                        <div className="space-y-0.5">
                          <p className="font-extrabold text-slate-700">Penanganan Lapangan Rampung & Cleaned</p>
                          <p className="text-[10px] text-slate-400">{selectedReport.resolvedAt}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Field Notes Display */}
                {selectedReport.officerNotes && (
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1 text-xs">
                    <p className="font-bold text-slate-800 flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5 text-emerald-600" /> Catatan Lapangan Petugas:
                    </p>
                    <p className="text-slate-600 leading-relaxed font-semibold italic">"{selectedReport.officerNotes}"</p>
                  </div>
                )}

                {/* ================= ACTIONS PORTLET FOR OFFICERS ================= */}
                {selectedReport.status !== 'Selesai' ? (
                  <div className="bg-[#f8fafc] rounded-2xl p-4 border border-slate-100 space-y-4">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                      TINDAK LANJUT OPERASIONAL LAPANGAN
                    </p>

                    {/* Note Input: active during processing */}
                    <div className="space-y-1 text-left">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                        Catatan / Komentar Kebersihan (Opsional)
                      </label>
                      <textarea
                        rows={2}
                        className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800 bg-white"
                        placeholder="Tulis armada yang dikerahkan / jumlah tim penyapu / sanksi pembuang liar..."
                        value={officerNotesText}
                        onChange={(e) => setOfficerNotesText(e.target.value)}
                      />
                    </div>

                    {/* Button Controls based on current ticket state */}
                    <div className="flex flex-col sm:flex-row gap-2">
                      {selectedReport.status === 'Menunggu' && (
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => handleTransitStatus(selectedReport.id, 'Diproses')}
                          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 px-4 rounded-xl text-xs transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                        >
                          <Play className="h-3.5 w-3.5 fill-indigo-200" />
                          Tangani Aduan Masuk (Ubah ke Diproses)
                        </button>
                      )}

                      {selectedReport.status === 'Diproses' && (
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => handleTransitStatus(selectedReport.id, 'Selesai')}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-4 rounded-xl text-xs transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Selesaikan & Kosongkan Lokasi (Ubah ke Selesai)
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100/60 text-center flex flex-col justify-center items-center space-y-1.5">
                    <span className="text-xl">🎉</span>
                    <p className="text-xs font-black text-emerald-800 font-sans leading-none">Pekerjaan Selesai Ditangani</p>
                    <p className="text-[10px] text-emerald-600 leading-normal max-w-sm font-semibold">
                      Terima kasih atas kerja keras seluruh tim dinas kebersihan. Lokasi tumpukan sampah sudah steril dan asri kembali.
                    </p>
                  </div>
                )}

              </div>

            </div>
          ) : (
            <div className="bg-white p-24 text-center rounded-3xl border border-slate-100 shadow-sm space-y-3">
              <span className="text-3xl">📥</span>
              <h4 className="text-sm font-bold text-slate-800">Tidak ada tiket terpilih</h4>
              <p className="text-xs text-slate-400">Silakan pilih laporan dari master panel di samping untuk melihat rincian.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
