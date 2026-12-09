import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Plus, Search } from 'lucide-react';
import { LEARNING_ZONES, LessonPlan, ZoneId } from '../data/classroomData';

interface LessonPlansSectionProps {
  plans: LessonPlan[];
  savedPlanIds: string[];
  activeZoneFilter: 'Tümü' | ZoneId;
  onChangeZoneFilter: (zone: 'Tümü' | ZoneId) => void;
  onToggleSave: (planId: string) => void;
  onOpenPlan: (plan: LessonPlan) => void;
  onOpenBuilder: () => void;
}

export const LessonPlansSection: React.FC<LessonPlansSectionProps> = ({
  plans,
  savedPlanIds,
  activeZoneFilter,
  onChangeZoneFilter,
  onToggleSave,
  onOpenPlan,
  onOpenBuilder,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('Tümü');
  const [gradeBandFilter, setGradeBandFilter] = useState('Tümü');
  const [savedOnly, setSavedOnly] = useState(false);

  const subjects = useMemo(() => {
    const set = new Set(plans.map((p) => p.subject));
    return ['Tümü', ...Array.from(set)];
  }, [plans]);

  const gradeBands = [
    'Tümü',
    'İlkokul & 5. Sınıf',
    'Ortaokul (6-8. Sınıf)',
    'Lise (9-12. Sınıf)',
  ];

  const filteredPlans = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return plans.filter((plan) => {
      const matchesSubject = subjectFilter === 'Tümü' || plan.subject === subjectFilter;
      const matchesGrade = gradeBandFilter === 'Tümü' || plan.gradeBand === gradeBandFilter;
      const matchesZone =
        activeZoneFilter === 'Tümü' || plan.zoneIds.includes(activeZoneFilter);
      const matchesSaved = !savedOnly || savedPlanIds.includes(plan.id);
      const matchesSearch =
        !q ||
        plan.title.toLowerCase().includes(q) ||
        plan.subject.toLowerCase().includes(q) ||
        plan.summary.toLowerCase().includes(q) ||
        plan.method.toLowerCase().includes(q);
      return matchesSubject && matchesGrade && matchesZone && matchesSaved && matchesSearch;
    });
  }, [
    plans,
    searchQuery,
    subjectFilter,
    gradeBandFilter,
    activeZoneFilter,
    savedOnly,
    savedPlanIds,
  ]);

  const getZoneTitle = (id: ZoneId) =>
    LEARNING_ZONES.find((z) => z.id === id)?.title.replace(' Bölgesi', '') ?? id;

  const resetFilters = () => {
    setSearchQuery('');
    setSubjectFilter('Tümü');
    setGradeBandFilter('Tümü');
    onChangeZoneFilter('Tümü');
    setSavedOnly(false);
  };

  return (
    <section id="ders-planlari" className="py-16 lg:py-20 bg-white no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Primary Builder Trigger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-teal-700">
              Bölüm 04 · Öğretmenler İçin Örnek Ders Planları
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 [text-wrap:balance]">
              Dakika dakika uygulanabilir örnek ders planları
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Kazanımlar, malzeme listesi, sınıf bölgelerine göre zaman akışı ve değerlendirme
              rubriği içeren hazır planları inceleyin, yer imine ekleyin veya yazdırın.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBuilder}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Ders Planı Ekle</span>
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-8 p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Konu, branş veya yöntem ara (ör. podcast, güneş)..."
                aria-label="Ders planı ara"
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>

            {/* Subject Select */}
            <div className="md:col-span-3">
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                aria-label="Branşa göre filtrele"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-700"
              >
                {subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub === 'Tümü' ? 'Tüm Branşlar' : sub}
                  </option>
                ))}
              </select>
            </div>

            {/* Grade Band Select */}
            <div className="md:col-span-2">
              <select
                value={gradeBandFilter}
                onChange={(e) => setGradeBandFilter(e.target.value)}
                aria-label="Kademeye göre filtrele"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-700"
              >
                {gradeBands.map((band) => (
                  <option key={band} value={band}>
                    {band === 'Tümü' ? 'Tüm Kademeler' : band}
                  </option>
                ))}
              </select>
            </div>

            {/* Saved Toggle */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`w-full h-full px-3.5 py-2.5 text-sm font-medium rounded-lg border inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                  savedOnly
                    ? 'bg-teal-700 border-teal-700 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${savedOnly ? 'fill-white' : ''}`} />
                <span className="tabular-nums">Kayıtlı ({savedPlanIds.length})</span>
              </button>
            </div>
          </div>

          {/* Zone Quick Filter Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-slate-500 mr-1">Öğrenme Bölgesi:</span>
              <button
                type="button"
                onClick={() => onChangeZoneFilter('Tümü')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeZoneFilter === 'Tümü'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                Tümü
              </button>
              {LEARNING_ZONES.map((z) => {
                const active = activeZoneFilter === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => onChangeZoneFilter(z.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    {z.title.replace(' Bölgesi', '')}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {filteredPlans.length} / {plans.length} ders planı gösteriliyor
            </span>
          </div>
        </div>

        {/* Lesson Plans List / Grid */}
        {filteredPlans.length === 0 ? (
          <div className="mt-10 border border-slate-200 rounded-xl p-10 text-center bg-[#F8FAFC]">
            <p className="font-display text-lg font-medium text-slate-900">
              {savedOnly && savedPlanIds.length === 0
                ? 'Henüz kaydettiğiniz bir ders planı bulunmuyor.'
                : 'Seçili filtrelere uygun ders planı bulunamadı.'}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {savedOnly && savedPlanIds.length === 0
                ? 'Kartların üzerindeki yer imi simgesine tıklayarak kendi ders planı listenizi oluşturabilirsiniz.'
                : 'Arama sözcüğünü değiştirin veya filtreleri sıfırlayın.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
            >
              Tüm Planları Göster
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlans.map((plan) => {
              const isSaved = savedPlanIds.includes(plan.id);
              return (
                <article
                  key={plan.id}
                  className="bg-white border border-slate-200 rounded-xl flex flex-col justify-between transition-colors hover:border-teal-700/50"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span className="font-mono font-medium text-teal-700 tabular-nums">
                          {plan.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-700">{plan.subject}</span>
                        <span aria-hidden="true">·</span>
                        <span>{plan.gradeLevel}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleSave(plan.id)}
                        className="p-1.5 text-slate-400 hover:text-teal-700 rounded-md transition-colors shrink-0 cursor-pointer"
                        aria-label={isSaved ? 'Kaydı kaldır' : 'Planı kaydet'}
                        title={isSaved ? 'Kaydedilenlerden çıkar' : 'Planı kaydet'}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? 'fill-teal-700 text-teal-700' : ''}`}
                        />
                      </button>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-slate-900 leading-snug">
                      {plan.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {plan.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                      <div>
                        <span className="font-medium text-slate-700">Yöntem: </span>
                        <span>{plan.method}</span>
                      </div>
                      <div>
                        <span className="font-medium text-slate-700">Bölgeler: </span>
                        <span>{plan.zoneIds.map(getZoneTitle).join(' · ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 rounded-b-xl flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-slate-600 tabular-nums">
                      {plan.durationMin} dakika · {plan.timeline.length} aşama
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenPlan(plan)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Planı Aç</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
