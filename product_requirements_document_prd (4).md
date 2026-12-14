# Product Requirements Document (PRD)

**Nama Produk:** AquaCare Guide — Sistem Pakar Diagnosa Penyakit & Panduan Penanganan Ikan Hias Air Tawar Kecil

**Platform Target:** Android (Mobile App)

**Target Pengguna:** Penghobi pemula ikan hias air tawar kecil (*Cupang, Guppy, Molly, Platy, Neon Tetra, Corydoras, Danio, Rasbora*)

**Status Dokumen:** v1.5 (Penambahan Formula Numerik Fuzzy Sugeno Orde 0 & Indeks Turunan 1–10, Aturan Forward Chaining Eksplisit, serta Logika Takaran & Safety Guardrails per Spesies)

## 1. Latar Belakang & Tujuan Produk

Penghobi pemula ikan hias air tawar kecil sering kesulitan mengenali gejala awal penyakit ikan serta menentukan langkah penanganan pertama yang aman (termasuk aturan karantina, penggantian air, dan batasan penggunaan garam ikan atau obat agar tidak membahayakan ikan bersisik halus atau tanpa sisik). Selain itu, kondisi pemeliharaan seperti volume wadah yang terlalu sempit atau minim tempat berlindung, penumpukan senyawa nitrogen (amonia dan nitrit), serta perubahan lingkungan mendadak dapat memicu stres yang menurunkan daya tahan ikan terhadap penyakit.

**Tujuan Utama:**

1. Membantu penghobi pemula mengidentifikasi kandidat penyakit ikan hias air tawar kecil (`P01`–`P14`) secara cepat berdasarkan gejala visual dan perilaku yang mudah diamati (`G01`–`G39`).

2. Memberikan tingkat prioritas/urgensi tindakan secara terukur melalui metrik indeks turunan sistem pendukung keputusan agar pengguna tahu seberapa mendesak penanganan harus dilakukan.

3. Menyajikan langkah penanganan awal yang terstruktur, praktis, dan aman bagi pemula beserta peringatan keamanan (*safety guardrails*) sesuai karakteristik jenis ikan.

## 2. Arsitektur Metode Sistem Pakar (Hibrida)

Sistem menggunakan pendekatan hibrida dengan pembagian peran yang tegas antara mesin penalaran berbasis aturan dan modul penilaian urgensi numerik:

### 2.1. Mesin Utama Diagnosa: *Forward Chaining*

* **Peran:** Menelusuri fakta gejala teramati pada tabel master gejala (**`G01`–`G39`**) menuju aturan penyakit (**`R01`–`R14`**) dan kandidat penyakit pada tabel master penyakit (**`P01`–`P14`**).

* **Alasan Pemilihan:** Gejala klinis ikan hias di lingkungan akuarium rumahan bersifat kategorikal/observasional dan sering muncul bersamaan (multi-gejala). *Forward Chaining* memungkinkan pencocokan aturan *IF–THEN* secara transparan, mendukung mekanisme kandidat terdekat (*fallback*) bila gejala belum lengkap, serta menjaga keputusan diagnosa penyakit tetap dapat ditelusuri.

### 2.2. Modul Pendukung Urgensi & Perhitungan Indeks Tingkat Stres / Urgensi: *Fuzzy Sugeno Orde 0*

* **Peran:** Menghitung **Skor Tingkat Urgensi / Keparahan Penanganan (`0–100`)** dan **Indeks Tingkat Stres / Kerentanan Turunan (skala perancangan `1–10`)** beserta kategori prioritas tindakan (*Pantau & Perbaikan Kualitas Air*, *Karantina Terpantau*, atau *Darurat / Prioritas Tinggi*).

* **Catatan Metodologis Metrik Indeks (`1–10`) sebagai Indeks Turunan:** Tidak terdapat skala indeks sensitivitas atau tingkat stres `1–10` yang ditetapkan secara baku dalam literatur perikanan. Oleh karena itu, skala `1–10` pada modul ini didefinisikan secara tegas sebagai **metrik perancangan sistem pendukung keputusan (SPK) / indeks turunan** yang disusun dan dikalibrasi berdasarkan bukti empiris literatur (seperti ambang toksisitas $\text{LC}_{50}$ amonia/nitrit, toleransi salinitas, perubahan perilaku stres/stereotipi akibat ukuran wadah atau minimnya pengayaan lingkungan, serta perbedaan respons antar-spesies/fase hidup) dan validasi pakar—bukan angka standar yang diterbitkan langsung oleh jurnal.

