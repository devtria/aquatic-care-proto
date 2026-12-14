/**
 * Data Master Spesies Ikan Hias Air Tawar Kecil (IKN01 - IKN08)
 * CATATAN: Nilai S_dasar dan V_min_spesies belum ditetapkan secara eksplisit dalam PRD,
 * sehingga nilai di bawah ini adalah DATA DUMMY / SIMULASI untuk keperluan demonstrasi prototype.
 */

export const SPECIES_DATA = [
  {
    id: 'IKN01',
    name: 'Betta splendens (Cupang)',
    commonName: 'Cupang',
    scientificName: 'Betta splendens',
    morphologyGroup: 'labirin',
    morphologyLabel: 'Organ Labirin',
    sDasarDummy: 4.5, // SIMULASI / DUMMY
    vMinDummy: 10,    // Liter, SIMULASI / DUMMY
    shortNote: 'Memiliki organ labirin untuk mengambil oksigen langsung dari permukaan air.',
    guardrails: {
      badge: 'Organ Labirin — Perhatikan Arus, Permukaan, & Ruang Wadah',
      severity: 'warning',
      rules: [
        'Batasi arus atau aliran filter terlalu deras: sirip panjang Cupang mudah lelah saat melawan arus kuat, sehingga ikan sulit berenang ke permukaan dan lebih cepat stres (gunakan pengatur arus atau spons pelindung outlet).',
        'Pastikan akses ke permukaan air tidak terhalang: Cupang memiliki organ labirin untuk mengambil oksigen langsung dari udara; jangan menutup permukaan penuh dengan tanaman apung atau tutup rapat tanpa celah udara.',
        'Perbaiki ukuran dan pengayaan wadah: wadah terlalu sempit (<10 L) atau kosong/barren tanpa tempat berlindung memicu stres kronis, perilaku stereotipi (menabrak dinding/diam di sudut), dan mempercepat penurunan kualitas air (lonjakan amonia/nitrit).'
      ],
      sol05Status: 'BERSYARAT',
      sol05Note: 'Garam ikan tidak boleh diberikan rutin di wadah utama; gunakan hanya jika terindikasi pada wadah karantina terpisah dengan pemantauan ketat.'
    }
  },
  {
    id: 'IKN02',
    name: 'Guppy',
    commonName: 'Guppy',
    scientificName: 'Poecilia reticulata',
    morphologyGroup: 'euryhaline',
    morphologyLabel: 'Euryhaline / Poeciliidae',
    sDasarDummy: 4.0, // SIMULASI / DUMMY
    vMinDummy: 15,    // Liter, SIMULASI / DUMMY
    shortNote: 'Ikan aktif berkelompok; fase burayak (fry) jauh lebih sensitif dibanding dewasa.',
    guardrails: {
      badge: 'Poeciliidae — Perhatikan Fase Hidup, Salinitas, & Sisa Pakan',
      severity: 'info',
      rules: [
        'Bedakan ketahanan berdasarkan fase hidup: burayak (fry) dan ikan muda jauh lebih sensitif terhadap perubahan parameter air dan salinitas dibanding Guppy dewasa.',
        'Hindari perubahan salinitas dan suhu air secara mendadak saat penggantian air atau karantina karena dapat memicu syok osmotik pada insang dan kulit.',
        'Cegah penumpukan sisa pakan di dasar wadah: Guppy aktif makan namun sisa pakan yang membusuk cepat menaikkan amonia dan memicu infeksi bakteri sekunder.'
      ],
      sol05Status: 'BERSYARAT',
      sol05Note: 'Toleransi dewasa berbeda dengan fry; hindari perubahan salinitas mendadak.'
    }
  },
  {
    id: 'IKN03',
    name: 'Molly',
    commonName: 'Molly',
    scientificName: 'Poecilia sphenops',
    morphologyGroup: 'euryhaline',
    morphologyLabel: 'Euryhaline / Poeciliidae',
    sDasarDummy: 4.0, // SIMULASI / DUMMY
    vMinDummy: 20,    // Liter, SIMULASI / DUMMY
    shortNote: 'Membutuhkan ruang gerak cukup dan stabilitas suhu serta salinitas.',
    guardrails: {
      badge: 'Poeciliidae — Stabilitas Suhu & Salinitas',
      severity: 'info',
      rules: [
        'Bedakan toleransi salinitas antarspesies (Molly dan Guppy memiliki batas berbeda) serta antara fase fry dan dewasa.',
        'Hindari perubahan salinitas dan suhu air secara mendadak.',
        'Perhatikan sisa pakan agar tidak menurunkan kualitas air secara cepat.'
      ],
      sol05Status: 'BERSYARAT',
      sol05Note: 'Perubahan salinitas mendadak berisiko menimbulkan stres osmotik, terutama pada fry.'
    }
  },
  {
    id: 'IKN04',
    name: 'Platy',
    commonName: 'Platy',
    scientificName: 'Xiphophorus maculatus',
    morphologyGroup: 'euryhaline',
    morphologyLabel: 'Euryhaline / Poeciliidae',
    sDasarDummy: 3.5, // SIMULASI / DUMMY
    vMinDummy: 20,    // Liter, SIMULASI / DUMMY
    shortNote: 'Relatif adaptif, namun sensitif terhadap penumpukan limbah organik dan suhu ekstrem.',
    guardrails: {
      badge: 'Poeciliidae — Jaga Kebersihan & Stabilitas',
      severity: 'info',
      rules: [
        'Perhatikan perbedaan ketahanan fase fry/juvenile dibandingkan ikan dewasa.',
        'Hindari perubahan salinitas dan suhu air secara mendadak.',
        'Atur pemberian pakan secukupnya dan bersihkan sisa pakan untuk menjaga kualitas air.'
      ],
      sol05Status: 'BERSYARAT',
      sol05Note: 'Gunakan hanya secara bertahap dan hindari perubahan parameter mendadak.'
    }
  },
  {
    id: 'IKN05',
    name: 'Neon Tetra',
    commonName: 'Neon Tetra',
    scientificName: 'Paracheirodon innesi',
    morphologyGroup: 'bersisik_halus',
    morphologyLabel: 'Bersisik Halus',
    sDasarDummy: 6.5, // SIMULASI / DUMMY
    vMinDummy: 25,    // Liter, SIMULASI / DUMMY
    shortNote: 'Ikan bersisik halus yang sensitif terhadap perubahan parameter air dan bahan kimia.',
    guardrails: {
      badge: 'Bersisik Halus — Mode Konservatif Bahan Kimia & Stabilitas Air',
      severity: 'warning',
      rules: [
        'Terapkan mode konservatif untuk perlakuan kimia maupun garam ikan (status BERSYARAT atau hindari bila tidak mutlak): kulit bersisik halus sangat mudah teriritasi zat kimia.',
        'Hindari perubahan suhu, pH, atau kesadahan air secara mendadak karena Neon Tetra rentan mengalami syok parameter saat penggantian air terlalu besar sekaligus.',
        'Waspadai iritasi kulit dan jaringan insang halus akibat paparan amonia/nitrit maupun obat; prioritaskan penggantian air parsial bertahap dengan air terdeklorinasi.'
      ],
      sol05Status: 'HINDARI / KONSERVATIF',
      sol05Note: 'Bersisik halus: hindari dosis standar; prioritaskan perbaikan kualitas air.'
    }
  },
  {
    id: 'IKN06',
    name: 'Corydoras',
    commonName: 'Corydoras',
    scientificName: 'Corydoras sp.',
    morphologyGroup: 'tanpa_sisik',
    morphologyLabel: 'Tanpa Sisik (Scaleless)',
    sDasarDummy: 7.0, // SIMULASI / DUMMY
    vMinDummy: 25,    // Liter, SIMULASI / DUMMY
    shortNote: 'Ikan dasar tanpa sisik sejati; sangat sensitif terhadap garam ikan dan obat keras.',
    guardrails: {
      badge: 'PERINGATAN KHUSUS: Ikan Tanpa Sisik (Scaleless)',
      severity: 'danger',
      rules: [
        'HINDARI garam ikan standar (SOL05) pada dosis biasa dan obat keras: Corydoras tidak memiliki sisik pelindung sejati sehingga kulitnya langsung terpapar garam/bahan kimia dan sangat rentan mengalami iritasi maupun dehidrasi osmotik.',
        'Prioritaskan perbaikan kualitas air (SOL02): lakukan penggantian air parsial terukur dengan air yang sudah dideklorinasi dan disamakan suhunya untuk menurunkan beban bakteri/amonia secara aman.',
        'Prioritaskan aerasi lembut (SOL03) agar kadar oksigen terlarut tetap tinggi di zona dasar tempat Corydoras beraktivitas tanpa menciptakan arus yang melelahkan.',
        'Gunakan dasar wadah (substrat) yang halus dan bersih: pasir atau kerikil tajam serta kotoran menumpuk di dasar mudah melukai sungut (barbel) dan perut Corydoras.'
      ],
      sol05Status: 'HINDARI',
      sol05Note: 'SOL05 DILARANG / HINDARI pada dosis biasa karena kulit tanpa sisik sangat rentan dehidrasi osmotik.'
    }
  },
  {
    id: 'IKN07',
    name: 'Danio',
    commonName: 'Danio (Zebra Danio)',
    scientificName: 'Danio rerio',
    morphologyGroup: 'standar',
    morphologyLabel: 'Ikan Perenang Aktif',
    sDasarDummy: 3.5, // SIMULASI / DUMMY
    vMinDummy: 20,    // Liter, SIMULASI / DUMMY
    shortNote: 'Perenang aktif yang membutuhkan ruang renang horizontal dan oksigen terlarut baik.',
    guardrails: {
      badge: 'Perenang Aktif — Kebutuhan Oksigen & Ruang',
      severity: 'info',
      rules: [
        'Pastikan wadah memiliki ruang renang horizontal memadai dan tutup agar tidak melompat saat stres.',
        'Jaga kadar oksigen terlarut dengan aerasi yang baik.',
        'Tetap lakukan penyamaan suhu dan deklorinasi sebelum setiap penggantian air.'
      ],
      sol05Status: 'BERSYARAT',
      sol05Note: 'Gunakan hanya bila terindikasi jelas dan tetap utamakan kualitas air.'
    }
  },
  {
    id: 'IKN08',
    name: 'Rasbora',
    commonName: 'Rasbora (Harlequin)',
    scientificName: 'Trigonostigma heteromorpha',
    morphologyGroup: 'bersisik_halus',
    morphologyLabel: 'Bersisik Halus',
    sDasarDummy: 6.0, // SIMULASI / DUMMY
    vMinDummy: 20,    // Liter, SIMULASI / DUMMY
    shortNote: 'Ikan bersisik halus yang sensitif terhadap fluktuasi kualitas air dan bahan kimia.',
    guardrails: {
      badge: 'Bersisik Halus — Mode Konservatif Bahan Kimia',
      severity: 'warning',
      rules: [
        'Gunakan mode konservatif untuk perlakuan kimia/garam (status BERSYARAT atau dihindari bila tidak mutlak).',
        'Hindari perubahan parameter air (suhu dan pH) secara mendadak.',
        'Waspadai potensi iritasi kulit dan insang yang sensitif terhadap zat kimia atau lonjakan nitrit/amonia.'
      ],
      sol05Status: 'HINDARI / KONSERVATIF',
      sol05Note: 'Bersisik halus: hindari perlakuan kimia keras; fokus pada stabilitas kualitas air.'
    }
  }
];

