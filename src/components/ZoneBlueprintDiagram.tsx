import React from 'react';
import { ZoneId, LEARNING_ZONES } from '../data/classroomData';

interface ZoneBlueprintDiagramProps {
  zoneId: ZoneId;
}

export const ZoneBlueprintDiagram: React.FC<ZoneBlueprintDiagramProps> = ({ zoneId }) => {
  if (zoneId === 'etkilesim') {
    return (
      <div className="relative w-full aspect-[4/3] bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between p-5">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500">
          <span>KESİT 04 · MODÜLER ETKİLEŞİM KÜMESİ</span>
          <span className="tabular-nums">ÖLÇEK 1:50</span>
        </div>
        <svg viewBox="0 0 400 240" className="w-full h-auto my-auto" aria-label="Modüler yamuk masa kümeleri yerleşim şeması">
          <defs>
            <pattern id="grid-etkilesim" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="400" height="240" fill="url(#grid-etkilesim)" rx="8" />
          {/* Interactive Board */}
          <rect x="110" y="14" width="180" height="10" rx="2" fill="#0F766E" />
          <text x="200" y="38" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">ETKİLEŞİMLİ TAHTA</text>
          {/* Cluster 1 */}
          <g transform="translate(65, 75)">
            <polygon points="20,0 80,0 100,32 0,32" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
            <polygon points="0,36 100,36 80,68 20,68" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
            <circle cx="30" cy="-12" r="7" fill="#CBD5E1" />
            <circle cx="70" cy="-12" r="7" fill="#CBD5E1" />
            <circle cx="30" cy="80" r="7" fill="#CBD5E1" />
            <circle cx="70" cy="80" r="7" fill="#CBD5E1" />
          </g>
          {/* Cluster 2 */}
          <g transform="translate(235, 75)">
            <polygon points="20,0 80,0 100,32 0,32" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
            <polygon points="0,36 100,36 80,68 20,68" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
            <circle cx="30" cy="-12" r="7" fill="#CBD5E1" />
            <circle cx="70" cy="-12" r="7" fill="#CBD5E1" />
            <circle cx="30" cy="80" r="7" fill="#CBD5E1" />
            <circle cx="70" cy="80" r="7" fill="#CBD5E1" />
          </g>
          {/* Teacher circulation path */}
          <path d="M 200 50 L 200 185 M 140 165 Q 200 195 260 165" fill="none" stroke="#0F766E" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="200" cy="185" r="9" fill="#0F766E" />
          <text x="200" y="212" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">ÖĞRETMEN HAREKET ROTASI</text>
        </svg>
        <div className="text-xs text-slate-500 border-t border-slate-200 pt-2.5">
          Yamuk masalar 60 saniyede 4’lü kümeden U düzenine veya çember tartışma formuna geçer.
        </div>
      </div>
    );
  }

  if (zoneId === 'paylasim') {
    return (
      <div className="relative w-full aspect-[4/3] bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between p-5">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500">
          <span>KESİT 05 · ORTAK ZİHİN & PANO ALANI</span>
          <span className="tabular-nums">ÖLÇEK 1:50</span>
        </div>
        <svg viewBox="0 0 400 240" className="w-full h-auto my-auto" aria-label="Paylaşım bölgesi duvar panosu ve işbirliği masası şeması">
          <defs>
            <pattern id="grid-paylasim" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="400" height="240" fill="url(#grid-paylasim)" rx="8" />
          {/* Wall Idea Board */}
          <rect x="40" y="22" width="320" height="54" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="56" y="34" width="34" height="28" rx="2" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1" />
          <rect x="102" y="34" width="34" height="28" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
          <rect x="148" y="34" width="34" height="28" rx="2" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1" />
          <line x1="205" y1="36" x2="340" y2="36" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="205" y1="48" x2="310" y2="48" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="205" y1="60" x2="280" y2="60" stroke="#CBD5E1" strokeWidth="2" />
          {/* Round Collaboration Table */}
          <circle cx="140" cy="156" r="42" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="140" cy="156" r="14" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="90" cy="136" r="7" fill="#CBD5E1" />
          <circle cx="190" cy="136" r="7" fill="#CBD5E1" />
          <circle cx="96" cy="188" r="7" fill="#CBD5E1" />
          <circle cx="184" cy="188" r="7" fill="#CBD5E1" />
          {/* Stand-up Bistro Table */}
          <rect x="255" y="122" width="90" height="58" rx="29" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <text x="300" y="154" textAnchor="middle" className="fill-slate-700 text-[10px] font-mono">AYAKTA TOPLANTI</text>
          <text x="140" y="218" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">TAKIM MASASI</text>
        </svg>
        <div className="text-xs text-slate-500 border-t border-slate-200 pt-2.5">
          Göz hizasındaki geniş duvar panosu grup içi düşünme adımlarını görünür kılar.
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[4/3] bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between p-5">
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span>KESİT 06 · SAKİN ODAKLANMA NİŞİ</span>
        <span className="tabular-nums">ÖLÇEK 1:50</span>
      </div>
      <svg viewBox="0 0 400 240" className="w-full h-auto my-auto" aria-label="Geliştirme bölgesi sessiz okuma ve bireysel çalışma nişi şeması">
        <defs>
          <pattern id="grid-gelistirme" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill="url(#grid-gelistirme)" rx="8" />
        {/* Acoustic Partition / Bookshelf */}
        <rect x="35" y="32" width="18" height="170" rx="3" fill="#0F766E" />
        <text x="25" y="118" textAnchor="middle" transform="rotate(-90 25 118)" className="fill-slate-600 text-[9px] font-mono">AKUSTİK KİTAPLIK PARAVANI</text>
        {/* Individual Study Carrels */}
        <g transform="translate(85, 42)">
          <rect x="0" y="0" width="90" height="58" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <path d="M 10 12 L 80 12" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="45" cy="40" r="10" fill="#E2E8F0" />
          <text x="45" y="75" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">BİREYSEL MASA 01</text>
        </g>
        <g transform="translate(85, 132)">
          <rect x="0" y="0" width="90" height="58" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <path d="M 10 12 L 80 12" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="45" cy="40" r="10" fill="#E2E8F0" />
          <text x="45" y="75" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">BİREYSEL MASA 02</text>
        </g>
        {/* Quiet Reading Lounge */}
        <g transform="translate(225, 48)">
          <rect x="0" y="0" width="135" height="136" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="44" cy="48" r="22" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="94" cy="94" r="22" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="68" y="154" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">SESSİZ OKUMA MİNDERLERİ</text>
        </g>
      </svg>
      <div className="text-xs text-slate-500 border-t border-slate-200 pt-2.5">
        Kitaplık paravanı sınıfın hareketli alanlarından sesi keserek bireysel derinleşme sağlar.
      </div>
    </div>
  );
};

interface ClassroomFloorplanMapProps {
  activeZoneId: ZoneId;
  onSelectZone: (id: ZoneId) => void;
}

export const ClassroomFloorplanMap: React.FC<ClassroomFloorplanMapProps> = ({
  activeZoneId,
  onSelectZone,
}) => {
  const layoutSlots: { id: ZoneId; x: number; y: number; w: number; h: number }[] = [
    { id: 'arastirma', x: 16, y: 16, w: 175, h: 112 },
    { id: 'uretim', x: 203, y: 16, w: 175, h: 112 },
    { id: 'paylasim', x: 390, y: 16, w: 154, h: 112 },
    { id: 'etkilesim', x: 16, y: 140, w: 195, h: 116 },
    { id: 'sunum', x: 223, y: 140, w: 178, h: 116 },
    { id: 'gelistirme', x: 413, y: 140, w: 131, h: 116 },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-medium text-slate-700">
          Etkileşimli Sınıf Krokisi — İncelemek için bir bölge seçin
        </span>
        <span className="text-xs font-mono text-slate-500 tabular-nums">60 m² Örnek Alan Dağılımı</span>
      </div>
      <svg viewBox="0 0 560 272" className="w-full h-auto" role="img" aria-label="6 öğrenme bölgesinin sınıf içi yerleşim krokisi">
        <rect x="2" y="2" width="556" height="268" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        {/* Window line on top */}
        <line x1="36" y1="2" x2="360" y2="2" stroke="#0284C7" strokeWidth="4" />
        {layoutSlots.map((slot) => {
          const zone = LEARNING_ZONES.find((z) => z.id === slot.id)!;
          const isActive = activeZoneId === slot.id;
          return (
            <g
              key={slot.id}
              onClick={() => onSelectZone(slot.id)}
              className="cursor-pointer group"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectZone(slot.id);
                }
              }}
              aria-label={`${zone.title} bölgesini incele`}
            >
              <rect
                x={slot.x}
                y={slot.y}
                width={slot.w}
                height={slot.h}
                rx="6"
                fill={isActive ? '#0F766E' : '#FFFFFF'}
                stroke={isActive ? '#0F766E' : '#CBD5E1'}
                strokeWidth={isActive ? '2' : '1.2'}
              />
              <text
                x={slot.x + 12}
                y={slot.y + 24}
                className={`text-[11px] font-mono ${isActive ? 'fill-teal-100' : 'fill-slate-400'}`}
              >
                {zone.order} · {zone.recommendedAreaRatio}
              </text>
              <text
                x={slot.x + 12}
                y={slot.y + 46}
                className={`text-[13px] font-semibold ${isActive ? 'fill-white' : 'fill-slate-900'}`}
              >
                {zone.title.replace(' Bölgesi', '')}
              </text>
              <text
                x={slot.x + 12}
                y={slot.y + 66}
                className={`text-[10px] ${isActive ? 'fill-teal-50' : 'fill-slate-500'}`}
              >
                {zone.idealGroupSize}
              </text>
              <line
                x1={slot.x + 12}
                y1={slot.y + 82}
                x2={slot.x + slot.w - 12}
                y2={slot.y + 82}
                stroke={isActive ? 'rgba(255,255,255,0.2)' : '#F1F5F9'}
                strokeWidth="1"
              />
              <text
                x={slot.x + 12}
                y={slot.y + 98}
                className={`text-[10px] ${isActive ? 'fill-teal-100' : 'fill-slate-500'}`}
              >
                {isActive ? 'Seçili Bölge' : 'İncelemek için tıklayın'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
