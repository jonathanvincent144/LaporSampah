import { useState, useEffect } from 'react';
import { X, MapPin, Calendar, Layers, ShieldAlert, MessageSquare, ListCollapse, ArrowLeft, Building2 } from 'lucide-react';
import { User, Report, ReportStatus } from './types';
import { initializeLocalStorage, getReports, updateReportStatus, addReport as addReportToDb } from './data/seedData';
import Navbar from './components/Navbar';
import Login from './components/Login';
import MasyarakatDashboard from './components/MasyarakatDashboard';
import MasyarakatNewReport from './components/MasyarakatNewReport';
import PetugasDashboard from './components/PetugasDashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [view, setView] = useState<'login' | 'masyarakat' | 'masyarakat_new' | 'petugas'>('login');
  const [selectedReportForUserDetail, setSelectedReportForUserDetail] = useState<Report | null>(null);

  // Initialize data on mount
  useEffect(() => {
    initializeLocalStorage();
    setReports(getReports());
  }, []);

  // Sync data whenever reports are updated globally
  const handleUpdateReportStatus = (reportId: string, status: ReportStatus, notes?: string) => {
    const updated = updateReportStatus(reportId, status, notes);
    setReports(updated);
    
    // Sync the local detail view as well
    if (selectedReportForUserDetail && selectedReportForUserDetail.id === reportId) {
      const match = updated.find(r => r.id === reportId);
      if (match) setSelectedReportForUserDetail(match);
    }
  };

  const handleAddNewReport = (newReport: Report) => {
    addReportToDb(newReport);
    setReports(getReports()); // reload
    setView('masyarakat'); // return
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'Petugas') {
      setView('petugas');
    } else {
      setView('masyarakat');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('login');
    setSelectedReportForUserDetail(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-950">
      
      {/* Dynamic Header */}
      <Navbar currentUser={currentUser} onLogout={handleLogout} />

      {/* Main Container Core */}
      <main className="flex-1 pb-12">
        {view === 'login' && (
          <Login onLoginSuccess={handleLogin} />
        )}

        {view === 'masyarakat' && currentUser && (
          <MasyarakatDashboard
            currentUser={currentUser}
            reports={reports}
            onNewReportClick={() => setView('masyarakat_new')}
            onViewDetail={(report) => setSelectedReportForUserDetail(report)}
          />
        )}

        {view === 'masyarakat_new' && currentUser && (
          <MasyarakatNewReport
            currentUser={currentUser}
            onBackToDashboard={() => setView('masyarakat')}
            onSubmitReport={handleAddNewReport}
          />
        )}

        {view === 'petugas' && currentUser && (
          <PetugasDashboard
            currentUser={currentUser}
            reports={reports}
            onUpdateReportStatus={handleUpdateReportStatus}
          />
        )}
      </main>

      {/* Footer Branding */}
      <footer className="bg-white border-t border-slate-150 py-5 text-center text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 justify-center sm:justify-start">
            <span className="text-emerald-600 font-black">LaporSampah</span> &bull; 
            <span>Layanan Pengaduan Kebersihan Lingkungan</span>
          </div>
          <div className="flex items-center gap-4 text-[10px] sm:text-xs">
            <span className="text-emerald-700 font-bold">DKI Jakarta &bull; Indonesia</span>
            <span>Versi Prototip 1.4.0</span>
          </div>
        </div>
      </footer>

      {/* ================= CITIZEN REPORT DETAIL MODAL (MODAL DETAIL MASYARAKAT) ================= */}
      {selectedReportForUserDetail && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden text-left flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 bg-emerald-100 text-emerald-800 font-extrabold text-[10px] rounded-lg">
                  DETIL PENANGANAN
                </span>
                <span className="font-mono text-xs font-extrabold text-slate-400">
                  {selectedReportForUserDetail.id}
                </span>
              </div>
              
              <button
                onClick={() => setSelectedReportForUserDetail(null)}
                className="p-1.5 hover:bg-slate-200 text-slate-400 hover:text-slate-700 rounded-xl transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body Scroll */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">

              {/* Status Banner */}
              <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
                selectedReportForUserDetail.status === 'Menunggu' ? 'bg-amber-50 text-amber-900 border-amber-200' :
                selectedReportForUserDetail.status === 'Diproses' ? 'bg-indigo-50 text-indigo-900 border-indigo-200' :
                'bg-emerald-50 text-emerald-900 border-emerald-200'
              }`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm ${
                  selectedReportForUserDetail.status === 'Menunggu' ? 'bg-amber-500 text-white' :
                  selectedReportForUserDetail.status === 'Diproses' ? 'bg-indigo-600 text-white' :
                  'bg-emerald-600 text-white'
                }`}>
                  {selectedReportForUserDetail.status === 'Menunggu' ? '⏳' :
                   selectedReportForUserDetail.status === 'Diproses' ? '🚚' : '✅'}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm leading-none">
                    {selectedReportForUserDetail.status === 'Menunggu' ? 'Menunggu Konfirmasi Petugas' :
                     selectedReportForUserDetail.status === 'Diproses' ? 'Sedang Ditindaklanjuti' :
                     'Selesai Ditangani'}
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-1 leading-normal">
                    {selectedReportForUserDetail.status === 'Menunggu' ? 'Menunggu verifikasi lapangan oleh kru wilayah Menteng.' :
                     selectedReportForUserDetail.status === 'Diproses' ? 'Mobil bak mini atau petugas sapu sedang menuju lokasi laporan.' :
                     'Terima kasih, sampah liar telah diangkut tuntas ke Tempat Pembuangan Akhir.'}
                  </p>
                </div>
              </div>

              {/* Photo Evidence and Report Meta grids */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-1.5">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Foto Bukti Sampah</span>
                  <div className="rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 aspect-video relative">
                    <img
                      src={selectedReportForUserDetail.photoUrl}
                      alt="Bukti foto"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Ringkasan Pengaduan</span>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs space-y-2.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-bold">Kategori</span>
                      <span className="font-extrabold text-slate-700">{selectedReportForUserDetail.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-bold">Keadaan</span>
                      <span className="font-extrabold text-slate-700">{selectedReportForUserDetail.pilingLevel.split(' / ')[0]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-bold">Tanggal Menemu</span>
                      <span className="font-bold text-slate-700 font-mono">{selectedReportForUserDetail.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Physical Address details */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Lokasi Peta & Alamat Fisik</span>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
                  <p className="flex items-start gap-1.5 font-extrabold text-slate-800 leading-normal">
                    <MapPin className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                    {selectedReportForUserDetail.address}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono pl-5 leading-none">
                    KOORDINAT GPS: {selectedReportForUserDetail.latitude}, {selectedReportForUserDetail.longitude}
                  </p>
                </div>
              </div>

              {/* Description box */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Keterangan Tambahan Pelapor</span>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs text-slate-600 leading-relaxed italic">
                  "{selectedReportForUserDetail.description}"
                </div>
              </div>

              {/* Officer reply comments block */}
              {selectedReportForUserDetail.officerNotes && (
                <div className="bg-emerald-50/10 p-4 rounded-2xl border border-emerald-100 space-y-1.5 text-xs">
                  <h5 className="font-bold text-slate-800 flex items-center gap-1 text-emerald-950">
                    <MessageSquare className="h-4 w-4 text-emerald-600" /> Balasan dari Dinas Kebersihan:
                  </h5>
                  <p className="text-slate-700 leading-relaxed font-semibold italic">
                    "{selectedReportForUserDetail.officerNotes}"
                  </p>
                </div>
              )}

              {/* Timeline Progress details */}
              <div className="border-t border-slate-100 pt-5 space-y-3">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Progres Timeline</span>
                <div className="space-y-3.5 text-xs text-slate-500 font-medium">
                  <div className="flex gap-2">
                    <span className="h-4 w-4 bg-emerald-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center mt-0.5">✓</span>
                    <div>
                      <p className="font-bold text-slate-800">Laporan Diajukan</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{selectedReportForUserDetail.createdAt}</p>
                    </div>
                  </div>
                  {selectedReportForUserDetail.processedAt && (
                    <div className="flex gap-2">
                      <span className="h-4 w-4 bg-emerald-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center mt-0.5">✓</span>
                      <div>
                        <p className="font-bold text-slate-800">Petugas Mengerahkan Armada</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{selectedReportForUserDetail.processedAt}</p>
                      </div>
                    </div>
                  )}
                  {selectedReportForUserDetail.resolvedAt && (
                    <div className="flex gap-2">
                      <span className="h-4 w-4 bg-emerald-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center mt-0.5">✓</span>
                      <div>
                        <p className="font-bold text-slate-800">Sampah Selesai Diangkut & Lokasi Bersih</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{selectedReportForUserDetail.resolvedAt}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Modal Actions Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
              <button
                onClick={() => setSelectedReportForUserDetail(null)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
              >
                Tutup Detil
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
