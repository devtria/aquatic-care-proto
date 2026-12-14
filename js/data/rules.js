/**
 * Konfigurasi Aturan Sistem Pakar:
 * 1. Forward Chaining (R01 - R14) — Mengacu persis pada Tabel 4.2 PRD
 * 2. Parameter Fuzzy Sugeno Orde 0 — Mengacu persis pada Bagian 4.1.C PRD
 * 3. Rule Base Demo Sugeno Orde 0 — Terpisah dan ditandai DEMO ONLY - RULE BASE BELUM DIVALIDASI
 */

export const FORWARD_CHAINING_RULES = [
  { id: 'R01', diseaseId: 'P01', core: ['G01', 'G02'], supporting: ['G22', 'G30', 'G31', 'G05'] },
  { id: 'R02', diseaseId: 'P02', core: ['G05', 'G06'], supporting: ['G04', 'G02', 'G28'] },
  { id: 'R03', diseaseId: 'P03', core: ['G07', 'G08'], supporting: ['G03', 'G04', 'G19'] },
  { id: 'R04', diseaseId: 'P04', core: ['G10', 'G15'], supporting: ['G02', 'G08', 'G32'] },
  { id: 'R05', diseaseId: 'P05', core: ['G12', 'G13'], supporting: ['G27', 'G03', 'G29', 'G08'] },
  { id: 'R06', diseaseId: 'P06', core: ['G17', 'G24', 'G25'], supporting: ['G09', 'G18', 'G30'] },
  { id: 'R07', diseaseId: 'P07', core: ['G14', 'G11'], supporting: ['G02', 'G03', 'G08'] },
  { id: 'R08', diseaseId: 'P08', core: ['G20', 'G02'], supporting: ['G22', 'G31', 'G32', 'G39'] },
  { id: 'R09', diseaseId: 'P09', core: ['G12', 'G21', 'G23'], supporting: ['G30', 'G28', 'G16'] },
  { id: 'R10', diseaseId: 'P10', core: ['G36', 'G21', 'G22'], supporting: ['G31', 'G05', 'G32', 'G33', 'G09'] },
  { id: 'R11', diseaseId: 'P11', core: ['G36', 'G19', 'G37'], supporting: ['G12', 'G08', 'G22'] },
  { id: 'R12', diseaseId: 'P12', core: ['G32', 'G09', 'G38'], supporting: ['G02', 'G08', 'G18'] },
  { id: 'R13', diseaseId: 'P13', core: ['G31', 'G33', 'G19', 'G37'], supporting: ['G38', 'G22', 'G08'] },
  { id: 'R14', diseaseId: 'P14', core: ['G32', 'G39'], supporting: ['G09', 'G17', 'G25'] }
];

export const SUGENO_PARAMS = {
  singletons: {
    RENDAH: 25,
    SEDANG: 60,
    TINGGI: 90
  },
  kecocokan: {
    RENDAH: { type: 'trapezoid', params: [0, 0, 30, 50] },
    SEDANG: { type: 'triangle', params: [35, 55, 75] },
    TINGGI: { type: 'trapezoid', params: [65, 80, 100, 100] }
  },
  durasi: {
    BARU: { type: 'trapezoid', params: [0, 0, 1.0, 2.0] },
    BEBERAPA_HARI: { type: 'triangle', params: [1.5, 3.0, 4.5] },
    LAMA: { type: 'trapezoid', params: [4.0, 5.0, 14.0, 14.0] }
  },
  sensitivitas: {
    RENDAH: { type: 'trapezoid', params: [1.0, 1.0, 3.5, 5.0] },
    SEDANG: { type: 'triangle', params: [4.0, 5.5, 7.0] },
    TINGGI: { type: 'trapezoid', params: [6.5, 8.0, 10.0, 10.0] }
  }
};

/**
 * DEMO ONLY - RULE BASE BELUM DIVALIDASI
 * PRD belum menyediakan tabel lengkap kombinasi anteseden dan singleton Sugeno Orde 0.
 * Rule base di bawah ini disusun secara terpisah sebagai simulasi demo untuk prototype
 * agar seluruh kombinasi domain (kecocokan, durasi, sensitivitas) dapat diuji.
 */
