import heroClassroomImg from '../assets/images/hero_innovative_classroom_1796797754256.jpg';
import zoneInvestigateLabImg from '../assets/images/zone_investigate_lab_1796797754797.jpg';
import zoneCreateStudioImg from '../assets/images/zone_create_studio_1796797754634.jpg';
import zonePresentAmphitheaterImg from '../assets/images/zone_present_amphitheater_1796797758546.jpg';
import practiceDesignThinkingImg from '../assets/images/practice_design_thinking_1796797754991.jpg';

export type ZoneId =
  | 'uretim'
  | 'arastirma'
  | 'sunum'
  | 'etkilesim'
  | 'paylasim'
  | 'gelistirme';

export type ResourceLevel = 'Düşük Maliyetli' | 'Dijital Destekli' | 'Atölye Donanımlı';

export interface LearningZone {
  id: ZoneId;
  order: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  spatialSetup: string[];
  equipment: string[];
  teacherRole: string;
  studentRole: string;
  recommendedAreaRatio: string;
  idealGroupSize: string;
  image?: string;
  imageAlt?: string;
  diagramFocus: string;
}

export interface PedagogicalShift {
  id: string;
  dimension: string;
  traditional: string;
  innovative: string;
  classroomImpact: string;
}

export interface TransformationScenario {
  id: 'baslangic' | 'hibrit' | 'tam-donanimli';
  label: string;
  budgetNote: string;
  summary: string;
  layoutNotes: string[];
  quickWins: string[];
  zoneDistribution: { zone: string; ratio: number }[];
}

export interface ClassroomPractice {
  id: string;
  title: string;
  methodCategory: string;
  zoneIds: ZoneId[];
  gradeRange: string;
  duration: string;
  resourceLevel: ResourceLevel;
  summary: string;
  image?: string;
  imageAlt?: string;
  preparation: string[];
  executionSteps: { stepTitle: string; detail: string }[];
  teacherTips: string[];
  tools: string[];
}

export interface LessonTimelineStep {
  phase: string;
  durationMin: number;
  zoneId: ZoneId;
  teacherAction: string;
  studentAction: string;
}

export interface RubricCriterion {
  criterion: string;
  developing: string;
  proficient: string;
  exemplary: string;
}

export interface LessonPlan {
  id: string;
  code: string;
  title: string;
  subject: string;
  gradeLevel: string;
  gradeBand: 'İlkokul & 5. Sınıf' | 'Ortaokul (6-8. Sınıf)' | 'Lise (9-12. Sınıf)';
  durationMin: number;
  zoneIds: ZoneId[];
  method: string;
  summary: string;
  objectives: string[];
  materials: string[];
  timeline: LessonTimelineStep[];
  rubric: RubricCriterion[];
  differentiation: string;
  isCustom?: boolean;
}

export const HERO_IMAGE = {
  src: heroClassroomImg,
  alt: 'Doğal gün ışığı alan, modüler ahşap masalarda işbirliği içinde çalışan öğrencilerin bulunduğu yenilikçi okul sınıfı',
  caption: 'Modüler masa kümeleri, akustik duvar panelleri ve esnek öğrenme köşeleriyle aktif öğrenme sınıfı modeli.',
};

