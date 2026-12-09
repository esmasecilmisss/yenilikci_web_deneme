import React, { useState } from 'react';
import { ArrowRight, Check, Layers, Menu, X } from 'lucide-react';
import {
  HERO_IMAGE,
  LEARNING_ZONES,
  PEDAGOGICAL_SHIFTS,
  TRANSFORMATION_SCENARIOS,
  ZoneId,
} from '../data/classroomData';
import { ClassroomFloorplanMap, ZoneBlueprintDiagram } from './ZoneBlueprintDiagram';

interface TopNavBarProps {
  onOpenBuilder: () => void;
  savedCount: number;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ onOpenBuilder, savedCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
        >
          Atölye Sınıf
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Ana menü" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a
            href="#ogrenme-bolgeleri"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Öğrenme Bölgeleri
          </a>
          <a
            href="#sinif-donusumu"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Sınıf Dönüşümü
          </a>
          <a
            href="#uygulamalar"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Uygulamalar
          </a>
          <a
            href="#ders-planlari"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ders Planları{savedCount > 0 ? ` (${savedCount})` : ''}
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBuilder}
            className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Plan Oluştur
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-2">
          <a
            href="#ogrenme-bolgeleri"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            Öğrenme Bölgeleri
          </a>
          <a
            href="#sinif-donusumu"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            Sınıf Dönüşümü
          </a>
          <a
            href="#uygulamalar"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            Uygulamalar
          </a>
          <a
            href="#ders-planlari"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            Ders Planları{savedCount > 0 ? ` (${savedCount})` : ''}
          </a>
        </div>
      )}
    </header>
  );
};