* **Alasan Pemilihan:** Berdasarkan evaluasi komparatif terhadap metode *fuzzy* lainnya (Tsukamoto, Mamdani, dan Sugeno Orde 1), **Sugeno Orde 0** dipilih sebagai pendekatan paling rasional dan efisien untuk lingkungan mobile Android karena:

  1. Menggunakan *consequent* berupa konstanta tunggal ($z = k$) sehingga komputasinya paling ringan dan cepat tanpa proses invers kurva monoton (Tsukamoto) maupun agregasi/defuzzifikasi *centroid* yang kompleks (Mamdani).

  2. Mudah dikodekan secara deterministik di Android (Kotlin) serta mudah dikalibrasi tanpa mengaburkan penentuan nama penyakit yang ditangani oleh *Forward Chaining*.

* **Variabel Input, Indeks Turunan & Output Sugeno Orde 0:**

  * **Input 1 — Rasio Kecocokan Gejala (`0%–100%`):** Persentase gejala aktif (**`G01`–`G39`**) yang cocok terhadap aturan penyakit kandidat teratas (**`P01`–`P14`**).

  * **Input 2 — Durasi Gejala Muncul (`hari`):** Lama gejala teramati oleh pengguna (*Baru*: `0–1` hari, *Beberapa Hari*: `2–4` hari, *Lama*: `> 4` hari).

  * **Input 3 — Indeks Sensitivitas / Kerentanan Spesies & Lingkungan (Skala Perancangan `1–10`):** Nilai indeks turunan tingkat kerentanan spesies ikan terpilih dan kondisi pemeliharaan yang dihitung/dikalibrasi dari faktor empiris seperti toleransi kualitas air/salinitas antar-spesies atau fase hidup, kelengkapan ruang gerak/pengayaan lingkungan, serta karakteristik morfologi (misalnya ikan bersisik halus atau tanpa sisik).

  * **Output Singleton ($z_i$):** Konstanta tegas tingkat urgensi (`25` = Rendah, `60` = Sedang, `90` = Tinggi) yang dihitung menggunakan rata-rata terbobot:

    $$
    Z = \frac{\sum (\alpha_i \cdot z_i)}{\sum \alpha_i}
    $$

## 3. Spesifikasi Basis Pengetahuan Terpadu (`P01`–`P14`, `G01`–`G39`, & `R01`–`R14`)

Basis pengetahuan disatukan dalam skema master terpadu agar konsisten antara penalaran *Forward Chaining*, penilaian urgensi *Fuzzy Sugeno Orde 0*, dan penyimpanan lokal Android.

### 3.1. Tabel Master Penyakit (`tb_penyakit`: `P01`–`P14`)

| Kode Penyakit | Nama Penyakit (Utama) | Istilah Teknis / Glosarium (*Bottom Sheet*) | Kelompok Penyebab Umum |
| :--- | :--- | :--- | :--- |
| **P01** | Bintik Putih | *White Spot / Ichthyophthirius multifiliis (Ich)* | Parasit Protozoa |
| **P02** | Busuk Sirip dan Ekor | *Fin Rot / Tail Rot* | Bakteri / Lingkungan |
| **P03** | Infeksi Jamur Kulit | *Saprolegniasis / Cotton Wool Fungus* | Jamur / Oomycetes |
| **P04** | Kolumnaris | *Columnaris / Cotton Mouth Disease (Flavobacterium columnare)* | Bakteri |
| **P05** | Sisik Nanas / Bengkak Tubuh | *Dropsy / Edema* | Bakteri / Gangguan Organ / Kualitas Air |
| **P06** | Insang Merah dan Bermasalah | *Gill Inflammation / Gill Rot / Gill Disorder* | Bakteri / Parasit / Kualitas Air |
| **P07** | Mata Bengkak | *Pop Eye (Exophthalmia)* | Bakteri / Trauma / Kualitas Air |
| **P08** | Bintik Emas | *Velvet / Piscinoodinium / Oodinium* | Parasit Dinoflagellata |
| **P09** | Kembung / Gangguan Gelembung Renang | *Swim Bladder Disorder / Constipation* | Pencernaan / Gelembung Renang |
| **P10** | Infeksi Ektoparasit Protozoa Lain | *Trichodina sp. / Ektoparasit Protozoa* | Parasit Protozoa |
| **P11** | Infeksi Kutu Jangkar | *Lernaea sp. (Anchor Worm)* | Parasit Krustasea |
| **P12** | Infeksi Parasit *Henneguya* | *Henneguya sp. (Internal Cyst Parasite)* | Parasit Myxozoa |
| **P13** | Infeksi Kutu Ikan | *Argulus sp. (Fish Louse)* | Parasit Krustasea |
| **P14** | Infeksi Parasit Insang *Ergasilus* | *Ergasilus sp. (Gill Copepod)* | Parasit Krustasea |