export const UNIVERSAL_GUARDRAILS = [
  'Jangan menggunakan obat ikan sembarangan (SOL08) sebelum gejala inti dipastikan — penggunaan obat tanpa dasar diagnosa berisiko memperburuk stres dan memicu resistensi.',
  'Wajib menyamakan suhu air baru dengan air wadah serta melakukan deklorinasi (anti-klorin/endapkan air) sebelum penggantian air parsial.',
  'Catatan: Prototype ini tidak menyediakan dosis obat/garam aktual yang tervalidasi pakar; konsultasikan dengan dokter hewan/pakar perikanan untuk terapi lanjutan.'
];

export const LIFE_STAGES = [
  { id: 'FRY', label: 'Fry (Burayak / Anakan Kecil)', deltaDummy: 0.5, note: 'Paling sensitif terhadap perubahan parameter air' },
  { id: 'JUVENILE', label: 'Juvenile (Ikan Muda)', deltaDummy: 0.5, note: 'Masih dalam masa pertumbuhan dan cukup sensitif' },
  { id: 'ADULT', label: 'Adult (Dewasa)', deltaDummy: 0.0, note: 'Toleransi relatif lebih stabil dibanding fry/juvenile' }
];

export const ENRICHMENT_OPTIONS = [
  { id: 'KOSONG_BARREN', label: 'Kosong / Barren', desc: 'Wadah polos tanpa tanaman atau tempat berlindung', deltaDummy: 1.0 },
  { id: 'MINIMAL', label: 'Minimal', desc: 'Sedikit dekorasi atau 1–2 tempat berlindung sederhana', deltaDummy: 0.5 },
  { id: 'MEMADAI', label: 'Memadai', desc: 'Ada tanaman air/tempat berlindung dan ruang gerak cukup', deltaDummy: 0.0 }
];

export function getSpeciesById(id) {
  return SPECIES_DATA.find((s) => s.id === id) || null;
}
