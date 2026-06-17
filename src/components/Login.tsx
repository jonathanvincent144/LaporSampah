import React, { useState } from 'react';
import { Phone, Lock, Eye, EyeOff, LogIn, Sparkles, UserCheck, Shield } from 'lucide-react';
import { User, UserRole } from '../types';
import { getUsers } from '../data/seedData';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [role, setRole] = useState<UserRole>('Masyarakat');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const allUsers = getUsers();
    
    // Find user by phone and role if entered
    let matchedUser = allUsers.find(
      (u) => 
        u.phone === phone.replace(/\D/g, '') && 
        u.role === role
    );

    // If no specific match is found, just fallback to the first user with the requested role
    if (!matchedUser) {
      matchedUser = allUsers.find((u) => u.role === role);
    }

    if (matchedUser) {
      onLoginSuccess(matchedUser);
    } else {
      setError('Gagal masuk. Akun simulasi tidak ditemukan.');
    }
  };

  const handleQuickLogin = (presetPhone: string, presetRole: UserRole) => {
    const allUsers = getUsers();
    const matched = allUsers.find((u) => u.phone === presetPhone && u.role === presetRole);
    if (matched) {
      onLoginSuccess(matched);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
        
        {/* Header Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex bg-emerald-50 text-emerald-700 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-1 items-center gap-1">
            <Sparkles className="h-3 w-3 animate-pulse" /> Portal LaporSampah
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">Selamat Datang</h2>
          <p className="text-sm text-slate-500 max-w-xs mx-auto">
            Silakan klik masuk langsung (bebas mengisi no. telp / sandi apa saja) untuk mencoba sistem.
          </p>
        </div>

        {/* Role Toggle Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl border border-slate-200">
          <button
            type="button"
            className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl transition duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              role === 'Masyarakat'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            onClick={() => {
              setRole('Masyarakat');
              setError('');
            }}
          >
            <UserCheck className="h-4 w-4" />
            Masyarakat
          </button>
          <button
            type="button"
            className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl transition duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              role === 'Petugas'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            onClick={() => {
              setRole('Petugas');
              setError('');
            }}
          >
            <Shield className="h-4 w-4" />
            Petugas
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-xs sm:text-sm text-left">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4 text-left">
          {/* Phone Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 tracking-wide">
              Nomor Telepon
            </label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-400 font-semibold text-sm select-none">
                +62
              </span>
              <input
                type="tel"
                placeholder="8123456789"
                className="w-full pl-12 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-medium text-slate-800"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              />
              <Phone className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
            </div>
            <p className="text-[10px] text-slate-400">
              Masukkan nomor telepon aktif tanpa awalan nol atau kode negara.
            </p>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-700 tracking-wide">
                Kata Sandi
              </label>
              <span className="text-[10px] text-emerald-600 font-bold hover:underline cursor-pointer">
                Lupa Sandi?
              </span>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="w-full pl-4 pr-10 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-medium text-slate-800"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400 pointer-events-none hidden" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-4 rounded-xl shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 active:scale-95 transition duration-150 flex items-center justify-center gap-2 text-sm cursor-pointer mt-2"
          >
            <LogIn className="h-4 w-4" />
            Masuk sebagai {role}
          </button>
        </form>

        {/* Quick Testing Accounts Section */}
        <div className="border-t border-slate-100 pt-5 space-y-3">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold text-center">
            PINTASAN MASUK CEPAT (UJI COBA)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* Quick Masyarakat */}
            <button
              onClick={() => handleQuickLogin('08123456789', 'Masyarakat')}
              className="group p-3 border border-emerald-100 hover:border-emerald-500/30 bg-emerald-50/50 hover:bg-emerald-50 text-left rounded-2xl transition duration-150 text-xs flex flex-col justify-between h-20 cursor-pointer"
            >
              <span className="font-extrabold text-emerald-800 flex items-center gap-1">
                👥 Masyarakat <span className="text-[9px] font-normal text-emerald-600 block sm:inline"> (Jonathan)</span>
              </span>
              <div className="font-mono text-[9px] text-slate-500 mt-1 space-y-0.5 leading-none">
                <div>Tel: 08123456789</div>
                <div>Sandi: masyarakat</div>
              </div>
            </button>

            {/* Quick Petugas */}
            <button
              onClick={() => handleQuickLogin('08987654321', 'Petugas')}
              className="group p-3 border border-indigo-100 hover:border-indigo-500/30 bg-indigo-50/50 hover:bg-indigo-50 text-left rounded-2xl transition duration-150 text-xs flex flex-col justify-between h-20 cursor-pointer"
            >
              <span className="font-extrabold text-indigo-800 flex items-center gap-1">
                👮 Petugas <span className="text-[9px] font-normal text-indigo-600 block sm:inline"> (Pak Slamet)</span>
              </span>
              <div className="font-mono text-[9px] text-slate-500 mt-1 space-y-0.5 leading-none">
                <div>Tel: 08987654321</div>
                <div>Sandi: petugas</div>
              </div>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