export const LEARNING_ZONES: LearningZone[] = [
  {
    id: 'arastirma',
    order: '01',
    title: 'Araştırma Bölgesi',
    subtitle: 'Sorgulama, Gözlem ve Veri Toplama',
    tagline: 'Öğrencilerin pasif dinleyici olmaktan çıkıp merak eden araştırmacılara dönüştüğü keşif alanı.',
    description:
      'Araştırma bölgesi; bilimsel deneylerin yapıldığı, mikroskop, sensör ve veri kayıt araçlarıyla gerçek dünya problemlerinin incelendiği köşedir. Öğrenciler hipotez kurar, ölçüm yapar ve bulgularını kanıta dayalı olarak yorumlar.',
    spatialSetup: [
      'Kolay temizlenebilen, yüksek veya ayakta çalışmaya uygun deney masaları',
      'Malzeme ve ölçüm kitleri için etiketli açık raf sistemi',
      'Doğal ışık alan pencere kenarına yakın konumlandırma',
    ],
    equipment: [
      'Dijital veya optik mikroskoplar',
      'Çevresel sensör setleri (sıcaklık, nem, ışık)',
      'Tablet veya veri kayıt defterleri',
      'Temel ölçüm araçları ve güvenlik ekipmanları',
    ],
    teacherRole: 'Doğrudan yanıt vermek yerine yönlendirici sorular sorarak bilimsel sorgulama sürecine rehberlik eder.',
    studentRole: 'Gözlem yapar, değişkenleri test eder, veri toplar ve kendi çıkarımlarını oluşturur.',
    recommendedAreaRatio: '%20 alan',
    idealGroupSize: '3–4 öğrenci',
    image: zoneInvestigateLabImg,
    imageAlt: 'Mikroskop, robotik kitler ve dizüstü bilgisayarlarla deney yapan öğrencilerin bulunduğu araştırma bölgesi',
    diagramFocus: 'Islak zemin veya pencere kenarı laboratuvar tezgâhı',
  },
  {
    id: 'uretim',
    order: '02',
    title: 'Üretim Bölgesi',
    subtitle: 'Prototipleme, Medya ve Dijital Tasarım',
    tagline: 'Fikirlerin fiziksel maketlere, videolara, podcast kayıtlarına ve 3B modellere dönüştüğü atölye.',
    description:
      'Üretim bölgesi, öğrencilerin yalnızca bilgi tüketicisi değil aktif içerik ve ürün geliştiricisi olmasını destekler. Geri dönüşüm malzemelerinden 3B yazıcıya, yeşil perde köşesinden ses kayıt mikrofonuna kadar çok modlu üretime olanak tanır.',
    spatialSetup: [
      'Akustik ses yalıtımlı küçük bir kayıt veya yeşil perde köşesi',
      'Elektrik prizlerine güvenli erişimi olan dayanıklı çalışma tezgâhı',
      'Geri dönüştürülebilir karton, ahşap ve el aletleri için düzenli dolap',
    ],
    equipment: [
      'Kapsamlı maker kutusu (karton, sıcak silikon, maket bıçağı)',
      'Kondenser mikrofon ve kulaklık seti',
      '3B yazıcı veya temel robotik prototipleme kartları',
      'Tablet tripod ve yeşil perde kumaşı',
    ],
    teacherRole: 'Güvenlik standartlarını gözetir, tasarım döngüsünde yapıcı geri bildirim sağlar.',
    studentRole: 'Planlar, prototip üretir, test eder ve ürünü yinelemeli olarak iyileştirir.',
    recommendedAreaRatio: '%20 alan',
    idealGroupSize: '2–5 öğrenci',
    image: zoneCreateStudioImg,
    imageAlt: '3B yazıcı, kondenser mikrofon ve tasarım çizimlerinin yer aldığı üretim stüdyosu tezgâhı',
    diagramFocus: 'Ses kayıt köşesi ve prototip çalışma tezgâhı',
  },
  {
    id: 'sunum',
    order: '03',
    title: 'Sunum Bölgesi',
    subtitle: 'Anlatım, Geri Bildirim ve Sahne',
    tagline: 'Öğrenilenlerin yalnızca öğretmene değil, akran topluluğuna güvenle aktarıldığı paylaşım amfisi.',
    description:
      'Basamaklı oturma düzeni veya yarım daire formundaki sunum alanı; geleneksel tahta önündeki tek yönlü anlatımı kırar. Öğrenciler projelerini sergiler, akranlarından yapılandırılmış geri bildirim alır ve topluluk önünde ifade becerilerini güçlendirir.',
    spatialSetup: [
      '2 veya 3 kademeli ahşap basamaklı oturma düzeni ya da yarım daire minderler',
      'Tüm oturma noktalarından net görülebilen etkileşimli ekran',
      'Esnek hareket alanı bırakan kürsüsüz açık sahne zemini',
    ],
    equipment: [
      'Etkileşimli akıllı tahta veya geniş açılı projeksiyon',
      'Kablosuz ekran paylaşım adaptörü',
      'Zamanlayıcı ve akran değerlendirme rubrik panosu',
    ],
    teacherRole: 'Moderatör olarak tartışmayı derinleştirir ve yapıcı akran geri bildirimi kültürünü kurar.',
    studentRole: 'Çalışmasını sunar, soruları yanıtlar ve diğer grupların sunumlarını eleştirel gözle değerlendirir.',
    recommendedAreaRatio: '%18 alan',
    idealGroupSize: 'Tüm sınıf (15–28)',
    image: zonePresentAmphitheaterImg,
    imageAlt: 'Ahşap basamaklı oturma düzeni ve etkileşimli ekranıyla sınıf içi sunum amfisi',
    diagramFocus: 'Yarım daire basamaklı oturma ve ana ekran',
  },
  {
    id: 'etkilesim',
    order: '04',
    title: 'Etkileşim Bölgesi',
    subtitle: 'Dinamik Grup Tartışması ve Rehberli Öğrenme',
    tagline: 'Öğretmen ile öğrencilerin eşit göz hizasında buluştuğu aktif etkileşim merkezi.',
    description:
      'Geleneksel arka arkaya sıralar yerine tekerlekli veya yamuk (trapez) modüler masalardan oluşan bu alan, hızlıca 2’li, 4’lü veya U düzenine geçebilir. Öğretmenin sınıf içinde kolayca dolaşarak her grupla mikro-görüşmeler yapmasını sağlar.',
    spatialSetup: [
      'Hızlıca yeniden birleştirilebilen yamuk veya üçgen modüler masalar',
      'Her yöne dönebilen ergonomik öğrenci sandalyeleri',
      'Taşınabilir yazı tahtalarıyla bölünebilen açık merkez alan',
    ],
    equipment: [
      'Etkileşimli dokunmatik ekran veya mobil beyaz tahta',
      'Anlık yanıt ve oylama araçları (tablet veya yanıt kartları)',
      'Silinebilir masa üstü yüzeyler veya mini beyaz tahtalar',
    ],
    teacherRole: 'Sınıfın merkezinde dolaşır, biçimlendirici değerlendirme yapar ve kavram yanılgılarını anında yakalar.',
    studentRole: 'Aktif soru sorar, farklı bakış açılarını tartışır ve grup içinde müzakere yürütür.',
    recommendedAreaRatio: '%18 alan',
    idealGroupSize: '4–6 öğrenci kümeleri',
    diagramFocus: 'Yeniden düzenlenebilir modüler masa kümeleri',
  },
  {
    id: 'paylasim',
    order: '05',
    title: 'Paylaşım Bölgesi',
    subtitle: 'İşbirliği, Beyin Fırtınası ve Ortak Zihin',
    tagline: 'Fikirlerin duvara asıldığı, birlikte haritalandığı ve takım ruhunun güçlendiği ortak zihin alanı.',
    description:
      'Paylaşım bölgesi, grup projelerinin planlandığı ve görev dağılımının yapıldığı işbirliği merkezidir. Duvar boyunca uzanan mantar panolar, beyaz tahta duvarlar ve yapışkanlı kâğıtlar sayesinde düşünme süreci görünür hale gelir.',
    spatialSetup: [
      'Yuvarlak veya altıgen işbirliği masaları',
      'Göz hizasında geniş duvar tipi beyaz tahta ve mantar pano şeridi',
      'Ayakta kısa toplantılar (stand-up) için yüksek bistro tarzı masa seçeneği',
    ],
    equipment: [
      'Geniş formatlı tasarım şablonları ve yapışkanlı not kâğıtları',
      'Renkli tahta kalemleri ve mıknatıslı kavram kartları',
      'Ortak dijital pano yazılımları (Padlet, Miro vb.)',
    ],
    teacherRole: 'Takım içi rol dağılımını dengeler, işbirliği protokollerini hatırlatır.',
    studentRole: 'Fikir üretir, görev paylaşır, arkadaşlarının önerilerini geliştirir.',
    recommendedAreaRatio: '%12 alan',
    idealGroupSize: '4–5 öğrenci',
    diagramFocus: 'Duvar panosu ve yuvarlak beyin fırtınası masası',
  },
  {
    id: 'gelistirme',
    order: '06',
    title: 'Geliştirme Bölgesi',
    subtitle: 'Bireysel Derinleşme ve Öz-Yönelimli Öğrenme',
    tagline: 'Gürültüden uzak, her öğrencinin kendi hızında okuyup düşünebildiği sakin odaklanma köşesi.',
    description:
      'Yenilikçi sınıf yalnızca yüksek sesli grup çalışmasından ibaret değildir. Geliştirme bölgesi; bireysel okuma, araştırma yazısı hazırlama, ödev planlama veya dijital alıştırmaları kendi hızında tamamlamak isteyen öğrenciler için tasarlanmış dingin bir sığınaktır.',
    spatialSetup: [
      'Sınıfın en sakin köşesinde akustik paravan veya kitaplıkla ayrılmış alan',
      'Rahat tekli koltuklar, yer minderleri veya bireysel çalışma nişleri',
      'Göz yormayan sıcak yerel aydınlatma ve sınıf içi küçük kitaplık',
    ],
    equipment: [
      'Ses yalıtımlı odaklanma kulaklıkları',
      'Seviyelendirilmiş basılı kitaplar ve referans kaynaklar',
      'Öz-değerlendirme kontrol listeleri ve dijital öğrenme modülleri',
    ],
    teacherRole: 'Bireysel öğrenme hedeflerini takip eder, öğrencinin öz-düzenleme becerisini destekler.',
    studentRole: 'Kendi öğrenme hızını yönetir, derin okuma yapar ve bireysel yansıtma yazar.',
    recommendedAreaRatio: '%12 alan',
    idealGroupSize: '1–2 öğrenci (bireysel)',
    diagramFocus: 'Akustik paravanlı okuma ve bireysel çalışma nişi',
  },
];