### 3.2. Ringkasan Kategori Gejala (`tb_gejala`: `G01`–`G39`)

Seluruh 39 kode gejala (`G01`–`G39`) telah diseragamkan dan dikelompokkan ke dalam kategori tampilan aplikasi untuk mempermudah pemeriksaan bertahap oleh pengguna:

* **Tubuh, Kulit, & Sirip (`G01`, `G03`–`G07`, `G10`–`G15`, `G19`–`G20`, `G26`–`G27`, `G29`, `G31`, `G33`–`G39`):** Mencakup bintik putih, perubahan warna/pudar, sirip menguncup/rusak/membusuk, bercak kapas jamur, luka pada mulut/kulit/insang/sirip, perut/tubuh/punggung membengkak, sisik mengembang seperti nanas atau rontok, mata menonjol/berlendir, bintik emas, kulit mengelupas, lendir berlebih/kekuningan, benjolan/kista/lekukan, kelainan bentuk tubuh/ekor, serta parasit eksternal terlihat.

* **Perilaku & Cara Berenang (`G08`, `G21`–`G22`, `G28`, `G30`):** Mencakup kondisi lemas/kurang aktif, gangguan keseimbangan/berenang miring/terbalik, menggesekkan tubuh atau menabrak dinding/benda (*flashing*), berdiam diri di dasar wadah, serta sering mengapung di permukaan air.

* **Insang, Pernapasan, & Nafsu Makan (`G02`, `G09`, `G16`–`G18`, `G23`–`G25`, `G32`):** Mencakup penurunan nafsu makan, gangguan pernapasan, kotoran putih memanjang/menggumpal, sembelit/sulit buang kotoran, pembengkakan/kerusakan jaringan insang, ketidaknormalan tutup insang (*operculum*), perubahan warna insang menjadi kemerahan, serta pergerakan insang yang cepat.

### 3.3. Pemetaan Awal Aturan *Forward Chaining* (`tb_aturan` & `tb_aturan_detail`: `R01`–`R14`)

| Kode Aturan | Penyakit Tujuan | Kombinasi Gejala Utama (*IF ... THEN*) |
| :--- | :--- | :--- |
| **R01** | **P01** (Bintik Putih) | `IF G01 AND G02 THEN P01` (dapat diperkuat dengan `G22` atau `G30`, `G31`, `G05`) |
| **R02** | **P02** (Busuk Sirip dan Ekor) | `IF G05 AND G06 THEN P02` (dapat disertai `G04`, `G02`, `G28`) |
| **R03** | **P03** (Infeksi Jamur Kulit) | `IF G07 AND G08 THEN P03` |
| **R04** | **P04** (Kolumnaris) | `IF G10 AND G15 THEN P04` |
| **R05** | **P05** (Sisik Nanas / Bengkak Tubuh) | `IF G12 AND G13 THEN P05` (atau `IF G27 AND G03 AND G13 AND G29 AND G08 THEN P05`) |
| **R06** | **P06** (Insang Merah dan Bermasalah) | `IF G17 AND G24 AND G25 THEN P06` |
| **R07** | **P07** (Mata Bengkak) | `IF G14 AND G11 THEN P07` |
| **R08** | **P08** (Bintik Emas) | `IF G20 AND G02 THEN P08` (atau `IF G32 AND G39 THEN P08`) |
| **R09** | **P09** (Kembung / Gangguan Gelembung Renang) | `IF G12 AND G21 AND G23 THEN P09` |
| **R10** | **P10** (Infeksi Ektoparasit Protozoa Lain) | `IF G36 AND G21 AND G22 THEN P10` (atau `IF G31 AND G05 AND G32 AND G33 AND G09 THEN P10`) |
| **R11** | **P11** (Infeksi Kutu Jangkar) | `IF G36 AND G19 AND G37 AND G12 THEN P11` |
| **R12** | **P12** (Infeksi Parasit *Henneguya*) | `IF G32 AND G09 AND G38 THEN P12` |
| **R13** | **P13** (Infeksi Kutu Ikan) | `IF G31 AND G33 AND G19 AND G37 AND G38 THEN P13` |
| **R14** | **P14** (Infeksi Parasit Insang *Ergasilus*) | `IF G32 AND G39 THEN P14` |

