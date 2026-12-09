import React, { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  CLASSROOM_PRACTICES,
  ClassroomPractice,
  LEARNING_ZONES,
  ResourceLevel,
  ZoneId,
} from '../data/classroomData';

interface PracticesSectionProps {
  onSelectZoneForPlans: (zoneId: ZoneId) => void;
}

export const PracticesSection: React.FC<PracticesSectionProps> = ({ onSelectZoneForPlans }) => {
  const [resourceFilter, setResourceFilter] = useState<'Tümü' | ResourceLevel>('Tümü');
  const [zoneFilter, setZoneFilter] = useState<'Tümü' | ZoneId>('Tümü');
  const [selectedPractice, setSelectedPractice] = useState<ClassroomPractice | null>(null);
  const [imgError, setImgError] = useState(false);

  const filteredPractices = CLASSROOM_PRACTICES.filter((practice) => {
    const matchesResource =
      resourceFilter === 'Tümü' || practice.resourceLevel === resourceFilter;
    const matchesZone =
      zoneFilter === 'Tümü' || practice.zoneIds.includes(zoneFilter);
    return matchesResource && matchesZone;
  });

  const getZoneTitle = (id: ZoneId) =>
    LEARNING_ZONES.find((z) => z.id === id)?.title.replace(' Bölgesi', '') ?? id;

  const resourceLevels: ('Tümü' | ResourceLevel)[] = [
    'Tümü',
    'Düşük Maliyetli',
    'Dijital Destekli',
    'Atölye Donanımlı',
  ];

  return (
    <section id="uygulamalar" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-teal-700">
              Bölüm 03 · Sınıfta Yapılabilecek Uygulamalar
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 [text-wrap:balance]">
              Yenilikçi sınıflarda uygulanabilir aktif öğrenme yöntemleri
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Herhangi bir branşta hemen uygulanabilecek yöntemleri donanım düzeyine ve öğrenme
              bölgesine göre filtreleyin; adım adım uygulama kılavuzunu inceleyin.
            </p>
          </div>

          {/* Resource Level Segmented Control */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
            {resourceLevels.map((level) => {
              const active = resourceFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setResourceFilter(level)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Zone Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          <span className="text-xs font-medium text-slate-500 mr-1">Bölgeye göre süz:</span>
          <button
            type="button"
            onClick={() => setZoneFilter('Tümü')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              zoneFilter === 'Tümü'
                ? 'bg-teal-700 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
            }`}
          >
            Tüm Bölgeler
          </button>
          {LEARNING_ZONES.map((z) => {
            const active = zoneFilter === z.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => setZoneFilter(z.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-teal-700 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {z.title.replace(' Bölgesi', '')}
              </button>
            );
          })}
        </div>

        {/* Practices Grid */}
        {filteredPractices.length === 0 ? (
          <div className="mt-10 bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="font-display text-lg font-medium text-slate-900">
              Seçili ölçütlere uygun uygulama bulunamadı.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Filtreleri sıfırlayarak tüm sınıf içi uygulamaları görüntüleyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setResourceFilter('Tümü');
                setZoneFilter('Tümü');
              }}
              className="mt-4 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPractices.map((practice, index) => {
              const isFeatured = index === 0 && practice.image && !imgError;
              return (
                <article
                  key={practice.id}
                  className={`bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300 ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    {isFeatured && practice.image && (
                      <div className="aspect-[16/8] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                        <img
                          src={practice.image}
                          alt={practice.imageAlt || practice.title}
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-teal-700">{practice.methodCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span>{practice.resourceLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{practice.duration}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold text-slate-900 leading-snug">
                        {practice.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {practice.summary}
                      </p>

                      <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">Kullanılan Bölgeler: </span>
                        <span>{practice.zoneIds.map(getZoneTitle).join(' · ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-200 flex items-center justify-between gap-4">
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {practice.gradeRange}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPractice(practice)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Uygulama Adımlarını Aç</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Practice Implementation Detail Modal */}
      {selectedPractice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="practice-modal-title"
          onClick={() => setSelectedPractice(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-teal-700">{selectedPractice.methodCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPractice.resourceLevel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedPractice.duration}</span>
                </div>
                <h3
                  id="practice-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-slate-900"
                >
                  {selectedPractice.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPractice(null)}
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                aria-label="Pencereyi kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {selectedPractice.summary}
            </p>

            {/* Preparation */}
            <div className="mt-6 pt-5 border-t border-slate-200">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Ders Öncesi Hazırlık
              </h4>
              <ul className="space-y-2">
                {selectedPractice.preparation.map((prep) => (
                  <li key={prep} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>{prep}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Execution Steps */}
            <div className="mt-6 pt-5 border-t border-slate-200">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Sınıf İçi Uygulama Akışı
              </h4>
              <div className="space-y-3">
                {selectedPractice.executionSteps.map((step) => (
                  <div
                    key={step.stepTitle}
                    className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-lg"
                  >
                    <p className="text-sm font-semibold text-slate-900">{step.stepTitle}</p>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Teacher Tips & Tools */}
            <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Öğretmen İpuçları
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {selectedPractice.teacherTips.map((tip) => (
                    <li key={tip}>— {tip}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Gerekli Araçlar
                </h4>
                <p className="text-sm text-slate-700">
                  {selectedPractice.tools.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const primaryZone = selectedPractice.zoneIds[0];
                  setSelectedPractice(null);
                  onSelectZoneForPlans(primaryZone);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>İlgili Ders Planlarına Git</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedPractice(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
