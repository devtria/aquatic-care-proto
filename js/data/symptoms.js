/**
 * Konfigurasi Terpusat Master Data Gejala (G01 - G39)
 *
 * CATATAN PENTING:
 * PRD mengelompokkan kode G01-G39 ke dalam 3 kategori besar dan mendefinisikan
 * aturan Forward Chaining (R01-R14), namun belum memuat tabel pemetaan resmi
 * satu-persatu antara setiap kode Gxx dengan teks label gejala baku.
 * Oleh karena itu, label gejala di bawah ini ditandai sebagai `PROVISIONAL_DUMMY`
 * berdasarkan deskripsi kategori PRD untuk keperluan simulasi prototype, dan
 * disimpan terpusat di file ini agar mudah diperbarui setelah validasi pakar.
 */

export const SYMPTOM_CATEGORIES = [
  {
    id: 'tubuh_kulit_sirip',
    title: 'Tubuh, Kulit, & Sirip',
    shortTitle: 'Tubuh & Sirip',
    description: 'Gejala visual yang tampak pada permukaan kulit, sisik, mata, mulut, dan sirip ikan.',
    icon: 'fish'
  },
  {
    id: 'perilaku_berenang',
    title: 'Perilaku & Cara Berenang',
    shortTitle: 'Perilaku',
    description: 'Perubahan aktivitas, posisi berenang, keseimbangan, atau respons terhadap lingkungan.',
    icon: 'activity'
  },
  {
    id: 'insang_nafas_nafsu',
    title: 'Insang, Pernapasan, & Nafsu Makan',
    shortTitle: 'Insang & Nafsu Makan',
    description: 'Tanda pada tutup insang, frekuensi bernapas, nafsu makan, dan kotoran ikan.',
    icon: 'wind'
  }
];

