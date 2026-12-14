/**
 * Data Dummy Awal untuk Simulasi Dashboard, Riwayat, Pemantauan, Edukasi, dan Skenario Demo.
 */

export const DEMO_SCENARIOS = [
  {
    id: 'SCENARIO_1',
    title: 'Skenario 1 — Aturan Terpenuhi Penuh',
    subtitle: 'Input gejala: G01, G02, G22 → Kandidat P01 (Rule R01) — Terpenuhi Penuh',
    fishName: 'Ruby (Simulasi)',
    speciesId: 'IKN01', // Betta splendens
    lifeStage: 'ADULT',
    lengthCm: 30,
    widthCm: 20,
    waterHeightCm: 20,
    manualVolume: null,
    enrichment: 'MINIMAL',
    durationPreset: 'BEBERAPA_HARI',
    durationDays: 3,
    symptoms: ['G01', 'G02', 'G22']
  },
  {
    id: 'SCENARIO_2',
    title: 'Skenario 2 — Kandidat Terdekat',
    subtitle: 'Input gejala: G07 → Kandidat terdekat P03 (Rule R03) — Gejala Belum Lengkap',
    fishName: 'Milo (Simulasi)',
    speciesId: 'IKN02', // Guppy
    lifeStage: 'JUVENILE',
    lengthCm: 35,
    widthCm: 25,
    waterHeightCm: 22,
    manualVolume: null,
    enrichment: 'MEMADAI',
    durationPreset: 'BARU',
    durationDays: 1,
    symptoms: ['G07']
  },
  {
    id: 'SCENARIO_3',
    title: 'Skenario 3 — Ikan Corydoras (Safety Guardrail)',
    subtitle: 'Spesies: Corydoras (Tanpa Sisik) — Menampilkan peringatan khusus SOL05 HINDARI',
    fishName: 'Kori (Simulasi)',
    speciesId: 'IKN06', // Corydoras
    lifeStage: 'ADULT',
    lengthCm: 45,
    widthCm: 30,
    waterHeightCm: 25,
    manualVolume: null,
    enrichment: 'MINIMAL',
    durationPreset: 'BEBERAPA_HARI',
    durationDays: 3,
    symptoms: ['G05', 'G06', 'G28']
  },
  {
    id: 'SCENARIO_4',
    title: 'Skenario 4 — Beberapa Kandidat Terurut',
    subtitle: 'Input gejala: G32, G39, G09 → Menampilkan beberapa kandidat penyakit secara terurut',
    fishName: 'Neon-01 (Simulasi)',
    speciesId: 'IKN05', // Neon Tetra
    lifeStage: 'ADULT',
    lengthCm: 40,
    widthCm: 25,
    waterHeightCm: 25,
    manualVolume: null,
    enrichment: 'KOSONG_BARREN',
    durationPreset: 'LAMA',
    durationDays: 6,
    symptoms: ['G32', 'G39', 'G09']
  }
];

export const EDUCATION_TIPS = [
  {
    id: 'EDU01',
    tag: 'Kualitas Air',
    title: 'Mengapa Deklorinasi & Samakan Suhu Itu Wajib?',
    summary:
      'Air keran sering mengandung klorin yang merusak insang ikan kecil. Selalu gunakan anti-klorin atau endapkan air dan samakan suhunya sebelum penggantian air parsial 25–50%.'
  },
  {
    id: 'EDU02',
    tag: 'Safety Guardrail',
    title: 'Hati-Hati Garam Ikan pada Ikan Tanpa Sisik & Bersisik Halus',
    summary:
      'Corydoras tidak memiliki sisik sejati sehingga sangat sensitif terhadap garam ikan dosis standar. Neon Tetra dan Rasbora juga membutuhkan pendekatan konservatif.'
  },
  {
    id: 'EDU03',
    tag: 'Kesejahteraan Ikan',
    title: 'Pengaruh Ukuran Wadah & Pengayaan Lingkungan',
    summary:
      'Wadah yang terlalu sempit atau kosong (barren) tanpa tempat berlindung meningkatkan stres ikan, menurunkan imun, dan memicu perilaku berenang abnormal.'
  },
  {
    id: 'EDU04',
    tag: 'Prinsip Pemula',
    title: 'Jangan Memberi Obat Sembarangan Sebelum Gejala Jelas',
    summary:
      'Penggunaan obat tanpa indikasi tepat berisiko memperparah kerusakan organ/insang dan memicu resistensi. Perbaikan kualitas air sering menjadi langkah pertama yang paling aman.'
  }
];

