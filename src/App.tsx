import { useEffect, useState } from 'react';
import { LESSON_PLANS, LessonPlan, ZoneId } from './data/classroomData';
import {
  HeroSection,
  LearningZonesSection,
  TopNavBar,
  TransformationSection,
} from './components/HeroAndZonesSection';
import { PracticesSection } from './components/PracticesSection';
import { LessonPlansSection } from './components/LessonPlansSection';
import {
  LessonPlanBuilderModal,
  LessonPlanDetailModal,
} from './components/LessonPlanModals';

const SAVED_PLANS_STORAGE_KEY = 'atolye_sinif_saved_plans_v1';
const CUSTOM_PLANS_STORAGE_KEY = 'atolye_sinif_custom_plans_v1';

export default function App() {
  const [customPlans, setCustomPlans] = useState<LessonPlan[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_PLANS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as LessonPlan[]) : [];
    } catch {
      return [];
    }
  });

  const [savedPlanIds, setSavedPlanIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_PLANS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeZoneFilter, setActiveZoneFilter] = useState<'Tümü' | ZoneId>('Tümü');
  const [selectedPlan, setSelectedPlan] = useState<LessonPlan | null>(null);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_PLANS_STORAGE_KEY, JSON.stringify(savedPlanIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedPlanIds]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PLANS_STORAGE_KEY, JSON.stringify(customPlans));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPlans]);

  const allPlans = [...customPlans, ...LESSON_PLANS];

  const handleToggleSave = (planId: string) => {
    setSavedPlanIds((prev) =>
      prev.includes(planId) ? prev.filter((id) => id !== planId) : [...prev, planId]
    );
  };

  const handleSelectZoneForPlans = (zoneId: ZoneId) => {
    setActiveZoneFilter(zoneId);
    const el = document.getElementById('ders-planlari');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCreateCustomPlan = (newPlan: LessonPlan) => {
    setCustomPlans((prev) => [newPlan, ...prev]);
    setSavedPlanIds((prev) => [newPlan.id, ...prev]);
    setSelectedPlan(newPlan);
  };

  const handleDeleteCustomPlan = (planId: string) => {
    setCustomPlans((prev) => prev.filter((p) => p.id !== planId));
    setSavedPlanIds((prev) => prev.filter((id) => id !== planId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopNavBar
        onOpenBuilder={() => setIsBuilderOpen(true)}
        savedCount={savedPlanIds.length}
      />

      <main className="flex-1">
        <HeroSection totalPlansCount={allPlans.length} />

        <LearningZonesSection onSelectZoneForPlans={handleSelectZoneForPlans} />

        <TransformationSection />

        <PracticesSection onSelectZoneForPlans={handleSelectZoneForPlans} />

        <LessonPlansSection
          plans={allPlans}
          savedPlanIds={savedPlanIds}
          activeZoneFilter={activeZoneFilter}
          onChangeZoneFilter={setActiveZoneFilter}
          onToggleSave={handleToggleSave}
          onOpenPlan={(plan) => setSelectedPlan(plan)}
          onOpenBuilder={() => setIsBuilderOpen(true)}
        />
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-white">Atölye Sınıf</p>
            <p className="mt-1 text-sm text-slate-400 max-w-md">
              Öğretmenler için yenilikçi öğrenme ortamları, sınıf içi uygulamalar ve hazır ders
              planları rehberi.
            </p>
          </div>
          <nav aria-label="Alt menü" className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#ogrenme-bolgeleri" className="hover:text-white transition-colors">
              Öğrenme Bölgeleri
            </a>
            <a href="#sinif-donusumu" className="hover:text-white transition-colors">
              Sınıf Dönüşümü
            </a>
            <a href="#uygulamalar" className="hover:text-white transition-colors">
              Uygulamalar
            </a>
            <a href="#ders-planlari" className="hover:text-white transition-colors">
              Ders Planları
            </a>
            <button
              type="button"
              onClick={() => setIsBuilderOpen(true)}
              className="text-teal-300 hover:text-teal-200 font-medium transition-colors cursor-pointer"
            >
              Yeni Plan Oluştur
            </button>
          </nav>
        </div>
      </footer>

      {selectedPlan && (
        <LessonPlanDetailModal
          plan={selectedPlan}
          isSaved={savedPlanIds.includes(selectedPlan.id)}
          onToggleSave={handleToggleSave}
          onDeleteCustom={handleDeleteCustomPlan}
          onClose={() => setSelectedPlan(null)}
        />
      )}

      {isBuilderOpen && (
        <LessonPlanBuilderModal
          onCreatePlan={handleCreateCustomPlan}
          onClose={() => setIsBuilderOpen(false)}
        />
      )}
    </div>
  );
}