export const SYMPTOMS_DATA = [
  // Kategori 1: Tubuh, Kulit, & Sirip
  {
    id: 'G01',
    category: 'tubuh_kulit_sirip',
    label: 'Bintik putih kecil seperti taburan garam di tubuh atau sirip',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G03',
    category: 'tubuh_kulit_sirip',
    label: 'Perubahan warna tubuh atau warna tampak memudar',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G04',
    category: 'tubuh_kulit_sirip',
    label: 'Sirip menguncup atau tampak terlipat rapat',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G05',
    category: 'tubuh_kulit_sirip',
    label: 'Sirip atau ekor tampak rusak, robek, atau mulai membusuk',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G06',
    category: 'tubuh_kulit_sirip',
    label: 'Tepi sirip atau ekor memendek dengan pinggiran keputihan/kemerahan',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G07',
    category: 'tubuh_kulit_sirip',
    label: 'Bercak putih menyerupai kapas halus pada kulit atau sirip',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G10',
    category: 'tubuh_kulit_sirip',
    label: 'Luka atau lapisan keputihan di sekitar mulut',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G11',
    category: 'tubuh_kulit_sirip',
    label: 'Mata tampak keruh atau berlendir',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G12',
    category: 'tubuh_kulit_sirip',
    label: 'Perut atau tubuh tampak membengkak / kembung',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G13',
    category: 'tubuh_kulit_sirip',
    label: 'Sisik mengembang atau berdiri menyerupai buah nanas',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G14',
    category: 'tubuh_kulit_sirip',
    label: 'Mata menonjol keluar / tampak bengkak',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G15',
    category: 'tubuh_kulit_sirip',
    label: 'Luka terbuka atau borok pada kulit, insang, atau pangkal sirip',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G19',
    category: 'tubuh_kulit_sirip',
    label: 'Luka kecil kemerahan atau bekas tempelan pada kulit/sirip',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G20',
    category: 'tubuh_kulit_sirip',
    label: 'Bintik halus keemasan atau kekuningan seperti debu pada tubuh',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G26',
    category: 'tubuh_kulit_sirip',
    label: 'Kulit tampak mengelupas',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G27',
    category: 'tubuh_kulit_sirip',
    label: 'Sisik rontok atau lepas sebagian',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G29',
    category: 'tubuh_kulit_sirip',
    label: 'Pembengkakan lokal di area punggung atau pangkal tubuh',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G31',
    category: 'tubuh_kulit_sirip',
    label: 'Lendir berlebih atau lapisan keruh kekuningan pada kulit',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G33',
    category: 'tubuh_kulit_sirip',
    label: 'Iritasi atau bercak kemerahan pada permukaan kulit',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G34',
    category: 'tubuh_kulit_sirip',
    label: 'Terdapat lekukan atau cekungan tidak normal pada tubuh',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G35',
    category: 'tubuh_kulit_sirip',
    label: 'Kelainan bentuk tubuh atau tulang belakang/ekor melengkung',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G36',
    category: 'tubuh_kulit_sirip',
    label: 'Parasit eksternal tipis menyerupai jarum/benang terlihat di tubuh',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G37',
    category: 'tubuh_kulit_sirip',
    label: 'Parasit pipih atau menempel jelas pada kulit/sirip',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G38',
    category: 'tubuh_kulit_sirip',
    label: 'Benjolan atau kista kecil pada kulit, sirip, atau insang',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G39',
    category: 'tubuh_kulit_sirip',
    label: 'Titik/parasit kecil keputihan menempel di area insang',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },

  // Kategori 2: Perilaku & Cara Berenang
  {
    id: 'G08',
    category: 'perilaku_berenang',
    label: 'Ikan tampak lemas, lesu, atau kurang aktif',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G21',
    category: 'perilaku_berenang',
    label: 'Gangguan keseimbangan, berenang miring, atau terbalik',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G22',
    category: 'perilaku_berenang',
    label: 'Menggesekkan tubuh ke benda/dinding wadah (flashing)',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G28',
    category: 'perilaku_berenang',
    label: 'Sering berdiam diri di dasar wadah',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G30',
    category: 'perilaku_berenang',
    label: 'Sering mengapung atau bertahan di permukaan air',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },

  // Kategori 3: Insang, Pernapasan, & Nafsu Makan
  {
    id: 'G02',
    category: 'insang_nafas_nafsu',
    label: 'Penurunan nafsu makan atau menolak pakan',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G09',
    category: 'insang_nafas_nafsu',
    label: 'Gangguan pernapasan atau tampak terengah-engah',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: true
  },
  {
    id: 'G16',
    category: 'insang_nafas_nafsu',
    label: 'Kotoran putih memanjang atau menggumpal',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G17',
    category: 'insang_nafas_nafsu',
    label: 'Pembengkakan atau kerusakan jaringan insang',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: true
  },
  {
    id: 'G18',
    category: 'insang_nafas_nafsu',
    label: 'Ketidaknormalan tutup insang (operculum terbuka/tidak menutup rapat)',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G23',
    category: 'insang_nafas_nafsu',
    label: 'Sembelit atau sulit buang kotoran',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  },
  {
    id: 'G24',
    category: 'insang_nafas_nafsu',
    label: 'Insang tampak kemerahan meradang atau berubah warna tidak wajar',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: true
  },
  {
    id: 'G25',
    category: 'insang_nafas_nafsu',
    label: 'Pergerakan tutup insang sangat cepat',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: true
  },
  {
    id: 'G32',
    category: 'insang_nafas_nafsu',
    label: 'Kesulitan bernapas atau iritasi area insang saat beraktivitas',
    mappingStatus: 'PROVISIONAL_DUMMY',
    isWaterQualitySign: false
  }
];

export const DURATION_OPTIONS = [
  { id: 'BARU', label: 'Baru (0–1 hari)', defaultDays: 1, rangeText: '0–1 hari' },
  { id: 'BEBERAPA_HARI', label: 'Beberapa Hari (2–4 hari)', defaultDays: 3, rangeText: '2–4 hari' },
  { id: 'LAMA', label: 'Lama (> 4 hari)', defaultDays: 7, rangeText: '> 4 hari (mis. 5–14 hari)' }
];

export function getSymptomById(id) {
  return SYMPTOMS_DATA.find((s) => s.id === id) || null;
}