## 4. Spesifikasi Teknis Perhitungan, Penalaran, & Keamanan

### 4.1. Formula Numerik Fungsi Keanggotaan & Indeks Turunan (`1–10`)

#### A. Perhitungan Indeks Sensitivitas / Kerentanan Turunan ($S_{\text{turunan}}$, Skala Perancangan `1–10`)

Nilai $S_{\text{turunan}}$ dihitung sebagai metrik turunan SPK dari nilai dasar spesies ($S_{\text{dasar}}$ pada skala `1–10`) ditambah penyesuaian faktor ruang/pengayaan wadah ($\Delta_{\text{wadah}}$) dan penyesuaian fase hidup/kondisi lingkungan ($\Delta_{\text{lingkungan}}$), lalu dibatasi pada rentang `[1.0, 10.0]`:

$$
S_{\text{turunan}} = \text{clamp}\Big(S_{\text{dasar}} + \Delta_{\text{wadah}} + \Delta_{\text{lingkungan}},\ 1.0,\ 10.0\Big)
$$

* **Faktor Ruang & Pengayaan Wadah ($\Delta_{\text{wadah}}$):**
  * Jika volume air aktual $V_{\text{air}} < V_{\text{min\_spesies}}$: $\Delta_{\text{wadah}} \in [+0.5, +1.5]$ (semakin kecil rasio $V_{\text{air}} / V_{\text{min\_spesies}}$, semakin tinggi penambahannya).
  * Jika kondisi pengayaan wadah `KOSONG_BARREN`: $+1.0$; `MINIMAL`: $+0.5$; `MEMADAI`: $0.0$.
* **Faktor Fase Hidup & Lingkungan ($\Delta_{\text{lingkungan}}$):**
  * Fase *fry*/ikan muda pada kondisi sensitif: $+0.5$; dewasa/stabil: $0.0$.
  * Jika durasi gejala lama (`> 4` hari) atau terdapat tanda gangguan pernapasan/kualitas air (`G09`, `G17`, `G24`, `G25`): $+0.5$.

#### B. Rumus Fungsi Keanggotaan (*Membership Function*) Variabel Input

1. **Fungsi Keanggotaan Segitiga ($\mu_{\triangle}(x; a, b, c)$):**

$$
\mu_{\triangle}(x; a, b, c) = \begin{cases}
0, & x \le a \text{ atau } x \ge c \\
\dfrac{x - a}{b - a}, & a < x < b \\
\dfrac{c - x}{c - b}, & b \le x < c
\end{cases}
$$

2. **Fungsi Keanggotaan Trapesium ($\mu_{\square}(x; a, b, c, d)$):**

$$
\mu_{\square}(x; a, b, c, d) = \begin{cases}
0, & x \le a \text{ atau } x \ge d \\
\dfrac{x - a}{b - a}, & a < x < b \\
1, & b \le x \le c \\
\dfrac{d - x}{d - c}, & c < x < d
\end{cases}
$$

*(Catatan batas penutup di ujung domain: untuk himpunan ujung bawah pada $x \le b$ bila $a = b$, nilai keanggotaannya bernilai $1$; untuk himpunan ujung atas pada $x \ge c$ bila $c = d$, nilai keanggotaannya bernilai $1$.)*

#### C. Parameter Kurva per Variabel Input & *Firing Strength* ($\alpha_i$)

* **Variabel 1 — Rasio Kecocokan Gejala ($x_1 \in [0, 100]$ %):**
  * `RENDAH`: Trapesium $(0, 0, 30, 50)$
  * `SEDANG`: Segitiga $(35, 55, 75)$
  * `TINGGI`: Trapesium $(65, 80, 100, 100)$