export const PEDAGOGICAL_SHIFTS: PedagogicalShift[] = [
  {
    id: 'space',
    dimension: 'Mekânsal Düzen',
    traditional: 'Tahtaya dönük sabit, arka arkaya dizilmiş tek tip sıralar ve dar koridorlar.',
    innovative: 'Farklı öğrenme etkinliklerine göre dakikalar içinde dönüşebilen modüler bölgeler.',
    classroomImpact: 'Öğrenciler gün içinde yalnızca oturmaz; araştırır, üretir ve hareket eder.',
  },
  {
    id: 'teacher',
    dimension: 'Öğretmenin Rolü',
    traditional: 'Bilgiyi tek kaynaktan aktaran, dersin tamamında tahta önünde konuşan anlatıcı.',
    innovative: 'Öğrenme deneyimini tasarlayan, gruplara rehberlik eden ve anlık geri bildirim veren mentor.',
    classroomImpact: 'Öğretmen, desteğe ihtiyaç duyan öğrenciye birebir zaman ayırabilir.',
  },
  {
    id: 'student',
    dimension: 'Öğrencinin Konumu',
    traditional: 'Aynı hızda aynı içeriği dinleyen, not tutan ve bireysel sınava hazırlanan alıcı.',
    innovative: 'Soru soran, takım arkadaşıyla problem çözen, üreten ve sunan aktif özne.',
    classroomImpact: 'Kalıcı öğrenme ve 21. yüzyıl iletişim becerileri doğal akışta gelişir.',
  },
  {
    id: 'tech',
    dimension: 'Teknoloji Entegrasyonu',
    traditional: 'Yalnızca öğretmenin sunum yansıttığı projektör veya izole bilgisayar laboratuvarı.',
    innovative: 'Veri toplama, tasarım, ses kaydı ve ortak çalışma amacıyla amaca yönelik kullanılan araçlar.',
    classroomImpact: 'Teknoloji amaç değil, üretimi ve sorgulamayı hızlandıran bir araç haline gelir.',
  },
  {
    id: 'assessment',
    dimension: 'Ölçme ve Değerlendirme',
    traditional: 'Ünite sonunda yapılan tekil yazılı sınavlara dayalı sonuç odaklı ölçme.',
    innovative: 'Süreç portfolyosu, rubrikler, akran değerlendirmesi ve sergilenen somut ürünlerle çoklu ölçme.',
    classroomImpact: 'Öğrenci yalnızca notu değil, gelişim sürecini ve güçlü yönlerini görür.',
  },
];

export const TRANSFORMATION_SCENARIOS: TransformationScenario[] = [
  {
    id: 'baslangic',
    label: 'Başlangıç (Mevcut Sıralarla)',
    budgetNote: 'Ek bütçe gerektirmez · 1 haftada uygulanabilir',
    summary:
      'Yeni mobilya satın almadan yalnızca mevcut sıraları gruplayarak, duvarları pano olarak kullanarak ve ders akışını bölerek yenilikçi sınıf kültürü başlatılabilir.',
    layoutNotes: [
      'Mevcut sıraları 4’lü adalar halinde birleştirerek Etkileşim ve Paylaşım kümeleri oluşturun.',
      'Pencere önündeki iki sırayı yan yana getirip "Araştırma ve Deney Tezgâhı" olarak ayırın.',
      'Arka köşeye iki minder ve küçük bir kitap rafı ekleyerek sakin Geliştirme Köşesi kurun.',
    ],
    quickWins: [
      'Duvara kraft kâğıdı veya büyük karton asarak ücretsiz beyin fırtınası yüzeyi yaratın.',
      'Sınıf içindeki atık kutusuyla düşük maliyetli bir "Üretim ve Prototip Sepeti" hazırlayın.',
      'Haftada en az 2 ders saatini istasyon tekniğine göre planlayın.',
    ],
    zoneDistribution: [
      { zone: 'Etkileşim Adaları', ratio: 40 },
      { zone: 'Araştırma & Üretim', ratio: 25 },
      { zone: 'Paylaşım Panosu', ratio: 20 },
      { zone: 'Okuma Köşesi', ratio: 15 },
    ],
  },
  {
    id: 'hibrit',
    label: 'Hibrit Esnek Sınıf',
    budgetNote: 'Orta ölçekli dönüşüm · Kademeli yenileme',
    summary:
      'Tekerlekli modüler masalar, taşınabilir beyaz tahtalar ve sınıf içi paylaşımlı tablet/mikroskop setleriyle sınıf her ders farklı bir düzene kavuşur.',
    layoutNotes: [
      'Sınıfın ortasında kolayca U düzenine veya 5’li adalara dönüşen yamuk masalar kullanın.',
      'Bir duvara boydan boya silinebilir yazı yüzeyi veya raylı pano sistemi yerleştirin.',
      'Taşınabilir minderler veya katlanır taburelerle köşede esnek bir sunum alanı oluşturun.',
    ],
    quickWins: [
      'Her 4 kişilik masa kümesi için 1 adet paylaşımlı tablet ve şarj istasyonu kurun.',
      'Tek tekerlekli malzeme arabasıyla sınıfı 3 dakikada fen veya tasarım atölyesine dönüştürün.',
      'Her ünite sonunda "Mini Sergi Günü" düzenleyerek sunum kültürünü yerleştirin.',
    ],
    zoneDistribution: [
      { zone: 'Modüler Etkileşim', ratio: 30 },
      { zone: 'Üretim & Maker', ratio: 25 },
      { zone: 'Araştırma & Veri', ratio: 20 },
      { zone: 'Sunum & Geliştirme', ratio: 25 },
    ],
  },
  {
    id: 'tam-donanimli',
    label: 'Tam Donanımlı Öğrenme Atölyesi',
    budgetNote: 'Kapsamlı okul projesi · 6 bölge tam entegre',
    summary:
      'Akustik yalıtım, basamaklı sunum amfisi, sabit üretim stüdyosu ve zengin dijital-fiziksel ölçüm araçlarıyla okulun ortak yenilikçi öğrenme merkezi olarak işlev görür.',
    layoutNotes: [
      '6 öğrenme bölgesinin tamamı akustik paravanlar, zemin renkleri ve aydınlatma ile tanımlanır.',
      'Kademeli ahşap amfi tüm sınıf buluşmaları ve okul içi sunumlar için odak noktası olur.',
      'Ses kayıt kabini veya yeşil perde köşesi medya üretimini profesyonel düzeye taşır.',
    ],
    quickWins: [
      'Okul genelinde zümrelerin rezervasyonla kullanabileceği ortak haftalık çizelge oluşturun.',
      'Öğrenci "Atölye Elçileri" seçerek cihazların bakımı ve düzeninde sorumluluk paylaşın.',
      'Disiplinlerarası proje haftalarında birden fazla sınıfı ortak sunum amfisinde buluşturun.',
    ],
    zoneDistribution: [
      { zone: 'Araştırma + Üretim', ratio: 40 },
      { zone: 'Etkileşim + Paylaşım', ratio: 30 },
      { zone: 'Sunum Amfisi', ratio: 18 },
      { zone: 'Geliştirme Nişi', ratio: 12 },
    ],
  },
];

