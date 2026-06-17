import React, { useState } from 'react';
import { MapPin, Info, Navigation, Search } from 'lucide-react';

interface MockMapProps {
  selectedLat: number;
  selectedLng: number;
  selectedAddress: string;
  onLocationSelect: (lat: number, lng: number, address: string) => void;
}

// Simulated region with interactive coordinates and neighborhoods
interface Landmark {
  name: string;
  lat: number;
  lng: number;
  x: number; // Percent from left (SVG map coordinate)
  y: number; // Percent from top
  type: 'market' | 'suburb' | 'river' | 'road' | 'park';
  addressPrefix: string;
}

const LANDMARKS: Landmark[] = [
  { name: 'Kawasan Pasar Kranggan', lat: -6.1824, lng: 106.8294, x: 25, y: 30, type: 'market', addressPrefix: 'Jl. Kranggan Barat Blok C, No. 14' },
  { name: 'Area Bantaran Sungai Ciliwung', lat: -6.2145, lng: 106.8451, x: 48, y: 72, type: 'river', addressPrefix: 'Pinggiran Sungai Ciliwung RT 04/RW 02' },
  { name: 'Perumahan Griya Indah Mandalika', lat: -6.1982, lng: 106.8012, x: 15, y: 55, type: 'suburb', addressPrefix: 'Blok Nusantara II No. A-3, Perum Griya Indah' },
  { name: 'Taman Kelurahan Mekarsari', lat: -6.1624, lng: 106.8521, x: 75, y: 22, type: 'park', addressPrefix: 'Samping Gerbang Taman Mekarsari, Kel. Mekarsari' },
  { name: 'Kawasan Industri Rungkut Lestari', lat: -6.2312, lng: 106.8824, x: 85, y: 80, type: 'market', addressPrefix: 'Gudang Tengah Blok E9, Jl. Rungkut Lestari' },
  { name: 'Samping Terminal Bus Terpadu', lat: -6.1550, lng: 106.8120, x: 40, y: 15, type: 'road', addressPrefix: 'Bahu Jalan Lingkar Terminal Raya' },
  { name: 'Area Ruko Sentra Niaga', lat: -6.2052, lng: 106.8624, x: 62, y: 48, type: 'market', addressPrefix: 'Ruko Sentra Niaga Kelapa Hijau Kav 12' }
];