export const DEMO_SUGENO_RULE_BASE = [
  // Kecocokan RENDAH
  { kecocokan: 'RENDAH', durasi: 'BARU', sensitivitas: 'RENDAH', output: 'RENDAH' },
  { kecocokan: 'RENDAH', durasi: 'BARU', sensitivitas: 'SEDANG', output: 'RENDAH' },
  { kecocokan: 'RENDAH', durasi: 'BARU', sensitivitas: 'TINGGI', output: 'SEDANG' },
  { kecocokan: 'RENDAH', durasi: 'BEBERAPA_HARI', sensitivitas: 'RENDAH', output: 'RENDAH' },
  { kecocokan: 'RENDAH', durasi: 'BEBERAPA_HARI', sensitivitas: 'SEDANG', output: 'SEDANG' },
  { kecocokan: 'RENDAH', durasi: 'BEBERAPA_HARI', sensitivitas: 'TINGGI', output: 'SEDANG' },
  { kecocokan: 'RENDAH', durasi: 'LAMA', sensitivitas: 'RENDAH', output: 'SEDANG' },
  { kecocokan: 'RENDAH', durasi: 'LAMA', sensitivitas: 'SEDANG', output: 'SEDANG' },
  { kecocokan: 'RENDAH', durasi: 'LAMA', sensitivitas: 'TINGGI', output: 'TINGGI' },

  // Kecocokan SEDANG
  { kecocokan: 'SEDANG', durasi: 'BARU', sensitivitas: 'RENDAH', output: 'RENDAH' },
  { kecocokan: 'SEDANG', durasi: 'BARU', sensitivitas: 'SEDANG', output: 'SEDANG' },
  { kecocokan: 'SEDANG', durasi: 'BARU', sensitivitas: 'TINGGI', output: 'SEDANG' },
  { kecocokan: 'SEDANG', durasi: 'BEBERAPA_HARI', sensitivitas: 'RENDAH', output: 'SEDANG' },
  { kecocokan: 'SEDANG', durasi: 'BEBERAPA_HARI', sensitivitas: 'SEDANG', output: 'SEDANG' },
  { kecocokan: 'SEDANG', durasi: 'BEBERAPA_HARI', sensitivitas: 'TINGGI', output: 'TINGGI' },
  { kecocokan: 'SEDANG', durasi: 'LAMA', sensitivitas: 'RENDAH', output: 'SEDANG' },
  { kecocokan: 'SEDANG', durasi: 'LAMA', sensitivitas: 'SEDANG', output: 'TINGGI' },
  { kecocokan: 'SEDANG', durasi: 'LAMA', sensitivitas: 'TINGGI', output: 'TINGGI' },

  // Kecocokan TINGGI
  { kecocokan: 'TINGGI', durasi: 'BARU', sensitivitas: 'RENDAH', output: 'SEDANG' },
  { kecocokan: 'TINGGI', durasi: 'BARU', sensitivitas: 'SEDANG', output: 'SEDANG' },
  { kecocokan: 'TINGGI', durasi: 'BARU', sensitivitas: 'TINGGI', output: 'TINGGI' },
  { kecocokan: 'TINGGI', durasi: 'BEBERAPA_HARI', sensitivitas: 'RENDAH', output: 'SEDANG' },
  { kecocokan: 'TINGGI', durasi: 'BEBERAPA_HARI', sensitivitas: 'SEDANG', output: 'TINGGI' },
  { kecocokan: 'TINGGI', durasi: 'BEBERAPA_HARI', sensitivitas: 'TINGGI', output: 'TINGGI' },
  { kecocokan: 'TINGGI', durasi: 'LAMA', sensitivitas: 'RENDAH', output: 'TINGGI' },
  { kecocokan: 'TINGGI', durasi: 'LAMA', sensitivitas: 'SEDANG', output: 'TINGGI' },
  { kecocokan: 'TINGGI', durasi: 'LAMA', sensitivitas: 'TINGGI', output: 'TINGGI' }
];