export const CLASSROOM_PRACTICES: ClassroomPractice[] = [
  {
    id: 'design-thinking',
    title: 'Tasarım Odaklı Düşünme (Design Thinking) Atölyesi',
    methodCategory: 'Problem Çözme & Tasarım',
    zoneIds: ['paylasim', 'uretim', 'sunum'],
    gradeRange: '4–12. Sınıf',
    duration: '2 Ders Saati (80 dk)',
    resourceLevel: 'Düşük Maliyetli',
    summary:
      'Öğrenciler gerçek bir okul veya mahalle sorununu empati kurarak tanımlar, hızlı fikir üretir, kartondan prototip geliştirir ve arkadaşlarının geri bildirimiyle test eder.',
    image: practiceDesignThinkingImg,
    imageAlt: 'Yapışkanlı notlar, eskiz çizimleri ve karton köprü prototipi üzerinde çalışan öğrenciler',
    preparation: [
      'Her grup masasına 5 aşamalı (Empati, Tanımlama, Fikir Üretme, Prototip, Test) büyük şablon kâğıdı serin.',
      'Renkli yapışkanlı notlar, makas, kâğıt bant ve atık karton kutular hazırlayın.',
    ],
    executionSteps: [
      {
        stepTitle: '1. Empati ve Sorunu Tanımlama (15 dk)',
        detail: 'Paylaşım bölgesinde öğrenciler kullanıcıyla (ör. görme engelli birey veya okul kantini kullanıcısı) ilgili gözlemlerini not kartlarına yazar.',
      },
      {
        stepTitle: '2. Hızlı Fikir Fırtınası (15 dk)',
        detail: 'Yargılamadan 5 dakikada en az 10 farklı çözüm eskizi çizilir ve uygulanabilir olan biri seçilir.',
      },
      {
        stepTitle: '3. Somut Prototipleme (30 dk)',
        detail: 'Üretim bölgesinde karton, pipet veya dijital çizim araçlarıyla çalışan bir model oluşturulur.',
      },
      {
        stepTitle: '4. Galeri Yürüyüşü ve Test (20 dk)',
        detail: 'Sunum bölgesinde gruplar modellerini sergiler; diğer gruplar "Beğendim / Geliştirilebilir" notları bırakır.',
      },
    ],
    teacherTips: [
      'Prototip aşamasında kusursuz görünüm değil, fikrin anlaşılabilir olması önemlidir; süreyi sıkı tutun.',
      'İlk turda sessiz beyin fırtınası (brainwriting) uygulamak çekingen öğrencilerin katılımını artırır.',
    ],
    tools: ['Büyük A1/A0 kâğıt', 'Yapışkanlı notlar', 'Karton ve bant', 'Zamanlayıcı'],
  },
  {
    id: 'station-rotation',
    title: 'İstasyon Tekniği ile Aktif Öğrenme Rotasyonu',
    methodCategory: 'Harmanlanmış & Aktif Öğrenme',
    zoneIds: ['arastirma', 'etkilesim', 'gelistirme'],
    gradeRange: '4–10. Sınıf',
    duration: '1–2 Ders Saati (40–80 dk)',
    resourceLevel: 'Dijital Destekli',
    summary:
      'Sınıf 3 veya 4 farklı istasyona ayrılır. Öğrenci grupları her 15 dakikada bir saat yönünde yer değiştirerek konuyu deney, öğretmen rehberliği ve bireysel okuma yoluyla öğrenir.',
    preparation: [
      'Her istasyon masasına öğrencilerin öğretmene sormadan okuyabileceği 3 maddelik görev kartı bırakın.',
      'Tahtaya tüm sınıfın görebileceği büyük bir geri sayım sayacı açın.',
    ],
    executionSteps: [
      {
        stepTitle: 'İstasyon A: Öğretmenle Etkileşim (15 dk)',
        detail: 'Küçük grupla temel kavramlar tartışılır ve anlık kavram yanılgıları giderilir.',
      },
      {
        stepTitle: 'İstasyon B: Uygulamalı Keşif (15 dk)',
        detail: 'Araştırma bölgesinde grup üyeleri kısa bir deney, ölçüm veya harita incelemesi yapar.',
      },
      {
        stepTitle: 'İstasyon C: Bireysel Pekiştirme (15 dk)',
        detail: 'Geliştirme köşesinde öğrenciler kısa bir video izler veya dijital alıştırma çözer.',
      },
    ],
    teacherTips: [
      'İlk uygulamada geçiş sinyali için kısa bir zil veya müzik sesi kullanın; 30 saniyede geçiş kuralı koyun.',
      'Her istasyonda görevi erken bitirenler için bir "Ekstra Meydan Okuma" kartı bulundurun.',
    ],
    tools: ['Görev kartları', 'Zamanlayıcı', 'Paylaşımlı tabletler', 'Çalışma yaprakları'],
  },
  {
    id: 'flipped-workshop',
    title: 'Ters Yüz Edilmiş Öğrenme (Flipped) Sınıf Atölyesi',
    methodCategory: 'Ters Yüz Öğrenme',
    zoneIds: ['gelistirme', 'etkilesim', 'uretim'],
    gradeRange: '6–12. Sınıf',
    duration: '40 dk + Ev Ön Hazırlığı',
    resourceLevel: 'Dijital Destekli',
    summary:
      'Konunun temel anlatımı ders öncesinde 5–7 dakikalık kısa video veya okuma ile evde tamamlanır; sınıf saatinin tamamı soru çözümü, tartışma ve üretime ayrılır.',
    preparation: [
      'Ders öncesi paylaşılacak kısa videoya 3 adet anlama kontrol sorusu ekleyin.',
      'Ön hazırlığı yapamayan öğrenciler için sınıfın Geliştirme köşesinde 5 dakikalık hızlı özet kartı bulundurun.',
    ],
    executionSteps: [
      {
        stepTitle: '1. Giriş Bileti ve Kavram Kontrolü (8 dk)',
        detail: 'Etkileşim bölgesinde 3 soruluk hızlı tarama ile öğrencilerin takıldığı noktalar belirlenir.',
      },
      {
        stepTitle: '2. Akran Açıklaması ve Mini Odak (10 dk)',
        detail: 'Zorlanılan alt başlıkta öğretmen kısa bir özet yapar; konuyu kavrayan öğrenciler akranlarına örnek çözer.',
      },
      {
        stepTitle: '3. Derinleştirme Uygulaması (22 dk)',
        detail: 'Öğrenciler vaktin çoğunu gerçek hayat problemleri çözerek veya infografik üreterek geçirir.',
      },
    ],
    teacherTips: [
      'Evde video izlemeyen öğrenciyi cezalandırmak yerine Geliştirme köşesinde hızlıca izlemesini sağlayın; zamanla alışkanlık oturur.',
    ],
    tools: ['5-7 dk konu videosu', 'Hızlı anket aracı', 'Özet kavram kartları'],
  },
  {
    id: 'edu-escape',
    title: 'Eğitsel Kaçış Odası (Edu-Escape) Senaryosu',
    methodCategory: 'Oyunlaştırma',
    zoneIds: ['arastirma', 'paylasim', 'etkilesim'],
    gradeRange: '5–11. Sınıf',
    duration: '40–50 dk',
    resourceLevel: 'Düşük Maliyetli',
    summary:
      'Ünite sonu tekrarını heyecanlı bir takım görevine dönüştürün. Öğrenciler müfredat sorularını çözerek şifreleri bulur, kilitli zarfları veya dijital formları açar.',
    preparation: [
      '4 adet sıralı bilmece zarfı veya şifreli Google Form hazırlayın.',
      'İpuçlarını sınıfın farklı öğrenme bölgelerine (kitaplık, deney masası, pano) gizleyin.',
    ],
    executionSteps: [
      {
        stepTitle: '1. Hikâye Brifingi (5 dk)',
        detail: 'Sınıfa kısa bir gizem senaryosu sunulur (ör. "Laboratuvarın kayıp formülünü 35 dakikada kurtarın").',
      },
      {
        stepTitle: '2. Şifre Çözme ve İşbirliği (30 dk)',
        detail: 'Takımlar matematik, fen veya tarih sorularını çözerek sonraki zarfın kilidini açar.',
      },
      {
        stepTitle: '3. Çözüm Yansıtması (10 dk)',
        detail: 'Süre bitiminde hangi stratejinin işe yaradığı ve zorlanılan kavramlar sınıfla paylaşılır.',
      },
    ],
    teacherTips: [
      'Her gruba yalnızca 2 kez kullanabilecekleri "İpucu Jetonu" vererek tıkanmaları önleyin.',
    ],
    tools: ['Numaralı zarflar', 'Asma kilit veya şifreli form', 'İpucu jetonları'],
  },
  {
    id: 'podcast-studio',
    title: 'Öğrenci Podcast Stüdyosu ve Akran Röportajı',
    methodCategory: 'Dijital Medya & Anlatım',
    zoneIds: ['gelistirme', 'uretim', 'sunum'],
    gradeRange: '5–12. Sınıf',
    duration: '2 Ders Saati (80 dk)',
    resourceLevel: 'Atölye Donanımlı',
    summary:
      'Yazılı ödevler yerine öğrenciler araştırdıkları bir tarihi kişiliği, edebi eseri ya da bilimsel keşfi 3 dakikalık radyo programı formatında senaryolaştırıp kaydeder.',
    preparation: [
      'Üretim köşesinde ses yansıtmasını azaltan basit bir köşe ve mikrofon kurun.',
      'Öğrencilere "Giriş – 3 Ana Soru – Kapanış" yapısını içeren senaryo taslağı dağıtın.',
    ],
    executionSteps: [
      {
        stepTitle: '1. Araştırma ve Senaryo Yazımı (30 dk)',
        detail: 'Geliştirme bölgesinde ikili gruplar kaynak taraması yapar ve akıcı konuşma metni hazırlar.',
      },
      {
        stepTitle: '2. Ses Kaydı ve Kurgu (30 dk)',
        detail: 'Üretim bölgesinde 3 dakikalık kayıt alınır; basit ses efektleri veya giriş müziği eklenir.',
      },
      {
        stepTitle: '3. Sınıf İçi Dinleme ve Değerlendirme (20 dk)',
        detail: 'Sunum alanında seçilen kayıtlar dinlenir, içerik doğruluğu ve diksiyon üzerine akran yorumu yapılır.',
      },
    ],
    teacherTips: [
      'Tek mikrofonunuz varsa gruplar sırayla kayıt alırken diğerleri Geliştirme köşesinde akran provası yapabilir.',
    ],
    tools: ['USB/Kondenser mikrofon', 'Ücretsiz ses kayıt yazılımı', 'Senaryo taslağı'],
  },
  {
    id: 'inquiry-data-lab',
    title: 'Sorgulama Temelli Veri ve Çevre Laboratuvarı',
    methodCategory: 'Sorgulama & STEM',
    zoneIds: ['arastirma', 'paylasim', 'sunum'],
    gradeRange: '6–12. Sınıf',
    duration: '2 Ders Saati (80 dk)',
    resourceLevel: 'Atölye Donanımlı',
    summary:
      'Öğrenciler okul bahçesi veya sınıf içi ortamdan (ışık, gürültü, sıcaklık, su pH değeri) gerçek veriler toplar, grafikleştirir ve iyileştirme önerisi sunar.',
    preparation: [
      'Sensörleri veya telefon tabanlı ücretsiz ölçüm uygulamalarını kalibre edin.',
      'Veri kayıt tablosu şablonunu paylaşım panosuna asın.',
    ],
    executionSteps: [
      {
        stepTitle: '1. Araştırma Sorusu Kurma (15 dk)',
        detail: 'Örneğin: "Okulumuzun hangi alanlarında gürültü veya ışık düzeyi öğrenmeyi zorlaştırıyor?"',
      },
      {
        stepTitle: '2. Alan Ölçümü ve Veri Toplama (30 dk)',
        detail: 'Öğrenciler 4 farklı noktadan ölçüm alır ve değerleri tabloya işler.',
      },
      {
        stepTitle: '3. Grafik ve Çözüm Önerisi (35 dk)',
        detail: 'Veriler sütun grafiğe dönüştürülür ve okul yönetimine sunulacak kısa öneri posteri hazırlanır.',
      },
    ],
    teacherTips: [
      'Ölçümlerin en az 3 tekrarlı yapılmasını isteyerek bilimsel güvenilirlik kavramını somutlaştırın.',
    ],
    tools: ['Sensör kiti veya akıllı telefon ölçüm uygulaması', 'Kareli grafik kâğıdı', 'Pano'],
  },
];