* **Variabel 2 — Durasi Gejala Muncul ($x_2 \in [0, 14]$ hari, nilai $> 14$ di-*clamp* ke $14$):**
  * `BARU`: Trapesium $(0, 0, 1.0, 2.0)$
  * `BEBERAPA_HARI`: Segitiga $(1.5, 3.0, 4.5)$
  * `LAMA`: Trapesium $(4.0, 5.0, 14.0, 14.0)$
* **Variabel 3 — Indeks Sensitivitas / Kerentanan Turunan ($x_3 = S_{\text{turunan}} \in [1.0, 10.0]$):**
  * `RENDAH`: Trapesium $(1.0, 1.0, 3.5, 5.0)$
  * `SEDANG`: Segitiga $(4.0, 5.5, 7.0)$
  * `TINGGI`: Trapesium $(6.5, 8.0, 10.0, 10.0)$

Untuk setiap aturan *Fuzzy Sugeno Orde 0* ke-$i$ dengan anteseden `(kecocokan, durasi, sensitivitas)`:

$$
\alpha_i = \min\Big(\mu_{\text{kecocokan}}(x_1),\ \mu_{\text{durasi}}(x_2),\ \mu_{\text{sensitivitas}}(x_3)\Big)
$$

Hanya aturan dengan $\alpha_i > 0$ yang diikutkan pada perhitungan rata-rata terbobot:

$$
Z = \frac{\sum_{i} (\alpha_i \cdot z_i)}{\sum_{i} \alpha_i}, \qquad z_i \in \{25, 60, 90\}
$$

Pemetaan kategori prioritas dari skor keluaran $Z \in [0, 100]$:
* $Z < 45.0$: **Pantau & Perbaikan Kualitas Air**
* $45.0 \le Z < 75.0$: **Karantina Terpantau**
* $Z \ge 75.0$: **Darurat / Prioritas Tinggi**

### 4.2. Aturan *Forward Chaining* yang Lebih Eksplisit

Setiap aturan `R01`–`R14` pada mesin *Forward Chaining* memisahkan **Gejala Inti/Wajib ($G_{\text{inti}}$)** dan **Gejala Pendukung ($G_{\text{dukung}}$)** agar pencocokan aturan bersifat deterministik dan terukur:

| Kode Aturan | Penyakit | Gejala Inti ($G_{\text{inti}}$) | Gejala Pendukung ($G_{\text{dukung}}$) |
| :--- | :--- | :--- | :--- |
| **R01** | **P01** | `G01`, `G02` | `G22`, `G30`, `G31`, `G05` |
| **R02** | **P02** | `G05`, `G06` | `G04`, `G02`, `G28` |
| **R03** | **P03** | `G07`, `G08` | `G03`, `G04`, `G19` |
| **R04** | **P04** | `G10`, `G15` | `G02`, `G08`, `G32` |
| **R05** | **P05** | `G12`, `G13` | `G27`, `G03`, `G29`, `G08` |
| **R06** | **P06** | `G17`, `G24`, `G25` | `G09`, `G18`, `G30` |
| **R07** | **P07** | `G14`, `G11` | `G02`, `G03`, `G08` |
| **R08** | **P08** | `G20`, `G02` | `G22`, `G31`, `G32`, `G39` |
| **R09** | **P09** | `G12`, `G21`, `G23` | `G30`, `G28`, `G16` |
| **R10** | **P10** | `G36`, `G21`, `G22` | `G31`, `G05`, `G32`, `G33`, `G09` |
| **R11** | **P11** | `G36`, `G19`, `G37` | `G12`, `G08`, `G22` |
| **R12** | **P12** | `G32`, `G09`, `G38` | `G02`, `G08`, `G18` |
| **R13** | **P13** | `G31`, `G33`, `G19`, `G37` | `G38`, `G22`, `G08` |
| **R14** | **P14** | `G32`, `G39` | `G09`, `G17`, `G25` |

* **Perhitungan Rasio Kecocokan Aturan ($R_{\text{cocok}}$):** Misalkan $F$ adalah himpunan gejala aktif yang dipilih pengguna. Untuk setiap aturan $r$:
  * $c_{\text{inti}} = |G_{\text{inti}}(r) \cap F|$ dan $c_{\text{dukung}} = |G_{\text{dukung}}(r) \cap F|$.
  * Aturan dinyatakan **terpenuhi penuh (*fired*)** jika seluruh gejala inti terpenuhi ($c_{\text{inti}} = |G_{\text{inti}}(r)|$).
  * Skor kecocokan aturan dihitung dengan bobot `0.70` untuk gejala inti dan `0.30` untuk gejala pendukung:

