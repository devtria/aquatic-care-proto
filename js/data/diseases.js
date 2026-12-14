/**
 * Master Data Penyakit Ikan Hias Air Tawar Kecil (P01 - P14)
 * Mengacu pada Tabel 3.1 PRD AquaCare Guide v1.5
 */

export const DISEASES_DATA = [
  {
    id: 'P01',
    name: 'Bintik Putih',
    technicalTerm: 'White Spot / Ichthyophthirius multifiliis (Ich)',
    causeGroup: 'Parasit Protozoa',
    description:
      'Infeksi ektoparasit protozoa yang menimbulkan bintik-bintik putih kecil seperti taburan garam pada kulit, sirip, dan insang ikan. Sering dipicu oleh penurunan suhu mendadak atau stres lingkungan.',
    initialSteps: [
      'Amati intensitas bintik putih dan frekuensi ikan menggesekkan tubuh ke benda (flashing).',
      'Lakukan perbaikan kualitas air secara bertahap dengan menyamakan suhu air baru terlebih dahulu.',
      'Pastikan aerasi lembut berjalan stabil karena parasit dapat mengganggu pernapasan insang.'
    ],
    isolationAdvice:
      'Sangat disarankan memindahkan ikan ke wadah karantina terpisah agar tidak menular ke ikan lain di akuarium utama, dengan peralatan (jaring/selang) yang dipisahkan.',
    waterQualityManagement:
      'Jaga kestabilan suhu air agar tidak fluktuatif, bersihkan kotoran di dasar wadah (siphon), dan pastikan kadar amonia/nitrit tetap rendah.',
    waterChangeInfo:
      'Penggantian air parsial 25–30% secara bertahap membantu mengurangi fase bebas parasit di kolom air. Gunakan kalkulator volume untuk menghitung liter air pengganti.',
    safetyWarnings: [
      'Jangan menaikkan suhu atau menambahkan garam ikan secara mendadak tanpa melihat profil spesies.',
      'Hindari mencampur beberapa jenis obat sekaligus tanpa konfirmasi pakar.'
    ],
    avoidList: [
      'Mengganti 100% air secara mendadak (risiko syok osmotik dan suhu).',
      'Menggunakan jaring yang sama antara wadah sakit dan wadah sehat.',
      'Memberikan garam dosis standar pada ikan tanpa sisik seperti Corydoras.'
    ]
  },
  {
    id: 'P02',
    name: 'Busuk Sirip dan Ekor',
    technicalTerm: 'Fin Rot / Tail Rot',
    causeGroup: 'Bakteri / Lingkungan',
    description:
      'Kerusakan jaringan tepi sirip atau ekor yang tampak robek, memendek, atau membusuk, umumnya berkaitan dengan kualitas air yang menurun, penumpukan limbah organik, atau stres.',
    initialSteps: [
      'Periksa kondisi kebersihan air, filter, dan sisa pakan yang mengendap di dasar wadah.',
      'Lakukan penggantian air parsial menggunakan air yang sudah dideklorinasi dan disamakan suhunya.',
      'Kurangi faktor pemicu stres seperti arus terlalu deras atau dekorasi tajam yang melukai sirip.'
    ],
    isolationAdvice:
      'Isolasi disarankan jika ikan digigit oleh ikan lain (fin nipping) atau bila kerusakan sirip berlanjut agar pemulihan lebih terpantau.',
    waterQualityManagement:
      'Fokus utama adalah perbaikan kualitas air (SOL02): bersihkan sisa pakan, jaga filtrasi tetap lembut, dan pantau kejernihan air.',
    waterChangeInfo:
      'Penggantian air parsial 25–40% secara rutin dan lembut membantu menekan beban bakteri oportunistik di air.',
    safetyWarnings: [
      'Jangan langsung memberikan antibiotik/obat keras jika perbaikan kualitas air belum dilakukan.',
      'Pada Betta splendens, pastikan arus filter tidak terlalu kuat agar sirip tidak semakin lelah.'
    ],
    avoidList: [
      'Membiarkan sisa pakan membusuk di dasar wadah.',
      'Menempatkan ornamen plastik tajam yang dapat merobek sirip.',
      'Overfeeding selama masa pemulihan.'
    ]
  },
  {
    id: 'P03',
    name: 'Infeksi Jamur Kulit',
    technicalTerm: 'Saprolegniasis / Cotton Wool Fungus',
    causeGroup: 'Jamur / Oomycetes',
    description:
      'Pertumbuhan serabut putih halus menyerupai kapas pada kulit, sirip, atau luka terbuka ikan. Sering muncul sebagai infeksi sekunder setelah ikan mengalami luka fisik atau stres suhu dingin.',
    initialSteps: [
      'Pisahkan ikan yang memiliki bercak kapas ke wadah karantina bersih.',
      'Periksa apakah ada luka fisik akibat benda tajam atau perkelahian antarikan.',
      'Pastikan air wadah bersih, beroksigen cukup, dan bersuhu stabil.'
    ],
    isolationAdvice:
      'Karantina terpantau sangat dianjurkan untuk mencegah penyebaran spora dan memudahkan pengamatan pertumbuhan bercak kapas.',
    waterQualityManagement:
      'Jaga kebersihan wadah, hindari penumpukan bahan organik, dan pertahankan aerasi lembut (SOL03).',
    waterChangeInfo:
      'Lakukan penggantian air parsial 25–35% dengan air bersih yang telah dideklorinasi dan bersuhu sama.',
    safetyWarnings: [
      'Bercak putih kapas bisa mirip dengan infeksi bakteri Kolumnaris pada mulut/kulit; pantau gejala pembeda.',
      'Hindari penanganan kasar dengan tangan kering agar lapisan lendir pelindung ikan tidak rusak.'
    ],
    avoidList: [
      'Mengelupas paksa lapisan kapas dari tubuh ikan (dapat memperparah luka terbuka).',
      'Menggunakan bahan kimia keras pada ikan bersisik halus atau tanpa sisik.'
    ]
  },
  {
    id: 'P04',
    name: 'Kolumnaris',
    technicalTerm: 'Columnaris / Cotton Mouth Disease (Flavobacterium columnare)',
    causeGroup: 'Bakteri',
    description:
      'Infeksi bakteri yang sering menyerang area mulut, kulit, insang, atau pangkal sirip dengan luka atau lapisan keputihan/keabu-abuan. Dapat berkembang cepat bila kualitas air buruk.',
    initialSteps: [
      'Segera pisahkan ikan ke wadah karantina terpisah untuk mencegah penularan cepat.',
      'Perbaiki kualitas air dan tingkatkan aerasi lembut untuk membantu pernapasan.',
      'Pantau apakah luka meluas ke area insang atau mengganggu nafsu makan.'
    ],
    isolationAdvice:
      'Karantina wajib dilakukan sesegera mungkin karena bakteri ini cukup menular di dalam wadah padat.',
    waterQualityManagement:
      'Hindari suhu air yang terlalu panas dan jaga kadar oksigen terlarut serta kebersihan dasar wadah.',
    waterChangeInfo:
      'Lakukan penggantian air parsial 30–50% secara hati-hati dengan penyamaan suhu dan deklorinasi.',
    safetyWarnings: [
      'Jika mengenai area insang dan ikan tampak terengah-engah, tingkatkan kewaspadaan sebagai kondisi prioritas tinggi.',
      'Jangan menggunakan obat sembarangan tanpa konsultasi apabila gejala belum terkonfirmasi.'
    ],
    avoidList: [
      'Menunda isolasi saat ikan menunjukkan luka mulut dan lesu berat.',
      'Menambah kepadatan ikan di wadah yang sama.'
    ]
  },
  {
    id: 'P05',
    name: 'Sisik Nanas / Bengkak Tubuh',
    technicalTerm: 'Dropsy / Edema',
    causeGroup: 'Bakteri / Gangguan Organ / Kualitas Air',
    description:
      'Kondisi pembengkakan tubuh akibat penumpukan cairan di rongga tubuh sehingga sisik tampak mengembang berdiri seperti buah nanas. Umumnya menandakan gangguan organ internal atau infeksi sistemik serius.',
    initialSteps: [
      'Segera pindahkan ikan ke wadah karantina yang tenang, dangkal, dan beroksigen baik.',
      'Hentikan pemberian pakan sementara (puasa singkat 1–2 hari) sambil mengevaluasi kondisi perut.',
      'Perbaiki kualitas air secara menyeluruh dan hindari manipulasi fisik yang menekan tubuh ikan.'
    ],
    isolationAdvice:
      'Karantina terpisah sangat disarankan agar ikan tidak stres oleh ikan lain dan kualitas air dapat dikontrol ketat.',
    waterQualityManagement:
      'Pertahankan air sangat bersih, bebas amonia/nitrit, dengan aerasi lembut dan suhu stabil.',
    waterChangeInfo:
      'Penggantian air parsial 25–30% secara perlahan dengan air bersih terdeklorinasi.',
    safetyWarnings: [
      'Sisik nanas merupakan kondisi dengan tingkat keparahan tinggi; konsultasi ke dokter hewan/ahli perikanan sangat dianjurkan.',
      'Jangan menekan atau memencet perut ikan.'
    ],
    avoidList: [
      'Memberi pakan berlebih saat perut ikan membengkak.',
      'Menggunakan garam ikan sembarangan pada ikan tanpa sisik (Corydoras) atau bersisik halus.'
    ]
  },
  {
    id: 'P06',
    name: 'Insang Merah dan Bermasalah',
    technicalTerm: 'Gill Inflammation / Gill Rot / Gill Disorder',
    causeGroup: 'Bakteri / Parasit / Kualitas Air',
    description:
      'Peradangan atau kerusakan pada jaringan insang yang ditandai dengan insang kemerahan/pucat, pembengkakan, dan pergerakan tutup insang sangat cepat. Sangat sering berkaitan dengan keracunan amonia/nitrit atau parasit insang.',
    initialSteps: [
      'Lakukan penggantian air parsial segera (25–50%) dengan air baru yang sudah dideklorinasi dan disamakan suhunya.',
      'Berikan aerasi lembut (SOL03) untuk membantu pasokan oksigen terlarut.',
      'Hentikan pemberian pakan sementara untuk menekan produksi amonia baru.'
    ],
    isolationAdvice:
      'Jika hanya satu ikan yang terdampak, pindahkan ke karantina; jika seluruh akuarium terengah-engah, fokuskan perbaikan kualitas air akuarium utama.',
    waterQualityManagement:
      'Prioritas utama adalah menurunkan potensi amonia/nitrit dan memastikan oksigen terlarut cukup.',
    waterChangeInfo:
      'Penggantian air parsial 30–50% secara bertahap dengan deklorinasi wajib.',
    safetyWarnings: [
      'Gangguan insang membuat ikan sangat rentan kekurangan oksigen dan stres akut.',
      'Jangan menambahkan bahan kimia yang dapat mengiritasi jaringan insang lebih lanjut.'
    ],
    avoidList: [
      'Mengisi air keran langsung tanpa deklorinasi (klorin merusak insang).',
      'Memberikan pakan berat saat ikan bernapas cepat.'
    ]
  },
  {
    id: 'P07',
    name: 'Mata Bengkak',
    technicalTerm: 'Pop Eye (Exophthalmia)',
    causeGroup: 'Bakteri / Trauma / Kualitas Air',
    description:
      'Pembengkakan pada satu atau kedua bola mata yang tampak menonjol keluar, terkadang disertai kekeruhan. Dapat dipicu benturan fisik (satu mata) atau kualitas air buruk/infeksi (kedua mata).',
    initialSteps: [
      'Evaluasi apakah pembengkakan terjadi pada satu mata (sering trauma) atau kedua mata (sering kualitas air/infeksi).',
      'Lakukan perbaikan kualitas air secara bertahap dan bersihkan wadah dari ornamen tajam.',
      'Berikan lingkungan tenang agar ikan tidak menabrak dinding wadah.'
    ],
    isolationAdvice:
      'Pindahkan ke wadah karantina bila pembengkakan terjadi pada kedua mata atau ikan kesulitan melihat pakan.',
    waterQualityManagement:
      'Jaga kebersihan air (SOL02), minimalkan nitrat/amonia, dan pastikan pencahayaan tidak terlalu menyilaukan.',
    waterChangeInfo:
      'Penggantian air parsial 25–35% secara teratur dengan air terdeklorinasi.',
    safetyWarnings: [
      'Jangan menyentuh atau mencoba mengeluarkan cairan di sekitar mata ikan.',
      'Pantau munculnya gejala lain seperti perut bengkak atau lesu berat.'
    ],
    avoidList: [
      'Menangkap ikan dengan jaring kasar yang dapat melukai mata yang menonjol.',
      'Membiarkan kualitas air keruh.'
    ]
  },
  {
    id: 'P08',
    name: 'Bintik Emas',
    technicalTerm: 'Velvet / Piscinoodinium / Oodinium',
    causeGroup: 'Parasit Dinoflagellata',
    description:
      'Infeksi parasit halus yang memberi tampilan seperti lapisan debu keemasan atau kecokelatan pada tubuh dan sirip, sering disertai ikan menggesekkan badan dan tutup sirip.',
    initialSteps: [
      'Periksa tubuh ikan di bawah cahaya senter dari samping untuk melihat kilau debu halus.',
      'Isolasi ikan ke wadah karantina dengan pencahayaan redup untuk menekan aktivitas fotosintesis parasit.',
      'Jaga suhu stabil dan aerasi lembut.'
    ],
    isolationAdvice:
      'Karantina disarankan karena parasit ini dapat menyebar cepat melalui fase berenang bebas di air.',
    waterQualityManagement:
      'Kurangi intensitas cahaya berlebih, jaga kestabilan suhu, dan lakukan penyedotan kotoran dasar secara rutin.',
    waterChangeInfo:
      'Penggantian air parsial 25–35% dengan air bersih bersuhu sama dan terdeklorinasi.',
    safetyWarnings: [
      'Ikan bersisik halus (Neon Tetra, Rasbora) dan tanpa sisik (Corydoras) sangat sensitif terhadap perlakuan kimia keras.',
      'Konsultasikan dengan pakar sebelum menggunakan terapi khusus.'
    ],
    avoidList: [
      'Menyalakan lampu akuarium terang terus-menerus selama masa karantina.',
      'Mengubah suhu air secara ekstrem.'
    ]
  },
  {
    id: 'P09',
    name: 'Kembung / Gangguan Gelembung Renang',
    technicalTerm: 'Swim Bladder Disorder / Constipation',
    causeGroup: 'Pencernaan / Gelembung Renang',
    description:
      'Gangguan keseimbangan berenang (miring, terbalik, sulit menyelam atau sulit naik ke permukaan) yang sering berkaitan dengan sembelit, pakan kering berlebih, atau tekanan pada gelembung renang.',
    initialSteps: [
      'Puasakan ikan selama 24–48 jam untuk mengistirahatkan saluran pencernaan.',
      'Pastikan ketinggian air pada wadah karantina tidak terlalu dalam dan arus sangat tenang.',
      'Amati apakah kotoran mulai keluar normal setelah masa puasa.'
    ],
    isolationAdvice:
      'Wadah karantina dangkal membantu ikan yang kesulitan berenang agar tetap mudah mengakses permukaan.',
    waterQualityManagement:
      'Jaga suhu air tetap hangat-stabil sesuai toleransi spesies untuk membantu metabolisme pencernaan.',
    waterChangeInfo:
      'Penggantian air parsial 25% secara perlahan tanpa membuat arus deras.',
    safetyWarnings: [
      'Jika disertai sisik mengembang seperti nanas, evaluasi ulang kemungkinan Dropsy (P05).',
      'Jangan memaksa memberi pakan saat ikan tidak mau makan atau masih kembung.'
    ],
    avoidList: [
      'Memberikan pakan pelet kering secara berlebihan tanpa direndam sebentar.',
      'Menempatkan ikan yang kesulitan berenang di arus filter kuat.'
    ]
  },
  {
    id: 'P10',
    name: 'Infeksi Ektoparasit Protozoa Lain',
    technicalTerm: 'Trichodina sp. / Ektoparasit Protozoa',
    causeGroup: 'Parasit Protozoa',
    description:
      'Infestasi ektoparasit protozoa selain Ich yang mengiritasi kulit dan insang, memicu produksi lendir berlebih, warna kusam, serta perilaku menggesekkan tubuh.',
    initialSteps: [
      'Amati intensitas produksi lendir dan frekuensi ikan menggesekkan tubuh.',
      'Bersihkan wadah dari penumpukan bahan organik dan kotoran dasar.',
      'Lakukan penggantian air parsial bertahap dan pastikan aerasi lembut tersedia.'
    ],
    isolationAdvice:
      'Karantina ikan yang menunjukkan iritasi kulit berat agar tidak menulari ikan lain.',
    waterQualityManagement:
      'Parasit golongan ini berkembang subur di air kaya bahan organik; fokus pada kebersihan dasar wadah dan filtrasi.',
    waterChangeInfo:
      'Penggantian air parsial 25–40% secara rutin dengan air terdeklorinasi.',
    safetyWarnings: [
      'Hindari penggunaan garam atau bahan kimia dosis standar pada Corydoras dan ikan bersisik halus.',
      'Pastikan diagnosis tidak tertukar dengan kualitas air buruk semata.'
    ],
    avoidList: [
      'Membiarkan filter tersumbat kotoran.',
      'Menambahkan ikan baru tanpa karantina.'
    ]
  },
  {
    id: 'P11',
    name: 'Infeksi Kutu Jangkar',
    technicalTerm: 'Lernaea sp. (Anchor Worm)',
    causeGroup: 'Parasit Krustasea',
    description:
      'Infeksi parasit krustasea eksternal berbentuk menyerupai benang atau jarum kecil yang menancap pada kulit atau pangkal sirip ikan, sering menimbulkan luka kemerahan lokal.',
    initialSteps: [
      'Pindahkan ikan terdampak ke wadah karantina terpisah.',
      'Amati jumlah parasit yang terlihat menempel dan cek apakah ada infeksi sekunder di bekas luka.',
      'Jaga air tetap sangat bersih untuk mencegah infeksi bakteri/jamur pada luka tusukan.'
    ],
    isolationAdvice:
      'Karantina wajib dilakukan untuk mencegah pelepasan telur/larva parasit ke akuarium utama.',
    waterQualityManagement:
      'Pertahankan kualitas air prima dengan penggantian air parsial teratur agar bekas luka cepat pulih.',
    waterChangeInfo:
      'Penggantian air parsial 25–35% dengan penyamaan suhu dan deklorinasi.',
    safetyWarnings: [
      'Pencabutan manual berisiko meninggalkan bagian kepala parasit di dalam jaringan ikan dan melukai ikan kecil; lakukan sangat hati-hati atau konsultasikan ke ahli.',
      'Jangan gunakan obat kutu keras pada ikan kecil sensitif tanpa panduan pakar.'
    ],
    avoidList: [
      'Menarik paksa parasit secara kasar saat ikan meronta tanpa pengalaman.',
      'Membiarkan bekas luka di air yang kotor.'
    ]
  },
  {
    id: 'P12',
    name: 'Infeksi Parasit Henneguya',
    technicalTerm: 'Henneguya sp. (Internal Cyst Parasite)',
    causeGroup: 'Parasit Myxozoa',
    description:
      'Infeksi parasit Myxozoa yang membentuk benjolan atau kista kecil keputihan pada kulit, sirip, atau jaringan insang dan dapat mengganggu pernapasan.',
    initialSteps: [
      'Isolasi ikan yang memiliki kista/benjolan ke wadah karantina.',
      'Berikan aerasi lembut bila tampak gangguan pernapasan.',
      'Pantau apakah benjolan bertambah banyak atau pecah.'
    ],
    isolationAdvice:
      'Pisahkan ikan dari koloni utama untuk mencegah potensi penyebaran spora bila kista pecah.',
    waterQualityManagement:
      'Jaga kebersihan air dan kurangi stres lingkungan agar daya tahan ikan tetap terjaga.',
    waterChangeInfo:
      'Penggantian air parsial 25–30% secara lembut.',
    safetyWarnings: [
      'Parasit kista internal sulit ditangani dengan obat bebas pemula; konsultasi dengan ahli kesehatan ikan sangat dianjurkan.',
      'Jangan mencoba memecahkan atau memotong kista pada tubuh ikan kecil.'
    ],
    avoidList: [
      'Memencet atau menggores benjolan/kista.',
      'Menggunakan obat sembarangan tanpa indikasi.'
    ]
  },
  {
    id: 'P13',
    name: 'Infeksi Kutu Ikan',
    technicalTerm: 'Argulus sp. (Fish Louse)',
    causeGroup: 'Parasit Krustasea',
    description:
      'Parasit krustasea berbentuk pipih yang menempel pada tubuh atau sirip ikan, mengisap cairan tubuh, menyebabkan iritasi, produksi lendir berlebih, dan perilaku menggesekkan tubuh.',
    initialSteps: [
      'Isolasi ikan ke wadah karantina terpisah.',
      'Amati keberadaan parasit pipih yang menempel di permukaan tubuh atau sirip.',
      'Pastikan kualitas air bersih dan aerasi lembut berjalan baik.'
    ],
    isolationAdvice:
      'Karantina diperlukan untuk memutus siklus hidup parasit di akuarium utama.',
    waterQualityManagement:
      'Bersihkan dekorasi dan dasar wadah secara berkala serta jaga kualitas air tetap stabil.',
    waterChangeInfo:
      'Penggantian air parsial 25–35% dengan air bersih bersuhu sama.',
    safetyWarnings: [
      'Bekas gigitan kutu ikan dapat memicu infeksi sekunder bakteri atau jamur.',
      'Hindari perlakuan kimia keras pada ikan bersisik halus dan tanpa sisik.'
    ],
    avoidList: [
      'Membiarkan ikan terus menggesekkan tubuh ke benda tajam.',
      'Memasukkan kembali ikan sebelum dipastikan bebas parasit.'
    ]
  },
  {
    id: 'P14',
    name: 'Infeksi Parasit Insang Ergasilus',
    technicalTerm: 'Ergasilus sp. (Gill Copepod)',
    causeGroup: 'Parasit Krustasea',
    description:
      'Parasit krustasea kecil yang menempel pada filamen insang, tampak sebagai titik keputihan di area insang, menyebabkan iritasi insang dan kesulitan bernapas.',
    initialSteps: [
      'Berikan aerasi lembut (SOL03) segera untuk membantu suplai oksigen ikan.',
      'Isolasi ikan terdampak ke wadah karantina bersih.',
      'Pantau frekuensi gerak tutup insang dan nafsu makan.'
    ],
    isolationAdvice:
      'Karantina disarankan untuk mencegah penyebaran parasit insang ke ikan lain.',
    waterQualityManagement:
      'Jaga oksigen terlarut tetap tinggi dan minimalkan amonia/nitrit agar insang tidak mengalami beban ganda.',
    waterChangeInfo:
      'Penggantian air parsial 25–40% secara bertahap dengan air terdeklorinasi.',
    safetyWarnings: [
      'Area insang sangat rapuh; jangan menyentuh filamen insang secara langsung.',
      'Konsultasikan ke dokter hewan/pakar perikanan untuk penanganan parasit insang yang tepat.'
    ],
    avoidList: [
      'Menggunakan bahan kimia pengiritasi insang.',
      'Menempatkan ikan di wadah tanpa aerasi atau sirkulasi oksigen yang cukup.'
    ]
  }
];

export function getDiseaseById(id) {
  return DISEASES_DATA.find((d) => d.id === id) || null;
}
