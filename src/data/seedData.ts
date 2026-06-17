import { User, Report } from '../types';
// @ts-ignore
import rep001Trash from '../assets/images/rep_001_trash_v2_1781666698351.jpg';
// @ts-ignore
import rep002Trash from '../assets/images/rep_002_leaves_trash_1781666941527.jpg';
// @ts-ignore
import rep003Trash from '../assets/images/rep_003_aerosol_cans_1781667089863.jpg';
// @ts-ignore
import rep004Trash from '../assets/images/rep004_construction_debris_1781668231699.jpg';

export const SEED_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Jonathan Vincent',
    phone: '08123456789',
    role: 'Masyarakat',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'user-2',
    name: 'Ibu Ratna Kumala',
    phone: '08555111222',
    role: 'Masyarakat',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'officer-1',
    name: 'Pak Slamet Santoso',
    phone: '08987654321',
    role: 'Petugas',
    badgeId: 'PETUGAS-091',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80'
  }
];

export const SEED_REPORTS: Report[] = [
  {
    id: 'REP-001',
    reporterId: 'user-2',
    reporterName: 'Ibu Ratna Kumala',
    reporterPhone: '08555111222',
    photoUrl: rep001Trash,
    category: 'Plastik',
    pilingLevel: 'Parah / Sangat Menumpuk',
    date: '2026-06-15',
    latitude: -6.1824,
    longitude: 106.8294,
    address: 'Jl. Kranggan Barat Blok C, No. 14, Gang 3 No. 12, Kec. Menteng Sekitar',
    description: 'Tumpukan kantong plastik sampah rumah tangga setinggi 1 meter menyumbat saluran air, menimbulkan bau busuk dan dipenuhi lalat. Sangat mendesak karena air mulai menguap ke jalan.',
    status: 'Menunggu',
    createdAt: '2026-06-15T10:30:00.000Z'
  },
  {
    id: 'REP-002',
    reporterId: 'user-1',
    reporterName: 'Jonathan Vincent',
    reporterPhone: '08123456789',
    photoUrl: rep002Trash,
    category: 'Organik',
    pilingLevel: 'Sedang',
    date: '2026-06-14',
    latitude: -6.1624,
    longitude: 106.8521,
    address: 'Samping Gerbang Taman Mekarsari, Kel. Mekarsari, Gang 5 No. 8, Kec. Menteng Sekitar',
    description: 'Dahan pohon hasil pemangkasan warga diletakkan begitu saja selama 3 hari di trotoar depan taman kelurahan. Menutupi setengah akses pejalan kaki.',
    status: 'Diproses',
    createdAt: '2026-06-14T08:15:00.000Z',
    officerNotes: 'Petugas kebersihan sektor Menteng dikerahkan menggunakan mobil bak mini untuk mengangkut kayu dan menyapu sisa dedaunan.',
    processedAt: '2026-06-15T09:00:00.000Z'
  },
  {
    id: 'REP-003',
    reporterId: 'user-2',
    reporterName: 'Ibu Ratna Kumala',
    reporterPhone: '08555111222',
    photoUrl: rep003Trash,
    category: 'B3 (Bahan Berbahaya)',
    pilingLevel: 'Parah / Sangat Menumpuk',
    date: '2026-06-12',
    latitude: -6.2145,
    longitude: 106.8451,
    address: 'Pinggiran Sungai Ciliwung RT 04/RW 02, Gang 2 No. 15, Kec. Menteng Sekitar',
    description: 'Seseorang membuang beberapa aki bekas mobil dan wadah cairan kimia industri kosong di bibir sungai dekat wilayah pemukiman warga.',
    status: 'Selesai',
    createdAt: '2026-06-12T14:45:00.000Z',
    officerNotes: 'Tim khusus penanganan limbah B3 telah mengangkut seluruh aki dan wadah bahan kimia berbahaya. Lokasi disterilisasi dan dipasang papan larangan membuang sampah.',
    processedAt: '2026-06-13T08:00:00.000Z',
    resolvedAt: '2026-06-13T16:30:00.000Z'
  },
  {
    id: 'REP-004',
    reporterId: 'user-1',
    reporterName: 'Jonathan Vincent',
    reporterPhone: '08123456789',
    photoUrl: rep004Trash,
    category: 'Konstruksi & Puing',
    pilingLevel: 'Ringan',
    date: '2026-06-11',
    latitude: -6.1982,
    longitude: 106.8012,
    address: 'Blok Nusantara II No. A-3, Perum Griya Indah, Gang 1 No. 4, Kec. Menteng Sekitar',
    description: 'Sisa genteng dan semen pemugaran ruko dibiarkan terbengkalai di pojok jalan perumahan. Walaupun tidak mengganggu jalan besar, mengotori pemandangan kompleks.',
    status: 'Selesai',
    createdAt: '2026-06-11T11:00:00.000Z',
    officerNotes: 'Puing konstruksi sudah dibersihkan dan diangkut dengan bantuan truk sampah perumahan. Lokasi kembali asri.',
    processedAt: '2026-06-11T13:30:00.000Z',
    resolvedAt: '2026-06-12T10:00:00.000Z'
  }
];