$$
R_{\text{cocok}}(r) = 100 \times \left[ 0.70 \cdot \frac{c_{\text{inti}}}{|G_{\text{inti}}(r)|} + 0.30 \cdot \frac{c_{\text{dukung}}}{\max\big(1,\ |G_{\text{dukung}}(r)|\big)} \right]
$$

* **Mekanisme *Fallback* Bila Belum Ada Aturan Terpenuhi Penuh:** Jika tidak ada aturan yang memenuhi seluruh $G_{\text{inti}}$, sistem tetap mengurutkan seluruh aturan berdasarkan $R_{\text{cocok}}(r)$ tertinggi dengan syarat minimal $c_{\text{inti}} \ge 1$ dan menampilkan label **Kandidat Terdekat (Gejala Belum Lengkap)** agar pengguna diarahkan memilih gejala pembeda tambahan. Bila $F$ kosong, sistem meminta pengguna memilih minimal satu gejala teramati.

### 4.3. Logika Takaran & *Safety Guardrails* per Spesies

#### A. Perhitungan Volume & Takaran Berbasis Liter Air

* Jika pengguna menginput dimensi wadah panjang ($p$), lebar ($l$), dan tinggi air ($t_{\text{air}}$) dalam cm, estimasi volume efektif (liter) dihitung dengan faktor pengisian/dekorasi $k_{\text{isi}} = 0.85$:

$$
V_{\text{air}}(\text{liter}) = \frac{p \times l \times t_{\text{air}}}{1000} \times k_{\text{isi}}
$$

* Volume penggantian air parsial ($V_{\text{ganti}}$ dalam liter) pada persentase penggantian $p_{\text{ganti}} \in [25, 50]$ %:

$$
V_{\text{ganti}}(\text{liter}) = V_{\text{air}} \times \frac{p_{\text{ganti}}}{100}
$$

* Total kebutuhan bahan/garam terukur ($M_{\text{bahan}}$ dalam gram) pada konsentrasi target $C$ ($\text{g/L}$, maksimal sesuai batas aman spesies/solusi):

$$
M_{\text{bahan}}(\text{gram}) = V_{\text{air}} \times C
$$

#### B. Aturan *Safety Guardrails* Otomatis Berdasarkan Spesies & Morfologi

| Kondisi / Kelompok Ikan | Aturan Pengamanan (*Guardrail*) di Aplikasi |
| :--- | :--- |
| **Tanpa sisik (`IKN06` — *Corydoras*)** | Blokir/peringatkan keras penggunaan garam ikan standar (`SOL05` diatur `HINDARI` pada dosis biasa) dan obat keras; prioritaskan perbaikan kualitas air (`SOL02`), aerasi lembut (`SOL03`), dan dasar halus. |
| **Bersisik halus (`IKN05` — *Neon Tetra*, `IKN08` — *Rasbora*)** | Turunkan rekomendasi garam/perlakuan kimia ke mode konservatif (`BERSYARAT` / dosis sangat rendah atau dihindari bila tidak mutlak), hindari perubahan parameter air mendadak, dan tampilkan peringatan iritasi kulit/insang. |
| **Organ labirin (`IKN01` — *Betta splendens*)** | Batasi arus/aliran air agar tidak melelahkan, pastikan akses ke permukaan air tidak terhalang, dan ingatkan risiko stres pada wadah sempit atau kosong (*barren*). |
| **Euryhaline / *Poeciliidae* (`IKN02` — *Guppy*, `IKN03` — *Molly*, `IKN04` — *Platy*)** | Bedakan toleransi salinitas antar-spesies dan fase hidup (*fry* lebih sensitif daripada dewasa); larang perubahan salinitas/suhu secara mendadak dan cegah penumpukan sisa pakan. |
| **Semua spesies (`IKN01`–`IKN08`)** | Tampilkan peringatan anti-obat sembarangan (`SOL08`) bila pengguna belum memastikan gejala inti; wajibkan penyamaan suhu dan deklorinasi sebelum penggantian air. |

## 5. Rujukan Utama & Landasan Keilmuan

### 5.1. Rujukan Pakar Utama Bidang Kesehatan & Penyakit Ikan

