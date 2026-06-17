/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Masyarakat' | 'Petugas';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  badgeId?: string; // For officers
}

export type WasteCategory = 'Plastik' | 'Organik' | 'B3 (Bahan Berbahaya)' | 'Konstruksi & Puing' | 'Lainnya';

export type PilingLevel = 'Ringan' | 'Sedang' | 'Parah / Sangat Menumpuk';

export type ReportStatus = 'Menunggu' | 'Diproses' | 'Selesai';

export interface Report {
  id: string;
  reporterId: string;
  reporterName: string;
  reporterPhone: string;
  photoUrl: string;
  category: WasteCategory;
  pilingLevel: PilingLevel;
  date: string;
  latitude: number;
  longitude: number;
  address: string;
  description: string;
  status: ReportStatus;
  createdAt: string;
  officerNotes?: string;
  processedAt?: string;
  resolvedAt?: string;
}

export interface ActivityLog {
  id: string;
  reportId: string;
  status: ReportStatus;
  notes: string;
  timestamp: string;
  operatorName: string;
}