export function initializeLocalStorage() {
  if (typeof window === 'undefined') return;
  
  // Dynamic repair helper to replace broken assets and update to our generated asset
  const existingUsers = localStorage.getItem('laporsampah_users');
  let usersToSet = SEED_USERS;
  if (existingUsers) {
    try {
      const parsed = JSON.parse(existingUsers) as User[];
      usersToSet = parsed.map(user => {
        if (user.id === 'officer-1' && (user.avatarUrl?.includes('photo-1628157582853-a796fa650a6a') || !user.avatarUrl)) {
          return { ...user, avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80' };
        }
        return user;
      });
    } catch (_) {}
  }
  localStorage.setItem('laporsampah_users', JSON.stringify(usersToSet));
  
  const existingReports = localStorage.getItem('laporsampah_reports');
  let reportsToSet = SEED_REPORTS;
  if (existingReports) {
    try {
      const parsed = JSON.parse(existingReports) as Report[];
      reportsToSet = parsed.map(report => {
        if (report.id === 'REP-004') {
          return { ...report, photoUrl: rep004Trash };
        }
        if (report.id === 'REP-001' && (report.photoUrl?.includes('photo-1611284446314-60a58ac0deb9') || !report.photoUrl)) {
          return { ...report, photoUrl: rep001Trash };
        }
        if (report.id === 'REP-002' && (report.photoUrl?.includes('photo-1530587191325-3db32d826c18') || !report.photoUrl)) {
          return { ...report, photoUrl: rep002Trash };
        }
        if (report.id === 'REP-003' && (report.photoUrl?.includes('photo-1605647540924-852290f6b0d5') || !report.photoUrl)) {
          return { ...report, photoUrl: rep003Trash };
        }
        return report;
      });
    } catch (_) {}
  }
  localStorage.setItem('laporsampah_reports', JSON.stringify(reportsToSet));
}

export function getUsers(): User[] {
  initializeLocalStorage();
  const usersStr = localStorage.getItem('laporsampah_users');
  return usersStr ? JSON.parse(usersStr) : SEED_USERS;
}

export function getReports(): Report[] {
  initializeLocalStorage();
  const reportsStr = localStorage.getItem('laporsampah_reports');
  return reportsStr ? JSON.parse(reportsStr) : SEED_REPORTS;
}

export function saveReports(reports: Report[]) {
  localStorage.setItem('laporsampah_reports', JSON.stringify(reports));
}

export function addReport(report: Report) {
  const reports = getReports();
  reports.unshift(report);
  saveReports(reports);
}

export function updateReportStatus(reportId: string, status: Report['status'], notes?: string): Report[] {
  const reports = getReports();
  const updated = reports.map(r => {
    if (r.id === reportId) {
      const now = new Date().toISOString();
      return {
        ...r,
        status,
        officerNotes: notes || r.officerNotes,
        processedAt: status === 'Diproses' ? now : r.processedAt,
        resolvedAt: status === 'Selesai' ? now : r.resolvedAt
      };
    }
    return r;
  });
  saveReports(updated);
  return updated;
}