* **Prof. Dr. Sri Subekti, drh., DEA.**

  * **Afiliasi:** Guru Besar dan Dosen Fakultas Perikanan dan Kelautan (FPK), Universitas Airlangga (Surabaya).

  * **Bidang Keahlian:** Parasitologi (*utama*), Kesehatan Ikan (*Fish Health*), Penyakit Ikan (*Fish Disease*), Bioteknologi Perikanan, dan Ilmu Perikanan.

  * **Fokus Riset Terkait:** Kesehatan biota air dan akuakultur, penyakit berbasis perairan, pengendalian ektoparasit ikan, serta pemanfaatan bahan alami untuk pengendalian penyakit.

  * **Kontak Resmi:** `sri.subekti@fpk.unair.ac.id` | Profil: [FPK UNAIR – Prof. Dr. Sri Subekti, drh., DEA.](https://fpk.unair.ac.id/prof-dr-sri-subekti-drh-dea/)

  * **Peran dalam Proyek:** Dijadikan rujukan utama keilmuan kesehatan ikan, parasitologi, dan pengendalian penyakit sebagai landasan validasi terminologi gejala (**`G01`–`G39`**), klasifikasi penyebab dan kandidat penyakit (**`P01`–`P14`** — parasit, bakteri, jamur, dan gangguan lingkungan), serta prinsip penanganan yang aman.

### 5.2. Rujukan Akademik & Teknis Pendukung

1. **Pratama, M. W., Utami, A. S., & Kurniati, R. (2023).** *Diagnosa Penyakit Ikan Cupang Menggunakan Metode Fuzzy Logic Sugeno dan Forward Chaining.* Undergraduate Thesis, Universitas Sriwijaya ([Repository UNSRI](https://repository.unsri.ac.id/126799/)) — Rujukan arsitektur hibrida *Forward Chaining* (diagnosa penyakit) dan *Fuzzy Sugeno* (tingkat keparahan) pada ikan hias air tawar kecil.

2. **Somantri, Insany, G. P., Olis, S., & Kamdan (2023).** *Perancangan Sistem Otomatisasi Pemberi Pakan Ikan Lele Berdasarkan Suhu Air Menggunakan Logika Fuzzy Sugeno.* JEPIN (Jurnal Edukasi dan Penelitian Informatika), Vol. 9 No. 2, hlm. 289–298 — Rujukan khusus untuk formulasi model *Fuzzy Sugeno Orde 0* (konsekuen konstanta $z = k$), fuzzifikasi, dan perhitungan defuzzifikasi *Weighted Average* ($WA(Z) = \frac{\sum \alpha_i Z_i}{\sum \alpha_i}$), yang diadaptasi variabel dan aturannya ke dalam domain diagnosa serta skor urgensi ikan hias air tawar kecil.

3. **Kajimura, M., Takimoto, K., & Takimoto, A. (2023).** *Acute toxicity of ammonia and nitrite to Siamese fighting fish (Betta splendens).* BMC Zoology, 8:25 ([DOI: 10.1186/s40850-023-00188-3](https://doi.org/10.1186/s40850-023-00188-3)) — Rujukan empiris toksisitas akut dan efek subletal amonia serta nitrit pada *Betta splendens* (termasuk nilai $\text{LC}_{50}$ 96 jam, pengaruh pH terhadap fraksi amonia tak-terionisasi $\text{NH}_3$, methemoglobinemia akibat nitrit, serta peran organ labirin/pernapasan udara) sebagai dasar penyusunan profil toleransi spesies dan manajemen kualitas air pada metrik turunan sistem.

4. **Sirimanna, S. R., & Dissanayake, C. (2019).** *Effects of culture conditions on growth and survival of Poecilia sphenops and Poecilia reticulata.* International Journal of Aquatic Biology, 7(4), 202–210 ([DOI: 10.22034/ijab.v7i4.570](https://doi.org/10.22034/ijab.v7i4.570)) — Rujukan empiris pengaruh kondisi pemeliharaan (toleransi salinitas hingga 10 ppt pada *Poecilia sphenops* dan 25 ppt pada *Poecilia reticulata* dewasa serta perbedaan ketahanan fase *fry* vs dewasa, kadar protein pakan, frekuensi pakan, fotoperiode, dan rasio kelamin) pada ikan hias *Poeciliidae* (*Molly* dan *Guppy*) untuk kalibrasi sensitivitas lingkungan/salinitas dan pencegahan penurunan kualitas air akibat sisa pakan.

5. **Clark-Shen, N., Tariel-Adam, J., Gajanur, A., & Brown, C. (2024).** *Life beyond a jar: Effects of tank size and furnishings on the behaviour and welfare of Siamese fighting fish (Betta splendens).* Animal Welfare, 33, e62, 1–14 ([DOI: 10.1017/awf.2024.67](https://doi.org/10.1017/awf.2024.67)) — Rujukan empiris pengaruh ukuran wadah dan kelengkapan pengayaan lingkungan (*furnishings*, tanaman hidup, dan tempat berlindung) terhadap perilaku dan indikator kesejahteraan *Betta splendens* (peningkatan perilaku berenang dan *foraging* pada wadah lebih besar serta peningkatan perilaku stres/abnormal seperti *hovering*, *stereotypic swimming*, dan interaksi dinding pada wadah sempit atau kosong/*barren*), sebagai dasar kalibrasi faktor ruang/lingkungan pada indeks turunan dan rekomendasi wadah.

6. **MSD Veterinary Manual.** *Management of Aquarium Fish* ([MSD Veterinary Manual](https://www.msdvetmanual.com/exotic-and-laboratory-animals/aquarium-fish/management-of-aquarium-fish)) — Rujukan bagian penanganan penyakit pada ikan hias (prinsip manajemen lingkungan/kualitas air, kehati-hatian penggunaan obat tanpa dasar diagnosa untuk menekan risiko resistensi, penyesuaian jalur pemberian terapi seperti rendaman/*bath* dan pakan berobat/*medicated feed*, serta perhitungan volume wadah) dengan penyaringan agar tetap sesuai konteks penghobi pemula ikan hias air tawar kecil.

7. **Darmawan Setia Budi, S.Pi., M.P.** (Dosen/Peneliti Akuakultur, Universitas Airlangga) — Rujukan edukasi budidaya, ciri klinis penyakit umum ikan cupang (*fin rot*, *white spot*, *dropsy*, *pop eye*), serta prosedur isolasi/karantina awal.

8. **Balai Riset Budidaya Ikan Hias (BRBIH) – KKP & BBPP Kupang – Kementan** — Rujukan pedoman teknis praktis kesehatan ikan hias dan istilah penanganan lapangan bagi pembudidaya/penghobi pemula.

## 6. Fitur Utama Aplikasi (MVP)

1. **Profil Ikan & Parameter Wadah:** Pemilihan jenis ikan hias kecil dan estimasi volume air akuarium/wadah karantina serta kondisi pengayaan wadah untuk menghitung rekomendasi dosis yang aman serta indeks sensitivitas/stres turunan ikan.

2. **Pemeriksaan Gejala Bertahap (*Guided Symptom Checker*):** Pemilihan gejala berdasarkan kategori visual/perilaku (**`G01`–`G39`**) disertai input durasi kemunculan gejala (dalam hari).

3. **Hasil Diagnosa & Skor Urgensi:**

* Menampilkan kandidat penyakit (**`P01`–`P14`**) beserta tingkat kecocokan aturan (**`R01`–`R14`**) dari mesin *Forward Chaining*.

* Menampilkan skor urgensi (`0–100`), nilai indeks turunan (skala perancangan `1–10`), dan status prioritas tindakan dari modul *Fuzzy Sugeno Orde 0*.

4. **Panduan Penanganan Aman & Peringatan Khusus:** Langkah pertolongan pertama bertahap (isolasi, manajemen kualitas air, takaran garam/obat berdasarkan volume liter air, dan larangan khusus untuk ikan sensitif/tanpa sisik).

5. **Riwayat Diagnosa & Pemantauan Harian:** Pencatatan hasil pemeriksaan dan pengingat jadwal penggantian air atau evaluasi kondisi ikan.

## 7. Rencana Implementasi Teknis (Android)

* **Bahasa & Framework:** Kotlin (Android Studio) dengan arsitektur MVVM.

* **Penyimpanan Lokal:** Basis pengetahuan aturan (**`G01`–`G39`**, **`P01`–`P14`**, **`R01`–`R14`**), profil sensitivitas & parameter kalibrasi indeks turunan ikan, serta konstanta aturan *Sugeno Orde 0* disimpan secara lokal (JSON/Room Database) agar aplikasi dapat digunakan secara *offline* oleh penghobi.