import { LogOut, Trash2, ShieldCheck, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  onLogout: () => void;
}

export default function Navbar({ currentUser, onLogout }: NavbarProps) {
  return (
    <header className="bg-emerald-700 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div id="nav-brand" className="flex items-center gap-2.5">
          <div className="bg-white text-emerald-700 p-2 rounded-lg flex items-center justify-center shadow-inner">
            <Trash2 className="h-5 w-5 fill-emerald-100" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none flex items-center gap-1.5">
              LaporSampah
            </h1>
            <span className="text-[10px] text-emerald-150 font-medium tracking-wider uppercase block">
              Sistem Pelaporan Penumpukan Sampah
            </span>
          </div>
        </div>

        {/* User Info & Actions */}
        {currentUser && (
          <div className="flex items-center gap-3">
            {/* Identity Badge */}
            <div className="hidden sm:flex items-center gap-3 bg-emerald-800/60 rounded-xl p-1.5 pr-3.5 border border-white/10">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="h-8 w-8 rounded-lg object-cover ring-2 ring-white/15"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-8 w-8 rounded-lg bg-emerald-900 text-emerald-100 flex items-center justify-center font-bold">
                  {currentUser.name[0]}
                </div>
              )}
              <div className="text-left text-xs">
                <p className="font-bold text-white leading-tight flex items-center gap-1">
                  {currentUser.name}
                  {currentUser.role === 'Petugas' && (
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-300 fill-emerald-990 capitalize" title="Verified Officer" />
                  )}
                </p>
                <p className="text-[10px] text-emerald-200 font-medium font-sans">
                  {currentUser.role === 'Petugas' ? `Petugas • ${currentUser.badgeId}` : `Masyarakat • ${currentUser.phone}`}
                </p>
              </div>
            </div>

            {/* Micro Badge for Mobile */}
            <div className="flex sm:hidden items-center justify-center h-8 w-8 rounded-lg bg-emerald-800/80 text-white" title={currentUser.name}>
              {currentUser.role === 'Petugas' ? (
                <ShieldCheck className="h-5 w-5 text-emerald-300 fill-emerald-900" />
              ) : (
                <UserIcon className="h-5 w-5 text-emerald-200" />
              )}
            </div>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="bg-emerald-800 hover:bg-rose-900/60 text-emerald-100 hover:text-white p-2 sm:px-3 sm:py-2 rounded-xl transition duration-150 flex items-center gap-2 border border-emerald-600/30 hover:border-rose-800 text-sm font-semibold cursor-pointer"
              title="Keluar akun"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
