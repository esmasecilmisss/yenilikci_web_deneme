import React, { useState } from 'react';
import { Bookmark, Check, Plus, Printer, Trash2, X } from 'lucide-react';
import {
  LEARNING_ZONES,
  LessonPlan,
  LessonTimelineStep,
  ZoneId,
} from '../data/classroomData';

interface LessonPlanDetailModalProps {
  plan: LessonPlan;
  isSaved: boolean;
  onToggleSave: (planId: string) => void;
  onDeleteCustom?: (planId: string) => void;
  onClose: () => void;
}

export const LessonPlanDetailModal: React.FC<LessonPlanDetailModalProps> = ({
  plan,
  isSaved,
  onToggleSave,
  onDeleteCustom,
  onClose,
}) => {
  const [checkedMaterials, setCheckedMaterials] = useState<Record<string, boolean>>({});

  const toggleMaterial = (mat: string) => {
    setCheckedMaterials((prev) => ({ ...prev, [mat]: !prev[mat] }));
  };

  const getZoneTitle = (id: ZoneId) =>
    LEARNING_ZONES.find((z) => z.id === id)?.title ?? id;

  const totalMinutes = plan.timeline.reduce((acc, step) => acc + step.durationMin, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-900/55 backdrop-blur-[2px] print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-plan-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 sm:rounded-xl max-w-4xl w-full h-full sm:h-auto sm:max-h-[92vh] overflow-y-auto shadow-2xl print-only-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-medium text-teal-700 tabular-nums">{plan.code}</span>
            <span aria-hidden="true">·</span>
            <span>{plan.subject}</span>
            <span aria-hidden="true">·</span>
            <span>{plan.gradeLevel}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(plan.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-teal-50 border-teal-200 text-teal-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-teal-700 text-teal-700' : ''}`} />
              <span>{isSaved ? 'Kaydedildi' : 'Planı Kaydet'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Yazdır / PDF</span>
            </button>

            {plan.isCustom && onDeleteCustom && (
              <button
                type="button"
                onClick={() => {
                  onDeleteCustom(plan.id);
                  onClose();
                }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                aria-label="Özel planı sil"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Ders planını kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Header Metadata */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-mono text-teal-700">{plan.code}</span>
              <span aria-hidden="true">·</span>
              <span>{plan.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{plan.gradeLevel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{plan.durationMin} dakika</span>
              <span aria-hidden="true">·</span>
              <span>{plan.method}</span>
            </div>
            <h2
              id="lesson-plan-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight"
            >
              {plan.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {plan.summary}
            </p>
            <div className="mt-4 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Kullanılan Öğrenme Bölgeleri: </span>
              <span>{plan.zoneIds.map(getZoneTitle).join(' · ')}</span>
            </div>
          </div>

          {/* Objectives & Interactive Materials Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Ders Kazanımları ve Hedefler
              </h3>
              <ul className="space-y-2.5">
                {plan.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="font-mono text-xs text-teal-700 mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Hazırlık ve Araç-Gereç Listesi
              </h3>
              <ul className="space-y-2">
                {plan.materials.map((mat) => {
                  const checked = !!checkedMaterials[mat];
                  return (
                    <li key={mat}>
                      <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleMaterial(mat)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700 no-print"
                        />
                        <span className={checked ? 'line-through text-slate-400' : ''}>
                          {mat}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Minute-by-Minute Timeline */}
          <div className="pt-6 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Dakika Dakika Ders Akışı
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Toplam {totalMinutes} dk · {plan.timeline.length} aşama
              </span>
            </div>

            {/* Proportional Time Distribution Strip */}
            {totalMinutes > 0 && (
              <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-slate-100 mb-5 gap-0.5">
                {plan.timeline.map((step, i) => {
                  const pct = (step.durationMin / totalMinutes) * 100;
                  const shades = ['bg-teal-800', 'bg-teal-600', 'bg-slate-700', 'bg-teal-500'];
                  return (
                    <div
                      key={`${step.phase}-${i}`}
                      style={{ width: `${pct}%` }}
                      className={`${shades[i % shades.length]} h-full`}
                      title={`${step.phase}: ${step.durationMin} dk`}
                    />
                  );
                })}
              </div>
            )}

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Süre / Bölge</th>
                    <th className="py-3 px-4">Aşama</th>
                    <th className="py-3 px-4">Öğretmen Rehberliği</th>
                    <th className="py-3 px-4">Öğrenci Etkinliği</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {plan.timeline.map((step, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="font-mono font-medium text-slate-900 tabular-nums block">
                          {step.durationMin} dk
                        </span>
                        <span className="text-xs text-teal-700">
                          {getZoneTitle(step.zoneId).replace(' Bölgesi', '')}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-900">{step.phase}</td>
                      <td className="py-3.5 px-4 text-slate-600 leading-relaxed">
                        {step.teacherAction}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 leading-relaxed">
                        {step.studentAction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Assessment Rubric */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Süreç Odaklı Değerlendirme Rubriği
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Ölçüt</th>
                    <th className="py-3 px-4">Geliştirilmeli</th>
                    <th className="py-3 px-4">Yeterli</th>
                    <th className="py-3 px-4 text-teal-800">İleri Düzey</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {plan.rubric.map((row, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="py-3.5 px-4 font-semibold text-slate-900">{row.criterion}</td>
                      <td className="py-3.5 px-4 text-slate-500">{row.developing}</td>
                      <td className="py-3.5 px-4 text-slate-700">{row.proficient}</td>
                      <td className="py-3.5 px-4 text-slate-900 font-medium">{row.exemplary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Differentiation Note */}
          <div className="p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Farklılaştırma ve Kapsayıcılık Notu
            </h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">{plan.differentiation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface LessonPlanBuilderModalProps {
  onCreatePlan: (plan: LessonPlan) => void;
  onClose: () => void;
}

export const LessonPlanBuilderModal: React.FC<LessonPlanBuilderModalProps> = ({
  onCreatePlan,
  onClose,
}) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Fen Bilimleri');
  const [gradeLevel, setGradeLevel] = useState('6. Sınıf');
  const [gradeBand, setGradeBand] = useState<LessonPlan['gradeBand']>('Ortaokul (6-8. Sınıf)');
  const [method, setMethod] = useState('İstasyon Tekniği & Aktif Öğrenme');
  const [summary, setSummary] = useState('');
  const [selectedZones, setSelectedZones] = useState<ZoneId[]>(['arastirma', 'uretim', 'sunum']);
  const [objectivesText, setObjectivesText] = useState(
    'Öğrenciler gerçek bir problemi gözlemleyerek çözüm önerisi geliştirir.\nGrup çalışmasıyla somut bir ürün veya sunum hazırlar.'
  );
  const [materialsText, setMaterialsText] = useState(
    'Büyük tasarım kâğıdı ve renkli kalemler\nPaylaşımlı tablet veya ölçüm araçları\nKarton ve temel kırtasiye malzemeleri'
  );
  const [steps, setSteps] = useState<LessonTimelineStep[]>([
    {
      phase: 'Giriş & Merak Uyandırma',
      durationMin: 15,
      zoneId: 'etkilesim',
      teacherAction: 'Konuyla ilgili günlük yaşam sorusunu sınıfa yöneltir.',
      studentAction: 'Ön bilgilerini paylaşır ve grup sorusunu belirler.',
    },
    {
      phase: 'Araştırma & Üretim',
      durationMin: 45,
      zoneId: 'uretim',
      teacherAction: 'Gruplara rehberlik eder ve süreç geri bildirimi verir.',
      studentAction: 'Veri toplar ve çözüm modelini oluşturur.',
    },
    {
      phase: 'Sunum & Değerlendirme',
      durationMin: 20,
      zoneId: 'sunum',
      teacherAction: 'Akran değerlendirme ölçütlerini yönetir.',
      studentAction: 'Çalışmasını sınıfa sunar ve soruları yanıtlar.',
    },
  ]);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleZone = (id: ZoneId) => {
    setSelectedZones((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((z) => z !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const updateStep = (index: number, field: keyof LessonTimelineStep, value: string | number) => {
    setSteps((prev) =>
      prev.map((step, i) => (i === index ? { ...step, [field]: value } : step))
    );
  };

  const addStep = () => {
    setSteps((prev) => [
      ...prev,
      {
        phase: 'Yeni Aşama',
        durationMin: 15,
        zoneId: selectedZones[0] ?? 'etkilesim',
        teacherAction: 'Öğretmen yönlendirmesi',
        studentAction: 'Öğrenci etkinliği',
      },
    ]);
  };

  const removeStep = (index: number) => {
    if (steps.length <= 1) return;
    setSteps((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Lütfen ders planı için bir başlık girin.');
      return;
    }

    const totalDuration = steps.reduce((acc, s) => acc + Number(s.durationMin || 0), 0);
    const objectives = objectivesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const materials = materialsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newPlan: LessonPlan = {
      id: `custom-${Date.now()}`,
      code: `OZL-${String(Math.floor(100 + Math.random() * 899))}`,
      title: title.trim(),
      subject,
      gradeLevel,
      gradeBand,
      durationMin: totalDuration || 40,
      zoneIds: selectedZones,
      method,
      summary:
        summary.trim() ||
        `${subject} dersi kapsamında ${selectedZones.length} öğrenme bölgesini birleştiren uygulamalı ders planı.`,
      objectives:
        objectives.length > 0
          ? objectives
          : ['Öğrenciler işbirliği içinde aktif üretim ve sunum yapar.'],
      materials: materials.length > 0 ? materials : ['Temel sınıf kırtasiye araçları'],
      timeline: steps,
      rubric: [
        {
          criterion: 'Süreç Katılımı ve İşbirliği',
          developing: 'Grup görevlerinde yönlendirmeye ihtiyaç duyar.',
          proficient: 'Üstlendiği rolü zamanında ve düzenli tamamlar.',
          exemplary: 'Takım arkadaşlarını destekler ve özgün katkı sunar.',
        },
        {
          criterion: 'Ürün ve Kavram Aktarımı',
          developing: 'Temel kavramları kısmen yansıtır.',
          proficient: 'Kazanımla uyumlu ve anlaşılır ürün ortaya koyar.',
          exemplary: 'Kavramları yaratıcı ve kanıta dayalı biçimde sunar.',
        },
      ],
      differentiation:
        'Öğrenme hızına göre görsel destek kartları ve ek derinleşme soruları sınıfın Geliştirme köşesinde hazır bulundurulur.',
      isCustom: true,
    };

    onCreatePlan(newPlan);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="builder-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 id="builder-title" className="font-display text-xl font-semibold text-slate-900">
              Kendi Yenilikçi Ders Planını Oluştur
            </h2>
            <p className="text-xs text-slate-500">
              Oluşturduğunuz plan tarayıcınıza kaydedilir ve doğrudan yazdırılabilir.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="plan-title" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Ders Planı Başlığı
              </label>
              <input
                id="plan-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="Örn: Okul Bahçesinde Biyoçeşitlilik Haritalama"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>

            <div>
              <label htmlFor="plan-subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Ders / Branş
              </label>
              <select
                id="plan-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-teal-700"
              >
                <option>Fen Bilimleri</option>
                <option>Matematik</option>
                <option>Türkçe</option>
                <option>Sosyal Bilgiler</option>
                <option>Bilişim Teknolojileri</option>
                <option>İngilizce</option>
                <option>Görsel Sanatlar</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="plan-grade" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Sınıf
                </label>
                <input
                  id="plan-grade"
                  type="text"
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value)}
                  placeholder="6. Sınıf"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
                />
              </div>
              <div>
                <label htmlFor="plan-band" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Kademe
                </label>
                <select
                  id="plan-band"
                  value={gradeBand}
                  onChange={(e) => setGradeBand(e.target.value as LessonPlan['gradeBand'])}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-teal-700"
                >
                  <option value="İlkokul & 5. Sınıf">İlkokul & 5. Sınıf</option>
                  <option value="Ortaokul (6-8. Sınıf)">Ortaokul (6-8)</option>
                  <option value="Lise (9-12. Sınıf)">Lise (9-12)</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="plan-method" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Uygulama Yöntemi
              </label>
              <input
                id="plan-method"
                type="text"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="plan-summary" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Kısa Ders Özeti
              </label>
              <textarea
                id="plan-summary"
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Öğrencilerin bu derste neyi araştırıp üreteceğini 1–2 cümleyle açıklayın."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          {/* Learning Zones Selection */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-2">
              Kullanılacak Öğrenme Bölgeleri
            </span>
            <div className="flex flex-wrap gap-2">
              {LEARNING_ZONES.map((z) => {
                const active = selectedZones.includes(z.id);
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => toggleZone(z.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    <span>{z.title.replace(' Bölgesi', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Objectives & Materials */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="plan-obj" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Kazanımlar (Her satıra bir madde)
              </label>
              <textarea
                id="plan-obj"
                rows={3}
                value={objectivesText}
                onChange={(e) => setObjectivesText(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>
            <div>
              <label htmlFor="plan-mat" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Araç-Gereçler (Her satıra bir madde)
              </label>
              <textarea
                id="plan-mat"
                rows={3}
                value={materialsText}
                onChange={(e) => setMaterialsText(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          {/* Timeline Steps */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold text-slate-700">Ders Akışı Aşamaları</span>
              <button
                type="button"
                onClick={addStep}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Aşama Ekle</span>
              </button>
            </div>
            <div className="space-y-3">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#F8FAFC] border border-slate-200 rounded-lg grid grid-cols-1 sm:grid-cols-12 gap-3"
                >
                  <div className="sm:col-span-5">
                    <input
                      type="text"
                      value={step.phase}
                      onChange={(e) => updateStep(idx, 'phase', e.target.value)}
                      placeholder="Aşama adı"
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-slate-300 rounded-md"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <select
                      value={step.zoneId}
                      onChange={(e) => updateStep(idx, 'zoneId', e.target.value as ZoneId)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-slate-300 rounded-md"
                    >
                      {LEARNING_ZONES.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.title.replace(' Bölgesi', '')}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-3 flex items-center gap-1.5">
                    <input
                      type="number"
                      min={5}
                      max={120}
                      value={step.durationMin}
                      onChange={(e) => updateStep(idx, 'durationMin', Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md tabular-nums"
                    />
                    <span className="text-xs text-slate-500 shrink-0">dk</span>
                  </div>
                  <div className="sm:col-span-1 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => removeStep(idx)}
                      disabled={steps.length <= 1}
                      className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-40 cursor-pointer"
                      aria-label="Aşamayı kaldır"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      value={step.teacherAction}
                      onChange={(e) => updateStep(idx, 'teacherAction', e.target.value)}
                      placeholder="Öğretmen rolü"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-md"
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      value={step.studentAction}
                      onChange={(e) => updateStep(idx, 'studentAction', e.target.value)}
                      placeholder="Öğrenci etkinliği"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-md"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
            >
              Planı Kitaplığa Ekle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