export const INITIAL_HISTORY = [
  {
    id: 'HIS-1001',
    date: '2026-12-10T09:30:00',
    fishName: 'Biru',
    speciesId: 'IKN01',
    lifeStage: 'ADULT',
    vAir: 10.2,
    enrichment: 'MINIMAL',
    symptoms: ['G01', 'G02', 'G22'],
    durationDays: 3,
    topDiseaseId: 'P01',
    topRuleId: 'R01',
    matchRatio: 77.5,
    ruleStatus: 'TERPENUHI_PENUH',
    urgencyScore: 68.4,
    urgencyCategory: 'Karantina Terpantau',
    sTurunan: 5.5,
    statusLabel: 'Dalam Karantina'
  },
  {
    id: 'HIS-1002',
    date: '2026-12-08T16:15:00',
    fishName: 'Panda-1',
    speciesId: 'IKN06',
    lifeStage: 'ADULT',
    vAir: 28.69,
    enrichment: 'MEMADAI',
    symptoms: ['G05', 'G06', 'G28'],
    durationDays: 2,
    topDiseaseId: 'P02',
    topRuleId: 'R02',
    matchRatio: 80.0,
    ruleStatus: 'TERPENUHI_PENUH',
    urgencyScore: 76.2,
    urgencyCategory: 'Darurat / Prioritas Tinggi',
    sTurunan: 7.0,
    statusLabel: 'Perlu Evaluasi Ulang'
  },
  {
    id: 'HIS-1003',
    date: '2026-12-05T11:00:00',
    fishName: 'Kuning',
    speciesId: 'IKN02',
    lifeStage: 'JUVENILE',
    vAir: 16.36,
    enrichment: 'MEMADAI',
    symptoms: ['G07'],
    durationDays: 1,
    topDiseaseId: 'P03',
    topRuleId: 'R03',
    matchRatio: 35.0,
    ruleStatus: 'KANDIDAT_TERDEKAT',
    urgencyScore: 28.5,
    urgencyCategory: 'Pantau & Perbaikan Kualitas Air',
    sTurunan: 4.5,
    statusLabel: 'Selesai Dipantau'
  }
];

export const INITIAL_MONITORING = [
  {
    id: 'MON-201',
    fishName: 'Biru',
    speciesId: 'IKN01',
    diseaseId: 'P01',
    lastCondition: 'Bintik putih mulai berkurang, nafsu makan membaik',
    lastCheckedDate: '2026-12-11',
    status: 'Karantina Terpantau',
    nextEvaluation: 'Hari ini, 19:00',
    checklist: [
      { id: 'c1', label: 'Penggantian air parsial 25–30% (suhu sama & deklorinasi)', done: true },
      { id: 'c2', label: 'Cek nafsu makan dan respons gerak di permukaan', done: false },
      { id: 'c3', label: 'Amati apakah bintik putih berkurang atau menyebar', done: false },
      { id: 'c4', label: 'Bersihkan sisa pakan dari dasar wadah', done: true }
    ],
    notes: [
      { date: '2026-12-11 08:30', text: 'Air diganti 25%, ikan lebih aktif berenang.' },
      { date: '2026-12-10 19:00', text: 'Dipindahkan ke wadah karantina 10 L dengan pengayaan minimal.' }
    ]
  },
  {
    id: 'MON-202',
    fishName: 'Panda-1',
    speciesId: 'IKN06',
    diseaseId: 'P02',
    lastCondition: 'Tepi sirip ekor masih sedikit kemerahan, berdiam di dasar',
    lastCheckedDate: '2026-12-11',
    status: 'Prioritas Tinggi (Tanpa Garam)',
    nextEvaluation: 'Hari ini, 20:00',
    checklist: [
      { id: 'c1', label: 'Penggantian air parsial 30% dengan air terdeklorinasi (SOL02)', done: false },
      { id: 'c2', label: 'Pastikan aerasi lembut (SOL03) berjalan baik', done: true },
      { id: 'c3', label: 'Periksa kondisi sungut (barbel) dan dasar wadah halus', done: true },
      { id: 'c4', label: 'Pastikan TIDAK ada penambahan garam ikan dosis standar (SOL05)', done: true }
    ],
    notes: [
      { date: '2026-12-11 10:00', text: 'Aerasi diatur lembut, dasar wadah bersih tanpa sisa pelet.' }
    ]
  }
];