export default function MockMap({
  selectedLat,
  selectedLng,
  selectedAddress,
  onLocationSelect
}: MockMapProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mapMessage, setMapMessage] = useState<string>('Klik di peta untuk memindahkan Pin lokasi penumpukan sampah.');

  // Handle map interaction
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Find the closest predefined landmark to simulate realistic Indonesian address geocoding
    let closestLandmark = LANDMARKS[0];
    let minDistance = Infinity;

    LANDMARKS.forEach((l) => {
      const d = Math.pow(l.x - x, 2) + Math.pow(l.y - y, 2);
      if (d < minDistance) {
        minDistance = d;
        closestLandmark = l;
      }
    });

    // Perturb coordinate slightly from landmark to make it feel dynamic
    const deltaLat = ((y - closestLandmark.y) * -0.0008);
    const deltaLng = ((x - closestLandmark.x) * 0.0008);

    const targetLat = parseFloat((closestLandmark.lat + deltaLat).toFixed(6));
    const targetLng = parseFloat((closestLandmark.lng + deltaLng).toFixed(6));

    // Formulate realistic address using Indonesian street format
    const randomNum = Math.floor(Math.abs(x * y) % 35) + 1;
    const simulatedAddress = `${closestLandmark.addressPrefix}, Gang ${Math.floor(x/10) + 1} No. ${randomNum}, Kec. Menteng Sekitar`;

    onLocationSelect(targetLat, targetLng, simulatedAddress);
    setMapMessage(`Lokasi dipasang baru di dekat ${closestLandmark.name}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Search matches landmarks or address prefixes
    const queryLower = searchQuery.toLowerCase();
    const matched = LANDMARKS.find(
      (l) => l.name.toLowerCase().includes(queryLower) || l.addressPrefix.toLowerCase().includes(queryLower)
    );

    if (matched) {
      onLocationSelect(matched.lat, matched.lng, `${matched.addressPrefix}, Kec. Menteng`);
      setMapMessage(`Hasil pencarian ditemukan: ${matched.name}`);
    } else {
      // Simulate fallback search result
      const randomLat = parseFloat((-6.2000 + (Math.random() - 0.5) * 0.1).toFixed(6));
      const randomLng = parseFloat((106.8200 + (Math.random() - 0.5) * 0.1).toFixed(6));
      const fallbackAddress = `Jl. ${searchQuery} No. ${Math.floor(Math.random() * 50) + 1}, Jakarta Selatan`;
      onLocationSelect(randomLat, randomLng, fallbackAddress);
      setMapMessage(`Alokasi perkiraan alamat untuk: "${searchQuery}"`);
    }
  };

  // Convert lat/lng back to estimated map % coordinates for visual pinning placement
  // Let's use simple interpolation based on our default selected values or fallback to center
  const getPinCoordinate = () => {
    // If selected match is exact or close to one of landmarks, use its visual x, y
    const closest = LANDMARKS.reduce((prev, curr) => {
      const prevDist = Math.abs(prev.lat - selectedLat) + Math.abs(prev.lng - selectedLng);
      const currDist = Math.abs(curr.lat - selectedLat) + Math.abs(curr.lng - selectedLng);
      return currDist < prevDist ? curr : prev;
    });

    // Approximate percent placement
    const xDiff = (selectedLng - closest.lng) / 0.0008;
    const yDiff = (selectedLat - closest.lat) / -0.0008;

    let posX = closest.x + xDiff;
    let posY = closest.y + yDiff;

    // Clamp inside boundaries
    posX = Math.max(5, Math.min(95, posX));
    posY = Math.max(5, Math.min(95, posY));

    return { x: posX, y: posY };
  };

  const pinPos = getPinCoordinate();

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm space-y-4">
      {/* Search Input */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-800 placeholder:text-slate-400"
            placeholder="Cari lokasi, jalan, atau pasar (contoh: Pasar Kranggan)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs sm:text-sm px-4 py-2 rounded-xl transition duration-150 flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          Cari
        </button>
      </form>

      {/* Interactive Vector Map Canvas */}
      <div className="relative w-full h-[280px] bg-sky-50 rounded-xl border border-slate-100 overflow-hidden cursor-crosshair group shadow-inner">
        {/* Abstract Vector Map Drawing background */}
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(rgba(22,163,74,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(22,163,74,0.06)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* River */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0,220 Q 150,180 250,230 T 500,210 T 800,260" fill="none" stroke="#bae6fd" strokeWidth="24" className="opacity-70" />
          <path d="M 0,220 Q 150,180 250,230 T 500,210 T 800,260" fill="none" stroke="#7dd3fc" strokeWidth="8" className="opacity-90" strokeDasharray="5, 5" />
        </svg>

        {/* Roads */}
        <div className="absolute top-[40%] left-0 w-full h-6 bg-slate-200 -rotate-3 border-y border-white opacity-90 shadow-sm flex items-center pointer-events-none">
          <div className="w-full border-t border-dashed border-slate-400 h-0.5" />
        </div>
        <div className="absolute top-0 left-[45%] w-6 h-full bg-slate-200 rotate-12 border-x border-white opacity-90 shadow-sm flex flex-col justify-around items-center pointer-events-none">
          <div className="h-full border-l border-dashed border-slate-400 w-0.5" />
        </div>

        {/* Landmarks */}
        <div className="absolute inset-0 pointer-events-none select-none">
          {LANDMARKS.map((landmark, idx) => (
            <div
              key={idx}
              className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
            >
              <div className={`w-2.5 h-2.5 rounded-full ${
                landmark.type === 'market' ? 'bg-amber-500' :
                landmark.type === 'river' ? 'bg-sky-500' :
                landmark.type === 'park' ? 'bg-teal-500' : 'bg-slate-400'
              } border-2 border-white shadow-sm`} />
              <span className="text-[9px] font-semibold text-slate-500 bg-white/95 px-1 py-0.5 rounded shadow-sm border border-slate-100 whitespace-nowrap mt-1 leading-none">
                {landmark.name}
              </span>
            </div>
          ))}
        </div>

        {/* Clicking Zone */}
        <div className="absolute inset-0 w-full h-full z-10" onClick={handleMapClick} />

        {/* Active Selected Pin */}
        <div
          className="absolute z-25 -translate-x-1/2 -translate-y-full transition-all duration-300 pointer-events-none flex flex-col items-center"
          style={{ left: `${pinPos.x}%`, top: `${pinPos.y}%` }}
        >
          {/* Pulsing indicator */}
          <span className="absolute top-6 w-5 h-2 bg-emerald-900/20 rounded-full blur-[2px] animate-ping" />
          <div className="bg-red-500 text-white p-1 rounded-full shadow-lg border-2 border-white animate-bounce">
            <MapPin className="h-5 w-5 fill-red-200" />
          </div>
        </div>

        {/* Compass & Quick Reset overlay */}
        <div className="absolute bottom-3 right-3 z-30 bg-white/90 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-slate-100 shadow-sm flex items-center gap-1.5 text-[9px] font-bold text-slate-600">
          <Navigation className="h-3 w-3 text-emerald-600 animate-pulse" />
          PETA AKTIF &bull; IDN-GEO01
        </div>
      </div>

      {/* Selected Coordinates & Address Info Panel */}
      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
        <div className="flex gap-2 items-start">
          <Info className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
          <div className="text-xs text-slate-600 space-y-0.5 leading-relaxed">
            <p className="font-semibold text-slate-800 text-xs">{mapMessage}</p>
            <div className="flex gap-4 font-mono text-slate-500 text-[10px] mt-1">
              <span>LAT: {selectedLat}</span>
              <span>LNG: {selectedLng}</span>
            </div>
            <div className="mt-1.5 font-sans">
              <span className="font-semibold text-slate-700">Alamat Terdeteksi:</span>{' '}
              <span className="text-slate-800 underline decoration-emerald-200 decoration-2">{selectedAddress}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