export const LESSON_PLANS: LessonPlan[] = [
  {
    id: 'plan-gunes-ocagi',
    code: 'FEN-06-01',
    title: 'Güneş Enerjili Pişirici Tasarımı ve Isı İletimi',
    subject: 'Fen Bilimleri',
    gradeLevel: '6. Sınıf',
    gradeBand: 'Ortaokul (6-8. Sınıf)',
    durationMin: 80,
    zoneIds: ['arastirma', 'uretim', 'sunum'],
    method: 'Sorgulama & Tasarım Odaklı Düşünme',
    summary:
      'Öğrenciler koyu/açık renklerin ve yansıtıcı yüzeylerin ısı soğurma özelliklerini deneyle keşfeder, ardından atık karton ve alüminyum folyodan çalışan bir güneş ocağı prototipi üretir.',
    objectives: [
      'Işığın madde ile etkileşimi sonucunda sıcaklığın değiştiğini deneysel verilerle açıklar.',
      'Yenilenebilir güneş enerjisinin günlük yaşam teknolojilerindeki kullanımına yönelik özgün model tasarlar.',
      'Grup içinde görev paylaşımı yaparak tasarımını test sonuçlarına göre revize eder.',
    ],
    materials: [
      'Ayakkabı kutusu veya pizzalık karton (grup başına 1 adet)',
      'Alüminyum folyo, siyah elişi kâğıdı, streç film',
      'Sıcaklık sensörü veya sıvılı termometre',
      'Makas, kâğıt bant ve kronometre',
    ],
    timeline: [
      {
        phase: 'Merak Uyandırma & Hipotez',
        durationMin: 15,
        zoneId: 'arastirma',
        teacherAction: 'Yaz aylarında siyah ve beyaz araç yüzeylerinin sıcaklık farkını tartışmaya açar; ölçüm düzeneğini tanıtır.',
        studentAction: 'Farklı yüzeylerdeki sıcaklık artışını tahmin eder ve araştırma sorusunu defterine yazar.',
      },
      {
        phase: 'Tasarım & Prototip Üretimi',
        durationMin: 35,
        zoneId: 'uretim',
        teacherAction: 'Grupları dolaşarak yansıtıcı kapak açısı ve ısı yalıtımı konusunda yönlendirici sorular sorar.',
        studentAction: 'Karton kutuyu siyah kâğıtla kaplar, folyo yansıtıcı kanatları ayarlar ve şeffaf pencereyi sabitler.',
      },
      {
        phase: 'Açık Hava Testi & Veri Kaydı',
        durationMin: 15,
        zoneId: 'arastirma',
        teacherAction: 'Güneşli alanda 0., 5. ve 10. dakika sıcaklık değerlerinin kaydedilmesini koordine eder.',
        studentAction: 'Termometreyle iç sıcaklığı ölçer, tablo oluşturur ve beklenen değerle karşılaştırır.',
      },
      {
        phase: 'Sunum & Tasarım İyileştirme',
        durationMin: 15,
        zoneId: 'sunum',
        teacherAction: 'En yüksek sıcaklık artışı sağlayan tasarımların ortak özelliklerini tahtada özetler.',
        studentAction: '2 dakikalık sunumla tasarımını açıklar ve akranlarının önerdiği bir iyileştirmeyi not alır.',
      },
    ],
    rubric: [
      {
        criterion: 'Bilimsel Doğruluk',
        developing: 'Isı yalıtımı ve yansıtma ilkelerini kısmen uygular.',
        proficient: 'Siyah yüzey ve yansıtıcı açıyı doğru gerekçelendirir.',
        exemplary: 'Verilere dayanarak ısı kaybını önleyen özgün yalıtım katmanı ekler.',
      },
      {
        criterion: 'Veri Toplama ve Grafik',
        developing: 'Eksik zaman aralıklarıyla ölçüm kaydeder.',
        proficient: 'Belirlenen dakikalarda düzenli sıcaklık ölçümü yapar.',
        exemplary: 'Ölçümleri karşılaştırmalı çizgi grafiğe dönüştürerek yorumlar.',
      },
      {
        criterion: 'Takım Çalışması ve Sunum',
        developing: 'Görev dağılımında öğretmene ihtiyaç duyar.',
        proficient: 'Rolünü yerine getirir ve ürünü anlaşılır biçimde sunar.',
        exemplary: 'Tüm üyelerin söz aldığı, kanıta dayalı ikna edici sunum yapar.',
      },
    ],
    differentiation:
      'Görsel öğrenenler için kesim şablonu sunulur; ileri düzey öğrencilerden farklı eğim açılarının (30° vs 45°) sıcaklık etkisini karşılaştırmaları istenir.',
  },
  {
    id: 'plan-altin-oran',
    code: 'MAT-07-02',
    title: 'Doğada ve Mimaride Altın Oran Keşfi',
    subject: 'Matematik',
    gradeLevel: '7. Sınıf',
    gradeBand: 'Ortaokul (6-8. Sınıf)',
    durationMin: 80,
    zoneIds: ['arastirma', 'etkilesim', 'sunum'],
    method: 'İstasyon Tekniği & Keşfetme',
    summary:
      'Öğrenciler oran-orantı kavramını ezber formüller yerine yaprak dizilimi, deniz kabuğu sarmalı ve tarihi Anadolu mimari cepheleri üzerinde bizzat ölçüm yaparak keşfeder.',
    objectives: [
      'İki çokluğun oranını belirler ve yaklaşık 1,618 değerine yaklaşan örüntüleri fark eder.',
      'Fibonacci dizisi ile geometrik oranlar arasındaki ilişkiyi modeller.',
      'Ölçüm hatalarını tartışarak matematiksel akıl yürütme geliştirir.',
    ],
    materials: [
      'Mimar Sinan eserleri ve doğa görselleri baskı kartları',
      'Cetvel, pergeller ve esnek mezura',
      'Kareli kâğıt ve hesap makinesi / tablet',
    ],
    timeline: [
      {
        phase: 'Gizemli Dikdörtgenler Açılışı',
        durationMin: 12,
        zoneId: 'etkilesim',
        teacherAction: 'Ekrana 4 farklı dikdörtgen yansıtır ve hangisinin göze en dengeli geldiğini oylatır.',
        studentAction: 'Seçimini gerekçelendirir ve kenar oranlarını tahmin eder.',
      },
      {
        phase: 'Ölçüm ve Veri İstasyonları',
        durationMin: 38,
        zoneId: 'arastirma',
        teacherAction: '3 istasyon arasında dolaşarak ölçüm birimlerinin (cm/mm) tutarlı kullanılmasını sağlar.',
        studentAction: 'Bitki yaprakları, çam kozalağı ve mimari plan fotoğraflarında uzunlukları ölçüp oran hesaplar.',
      },
      {
        phase: 'Fibonacci Spirali Çizimi',
        durationMin: 15,
        zoneId: 'etkilesim',
        teacherAction: 'Kareli kâğıtta 1, 1, 2, 3, 5, 8 birimlik karelerin nasıl ekleneceğini rehberler.',
        studentAction: 'Pergelle çeyrek çemberler çizerek kendi altın spiralini oluşturur.',
      },
      {
        phase: 'Kısa Sergi ve Çıkarım',
        durationMin: 15,
        zoneId: 'sunum',
        teacherAction: 'Ölçüm sonuçlarının neden tam 1,618 değil yakın değerler çıktığını tartışmaya açar.',
        studentAction: 'Grubunun ölçüm tablosunu paylaşır ve kendi seçtiği bir nesnede oranı test eder.',
      },
    ],
    rubric: [
      {
        criterion: 'Oran Hesaplama',
        developing: 'Bölme işlemlerinde birim hatası yapar.',
        proficient: 'Ölçtüğü uzunlukların oranını ondalık gösterimle doğru hesaplar.',
        exemplary: 'Oranları karşılaştırır ve ölçüm sapma nedenlerini matematiksel olarak açıklar.',
      },
      {
        criterion: 'Geometrik Çizim',
        developing: 'Kare dizilimini tamamlamakta zorlanır.',
        proficient: 'Altın spirali kareli kâğıda düzenli şekilde çizer.',
        exemplary: 'Çizimi özgün bir afiş veya kitap kapağı tasarımına uyarlar.',
      },
    ],
    differentiation:
      'Ölçümde zorlanan gruplar için tam sayı kenarlı şablon kartlar verilir; hızlı ilerleyenlerden dijital geometri aracıyla (GeoGebra) dinamik spiral kurmaları istenir.',
  },
  {
    id: 'plan-podcast-belgesel',
    code: 'TRK-08-03',
    title: 'Yerel Hafıza: Sözlü Tarih ve Podcast Belgeseli',
    subject: 'Türkçe',
    gradeLevel: '8. Sınıf',
    gradeBand: 'Ortaokul (6-8. Sınıf)',
    durationMin: 120,
    zoneIds: ['gelistirme', 'paylasim', 'uretim', 'sunum'],
    method: 'Proje Tabanlı Öğrenme & Medya Üretimi',
    summary:
      'Öğrenciler yaşadıkları semtin, okulun veya bir zanaatın hikâyesini aile büyükleriyle yaptıkları kısa görüşmelerden derleyip 3 dakikalık kurgulanmış bir podcast bölümüne dönüştürür.',
    objectives: [
      'Dinleme, soru sorma ve not alma stratejilerini gerçek bir röportajda uygular.',
      'Bilgilendirici ve öyküleyici metin türlerini birleştirerek akıcı sesli anlatım metni yazar.',
      'Vurgu, tonlama ve diksiyon kurallarına uygun etkili konuşma yapar.',
    ],
    materials: [
      'Röportaj izin ve soru hazırlık formu',
      'Mikrofon, kulaklık veya tablet ses kaydedicisi',
      'Ücretsiz ses kurgu aracı (Audacity veya çevrimiçi editör)',
    ],
    timeline: [
      {
        phase: 'Örnek Dinleme & Yapı Çözümleme',
        durationMin: 20,
        zoneId: 'gelistirme',
        teacherAction: '2 dakikalık örnek bir belgesel radyo kaydı dinletir ve metnin giriş-gelişme-sonuç omurgasını inceler.',
        studentAction: 'Ses efektlerinin ve anlatıcı geçişlerinin dinleyicide nasıl etki bıraktığını not alır.',
      },
      {
        phase: 'Senaryo ve Akış Planlama',
        durationMin: 35,
        zoneId: 'paylasim',
        teacherAction: 'Röportaj notlarından en güçlü alıntıların seçilmesine rehberlik eder.',
        studentAction: '3 dakikalık yayın akışını (Açılış – Alıntı – Yorum – Kapanış) takımca düzenler.',
      },
      {
        phase: 'Stüdyo Kaydı ve Ses Kurgusu',
        durationMin: 40,
        zoneId: 'uretim',
        teacherAction: 'Kayıt sırasını yönetir; diğer gruplara sessiz prova ve ses yüksekliği kontrolü yaptırır.',
        studentAction: 'Metni diksiyona dikkat ederek seslendirir ve gereksiz duraksamaları kırpar.',
      },
      {
        phase: 'Dinleti ve Akran Eleştirisi',
        durationMin: 25,
        zoneId: 'sunum',
        teacherAction: 'Akran değerlendirme ölçütlerini (akıcılık, içerik bütünlüğü, ses kalitesi) yansıtır.',
        studentAction: 'Bölümünü sınıfa dinletir ve arkadaşlarından yapıcı geri bildirim alır.',
      },
    ],
    rubric: [
      {
        criterion: 'Metin ve Anlatım Kurgusu',
        developing: 'Röportaj notlarını sıralı ancak bağlantısız aktarır.',
        proficient: 'Giriş, gelişme ve kapanışı tutarlı bir senaryo oluşturur.',
        exemplary: 'Dinleyicide merak uyandıran güçlü geçişler ve özgün betimlemeler kullanır.',
      },
      {
        criterion: 'Seslendirme ve Diksiyon',
        developing: 'Metni monoton veya çok hızlı okur.',
        proficient: 'Anlaşılır tonlama ve uygun nefes aralıklarıyla konuşur.',
        exemplary: 'Duygu geçişlerini ses rengiyle başarıyla yansıtır.',
      },
    ],
    differentiation:
      'Konuşma kaygısı yaşayan öğrenciler metin yazarlığı ve ses kurgusu rolünü üstlenip kısa bir giriş anonsuyla kademeli olarak seslendirmeye katılabilir.',
  },
  {
    id: 'plan-sanal-muze',
    code: 'SOS-05-04',
    title: 'Anadolu Uygarlıkları Sanal Müze Küratörlüğü',
    subject: 'Sosyal Bilgiler',
    gradeLevel: '5. Sınıf',
    gradeBand: 'İlkokul & 5. Sınıf',
    durationMin: 80,
    zoneIds: ['paylasim', 'uretim', 'sunum'],
    method: 'İşbirlikli Öğrenme & Sergileme',
    summary:
      'Her öğrenci grubu bir Anadolu uygarlığının (Hitit, Urartu, Frig, Lidya, İyon) küratörü olur; seçtikleri 3 tarihi eserin maketini veya dijital sergi kartını hazırlayarak sınıfı gezenlere rehberlik eder.',
    objectives: [
      'Anadolu’da kurulan ilk uygarlıkların insanlık tarihine katkılarını somut eserler üzerinden açıklar.',
      'Tarihi buluntuları kronolojik ve mekânsal bağlamda sınıflandırır.',
      'Kültürel mirası koruma bilinci geliştirir.',
    ],
    materials: [
      'Kil veya oyun hamuru, karton sergi kaideleri',
      'Müze künye kartı şablonları',
      'Tablet veya basılı kaynak ansiklopediler',
    ],
    timeline: [
      {
        phase: 'Küratör Ekibi Kurulumu & Araştırma',
        durationMin: 20,
        zoneId: 'paylasim',
        teacherAction: 'Her gruba bir uygarlık ve müze rehberliği görev kartı verir.',
        studentAction: 'Uygarlığa ait 3 önemli eseri (ör. Kadeş Antlaşması, Lidya sikkesi, Frig fibulası) seçer.',
      },
      {
        phase: 'Eser Modelleme ve Künye Yazımı',
        durationMin: 35,
        zoneId: 'uretim',
        teacherAction: 'Müze künye kartlarında "Dönem, Buluntu Yeri, Kullanım Amacı" bilgilerinin doğruluğunu kontrol eder.',
        studentAction: 'Kil ve kartondan eser maketlerini yapar, sergileme kaidesi ve QR/metin etiketi hazırlar.',
      },
      {
        phase: 'Sınıf İçi Müze Turu',
        durationMin: 25,
        zoneId: 'sunum',
        teacherAction: 'Sınıfı 2 tura böler; ilk turda grupların yarısı stantta rehberlik yapar, diğer yarısı gezer.',
        studentAction: 'Ziyaretçilere eserlerin hikâyesini anlatır ve gezi pasaportuna damga/not alır.',
      },
    ],
    rubric: [
      {
        criterion: 'Tarihsel Bilgi Doğruluğu',
        developing: 'Uygarlık ve eser eşleştirmesinde 1–2 hata yapar.',
        proficient: 'Eserin dönemini ve toplumsal işlevini doğru açıklar.',
        exemplary: 'Eserin günümüz yaşamına etkisini örneklerle ilişkilendirir.',
      },
      {
        criterion: 'Sergi Sunumu ve Rehberlik',
        developing: 'Yalnızca karttaki yazıyı okur.',
        proficient: 'Ziyaretçilerin sorularını anlaşılır biçimde yanıtlar.',
        exemplary: 'Ziyaretçiyi soru-cevapla sergiye aktif biçimde dahil eder.',
      },
    ],
    differentiation:
      'Okuma-yazma hızı farklı öğrenciler için görsel simgeli künye şablonu sağlanır; isteyen gruplar eserleri dijital slayt veya 3B çizimle sunabilir.',
  },
  {
    id: 'plan-akilli-sera',
    code: 'BLT-06-05',
    title: 'Okul Bahçesi İçin Akıllı Sulama Prototipi',
    subject: 'Bilişim Teknolojileri',
    gradeLevel: '6. Sınıf',
    gradeBand: 'Ortaokul (6-8. Sınıf)',
    durationMin: 80,
    zoneIds: ['arastirma', 'paylasim', 'uretim'],
    method: 'Algoritmik Düşünme & Fiziksel Programlama',
    summary:
      'Öğrenciler su tasarrufu problemi üzerine çalışır; toprak nem sensöründen gelen veriyi okuyup eşik değerin altına düştüğünde uyarı veren veya su pompasını tetikleyen bir algoritma kodlar.',
    objectives: [
      'Girdi–işlem–çıktı mantığını gerçek bir sensör devresi üzerinde uygular.',
      'Koşul ifadelerini (Eğer–Değilse) fiziksel bir otomasyon senaryosunda kullanır.',
      'Sürdürülebilir su yönetimi için teknolojik çözüm üretir.',
    ],
    materials: [
      'Mikrodenetleyici kartı (micro:bit veya Arduino) ve toprak nem sensörü',
      'Kuru ve nemli toprak kapları',
      'Blok tabanlı kodlama arayüzü yüklü bilgisayar/tablet',
    ],
    timeline: [
      {
        phase: 'Problemi Çerçeveleme & Akış Şeması',
        durationMin: 15,
        zoneId: 'paylasim',
        teacherAction: 'Bitkilerin gereksiz sulanmasının su israfına yol açtığını gösterir ve akış şeması ister.',
        studentAction: '"Nem < %35 ise LED yak / pompa çalıştır" mantığını blok şemaya döker.',
      },
      {
        phase: 'Sensör Kalibrasyonu',
        durationMin: 20,
        zoneId: 'arastirma',
        teacherAction: 'Kuru ve ıslak toprakta okunan sayısal değer aralıklarını güvenli biçimde test ettirir.',
        studentAction: 'Sensörü 3 farklı nem düzeyindeki saksıya batırıp eşik değer tablosu çıkarır.',
      },
      {
        phase: 'Kodlama ve Devre Testi',
        durationMin: 35,
        zoneId: 'uretim',
        teacherAction: 'Hata ayıklama (debugging) sürecinde çocukların kendi hatasını bulmasını sağlayan ipuçları verir.',
        studentAction: 'Blok kodları yazar, karta yükler ve sensörü kurudan nemliye geçirerek tepkiyi gözlemler.',
      },
      {
        phase: 'Kısa Demo ve Geri Bildirim',
        durationMin: 10,
        zoneId: 'sunum',
        teacherAction: 'Kodun neden sürekli döngü içinde çalışması gerektiğini sınıfla özetler.',
        studentAction: 'Çalışan prototipini 1 dakikada gösterir.',
      },
    ],
    rubric: [
      {
        criterion: 'Algoritma ve Koşul Mantığı',
        developing: 'Koşul bloğunu kurar ancak eşik değerini doğru ayarlayamaz.',
        proficient: 'Ölçüm verisine uygun Eğer–Değilse koşulunu hatasız çalıştırır.',
        exemplary: 'Aşırı sulamayı önleyen bekleme süresi veya sesli uyarı ekler.',
      },
      {
        criterion: 'Devre ve Sensör Kullanımı',
        developing: 'Bağlantılarda öğretmen desteğine ihtiyaç duyar.',
        proficient: 'Sensörü doğru pinlere bağlar ve veri okur.',
        exemplary: 'Kablo düzenini güvenli ve prototip kutusuna uygun şekilde sabitler.',
      },
    ],
    differentiation:
      'Donanım sayısı sınırlıysa grupların yarısı simülasyon ortamında devreyi test ederken diğer yarısı fiziksel setle çalışıp 15 dakika sonra dönüşüm yapabilir.',
  },
  {
    id: 'plan-iklim-zirvesi',
    code: 'ING-09-06',
    title: 'Sürdürülebilir Kentler: Uluslararası Gençlik Zirvesi',
    subject: 'İngilizce',
    gradeLevel: '9. Sınıf',
    gradeBand: 'Lise (9-12. Sınıf)',
    durationMin: 80,
    zoneIds: ['gelistirme', 'etkilesim', 'sunum'],
    method: 'Rol Oynama & Münazara',
    summary:
      'Öğrenciler farklı ülkelerin çevre delegeleri rolünü üstlenir; ulaşım, atık yönetimi ve yeşil enerji üzerine İngilizce politika önerileri hazırlayıp sınıf içi zirvede müzakere yürütür.',
    objectives: [
      'Çevre ve sürdürülebilirlik temalı akademik kelime dağarcığını bağlam içinde kullanır.',
      'İkna etme, görüş bildirme ve nazikçe karşı çıkma kalıplarını sözlü iletişimde uygular.',
      'Farklı paydaşların bakış açılarını sentezleyerek ortak sonuç bildirgesi yazar.',
    ],
    materials: [
      'Ülke/Şehir profil kartları (ör. Kopenhag, İzmir, Tokyo, Nairobi)',
      'İngilizce müzakere kalıpları başvuru föyü',
      'Oylama kartları ve kürsü isimlikleri',
    ],
    timeline: [
      {
        phase: 'Ülke Brifingi & Konuşma Hazırlığı',
        durationMin: 20,
        zoneId: 'gelistirme',
        teacherAction: 'Her çifte bir şehir profili verir ve hedeflenen hedef dil yapılarını hatırlatır.',
        studentAction: 'Şehrin güçlü yönlerini ve bir çevre sorununu 3 dakikalık konuşma notuna dönüştürür.',
      },
      {
        phase: 'İkili Koalisyon Görüşmeleri',
        durationMin: 25,
        zoneId: 'etkilesim',
        teacherAction: 'Konuşma sırasında akıcılığı bölmeden küçük dil notları tutar.',
        studentAction: 'Diğer delegelerle bir araya gelerek ortak bir yeşil ulaşım veya geri dönüşüm önerisi üzerinde uzlaşır.',
      },
      {
        phase: 'Zirve Oturumu & Oylama',
        durationMin: 25,
        zoneId: 'sunum',
        teacherAction: 'Oturum başkanlığı yapar ve her delegasyona eşit söz hakkı tanır.',
        studentAction: 'Önerisini İngilizce sunar, soruları yanıtlar ve ortak bildirge maddelerini oylar.',
      },
      {
        phase: 'Dil Geri Bildirimi & Kapanış',
        durationMin: 10,
        zoneId: 'etkilesim',
        teacherAction: 'Zirve boyunca öne çıkan güçlü ifadeleri ve sık yapılan 2 gramer noktasını tahtada paylaşır.',
        studentAction: 'Kendi konuşma performansını 3 maddelik öz-değerlendirme kartında puanlar.',
      },
    ],
    rubric: [
      {
        criterion: 'Hedef Dil Akıcılığı',
        developing: 'Notlardan kelime kelime okur.',
        proficient: 'Anahtar kelimelere bakarak anlaşılır ve akıcı cümleler kurar.',
        exemplary: 'Doğaçlama sorulara uygun bağlaçlar ve ikna kalıplarıyla yanıt verir.',
      },
      {
        criterion: 'Müzakere ve İçerik',
        developing: 'Genel ifadeler kullanır, somut öneri sunmaz.',
        proficient: 'Atanan şehrin gerçekçi verilerine dayanan çözüm önerir.',
        exemplary: 'Farklı ülkelerin çıkarlarını dengeleyen uzlaştırıcı madde yazar.',
      },
    ],
    differentiation:
      'Konuşma başlangıcında destek gereken öğrenciler için cümle başlatıcı kartlar (Sentence Starters) sunulur; ileri düzey öğrenciler oturum raportörlüğü görevini alır.',
  },
];