interface HeroSectionProps {
  totalPlansCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ totalPlansCount }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-teal-700 mb-3">
              Öğretmenler İçin Yenilikçi Öğrenme Rehberi
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.15] tracking-tight text-slate-900 [text-wrap:balance] max-w-xl">
              Sıraları değil, öğrenme deneyimini yeniden tasarlayın.
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-xl">
              Yenilikçi sınıfların 6 temel öğrenme bölgesini tanıyın; kendi sınıf ortamınızda hemen
              uygulayabileceğiniz aktif öğrenme yöntemlerini keşfedin ve müfredat uyumlu,
              dakikası dakikasına planlanmış ders planlarını indirin.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ders-planlari"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Örnek Ders Planlarını İncele</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#ogrenme-bolgeleri"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>6 Öğrenme Bölgesini Tanı</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                {!imgError ? (
                  <img
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-teal-50">
                    <Layers className="w-10 h-10 text-teal-700 mb-3" />
                    <p className="font-display text-lg font-medium text-slate-800">
                      Yenilikçi Sınıf Ortamı Modeli
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-500">
                {HERO_IMAGE.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Context Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">06 Bölge</p>
            <p className="mt-1 text-sm text-slate-600">Araştırma, üretim, sunum ve etkileşim alanları</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">06 Yöntem</p>
            <p className="mt-1 text-sm text-slate-600">Tasarım odaklı düşünmeden istasyon rotasyonuna</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">
              {String(totalPlansCount).padStart(2, '0')} Plan
            </p>
            <p className="mt-1 text-sm text-slate-600">İlkokul, ortaokul ve lise düzeyinde hazır akış</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">40–120 dk</p>
            <p className="mt-1 text-sm text-slate-600">Yazdırılabilir rubrik ve dakika planlı föyler</p>
          </div>
        </div>
      </div>
    </section>
  );
};

interface LearningZonesSectionProps {
  onSelectZoneForPlans: (zoneId: ZoneId) => void;
}

export const LearningZonesSection: React.FC<LearningZonesSectionProps> = ({
  onSelectZoneForPlans,
}) => {
  const [activeZoneId, setActiveZoneId] = useState<ZoneId>('arastirma');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activeZone = LEARNING_ZONES.find((z) => z.id === activeZoneId) ?? LEARNING_ZONES[0];

  return (
    <section id="ogrenme-bolgeleri" className="py-16 lg:py-20 border-b border-slate-200 bg-[#F8FAFC] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider uppercase text-teal-700">
            Bölüm 01 · Yenilikçi Sınıfın Anatomisi
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 [text-wrap:balance]">
            Yenilikçi bir sınıfı oluşturan 6 öğrenme bölgesi
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Future Classroom Lab (FCL) yaklaşımından uyarlanan yenilikçi sınıflar, tek tip sıra
            düzenini kaldırarak farklı pedagojik amaçlara hizmet eden altı esnek öğrenme bölgesine
            ayrılır.
          </p>
        </div>

        {/* Interactive Zone Selector Tabs */}
        <div
          role="tablist"
          aria-label="Öğrenme bölgeleri"
          className="mt-8 flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-xl w-fit"
        >
          {LEARNING_ZONES.map((zone) => {
            const selected = zone.id === activeZoneId;
            return (
              <button
                key={zone.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveZoneId(zone.id)}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="font-mono text-xs text-teal-700 mr-1.5 tabular-nums">
                  {zone.order}.
                </span>
                {zone.title.replace(' Bölgesi', '')}
              </button>
            );
          })}
        </div>

        {/* Active Zone Spotlight + Interactive Classroom Map */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Visual + Floorplan */}
          <div className="lg:col-span-5 space-y-6">
            {activeZone.image && !imgErrors[activeZone.id] ? (
              <figure>
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={activeZone.image}
                    alt={activeZone.imageAlt || activeZone.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [activeZone.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-slate-500">
                  {activeZone.diagramFocus}
                </figcaption>
              </figure>
            ) : (
              <ZoneBlueprintDiagram zoneId={activeZone.id} />
            )}

            <ClassroomFloorplanMap
              activeZoneId={activeZoneId}
              onSelectZone={setActiveZoneId}
            />
          </div>

          {/* Right: Pedagogical & Spatial Details */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-medium text-teal-700 tabular-nums">
                Bölge {activeZone.order}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeZone.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Önerilen alan: {activeZone.recommendedAreaRatio}</span>
              <span aria-hidden="true">·</span>
              <span>Grup boyutu: {activeZone.idealGroupSize}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-slate-900">
              {activeZone.title}
            </h3>
            <p className="mt-2 text-base font-medium text-teal-800">{activeZone.tagline}</p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {activeZone.description}
            </p>

            {/* Roles Comparison */}
            <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Öğretmenin Rolü
                </h4>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {activeZone.teacherRole}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Öğrencinin Rolü
                </h4>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {activeZone.studentRole}
                </p>
              </div>
            </div>

            {/* Spatial Setup & Equipment */}
            <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Fiziksel Yerleşim İlkeleri
                </h4>
                <ul className="space-y-2.5">
                  {activeZone.spatialSetup.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Önerilen Araç ve Donanım
                </h4>
                <ul className="space-y-2.5">
                  {activeZone.equipment.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="font-mono text-xs text-slate-400 mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                Bu bölgede uygulanabilecek hazır ders planlarını doğrudan filtreleyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => onSelectZoneForPlans(activeZone.id)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Bu Bölgeye Uygun Ders Planlarını Gör</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const TransformationSection: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<'baslangic' | 'hibrit' | 'tam-donanimli'>('baslangic');
  const activeScenario =
    TRANSFORMATION_SCENARIOS.find((s) => s.id === scenarioId) ?? TRANSFORMATION_SCENARIOS[0];

  return (
    <section id="sinif-donusumu" className="py-16 lg:py-20 bg-white border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Pedagogical Shift Table */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider uppercase text-teal-700">
              Bölüm 02 · Pedagojik Dönüşüm
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-slate-900 [text-wrap:balance]">
              Geleneksel sınıftan yenilikçi öğrenme ortamına geçiş
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Yenilikçi sınıf yalnızca yeni mobilya veya pahalı cihazlar demek değildir; dersin
              merkezine öğrencinin üretimini ve aktif sorgulamasını koyan bir yaklaşım değişimidir.
            </p>

            <div className="mt-8 border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Boyut</th>
                    <th className="py-3.5 px-4">Geleneksel Düzen</th>
                    <th className="py-3.5 px-4 text-teal-800">Yenilikçi Sınıf</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {PEDAGOGICAL_SHIFTS.map((shift) => (
                    <tr key={shift.id} className="align-top hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">
                        {shift.dimension}
                      </td>
                      <td className="py-4 px-4 text-slate-500 leading-relaxed">
                        {shift.traditional}
                      </td>
                      <td className="py-4 px-4 text-slate-800 leading-relaxed">
                        <p className="font-medium text-slate-900">{shift.innovative}</p>
                        <p className="mt-1 text-xs text-teal-700">{shift.classroomImpact}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Practical Transformation Scenarios */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              Kendi Sınıfınızı Nasıl Dönüştürebilirsiniz?
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Okulunuzun mevcut imkânlarına göre bir hazırlık düzeyi seçin:
            </p>

            <div className="mt-4 flex flex-col gap-1.5 p-1 bg-slate-200/70 rounded-lg">
              {TRANSFORMATION_SCENARIOS.map((sc) => {
                const isSelected = sc.id === scenarioId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioId(sc.id)}
                    className={`w-full text-left px-3.5 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <p className="text-xs font-mono text-teal-700">{activeScenario.budgetNote}</p>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                {activeScenario.summary}
              </p>

              {/* Proportional Space Distribution Bars */}
              <div className="mt-5 pt-5 border-t border-slate-200 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Önerilen Alan Kullanımı
                </p>
                {activeScenario.zoneDistribution.map((item) => (
                  <div key={item.zone}>
                    <div className="flex justify-between text-xs text-slate-700 mb-1">
                      <span>{item.zone}</span>
                      <span className="font-mono tabular-nums">%{item.ratio}</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-700 rounded-full transition-all duration-300"
                        style={{ width: `${item.ratio}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                  İlk Uygulama Adımları
                </p>
                <ul className="space-y-2">
                  {activeScenario.layoutNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
