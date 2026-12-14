/**
 * Halaman Profil / Informasi, Skenario Demo, & Pengelolaan Data Simulasi
 */

import { DEMO_SCENARIOS } from '../../data/dummyState.js';
import { escapeHtml, showConfirm, showToast, ICONS } from '../components.js';

export function renderInfoProfile(container, ctx) {
  container.innerHTML = `
    <section class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Skenario Demo & Pengujian Prototype</h2>
          <p class="card-subtitle">Jalankan salah satu skenario uji PRD atau reset ke keadaan awal.</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="info-reset-scenario">Reset Skenario</button>
      </div>

      <div class="grid-2">
        ${DEMO_SCENARIOS.map(
          (sc) => `
          <div class="list-item-card" style="background:var(--surface-subtle);">
            <strong style="font-size:0.94rem;color:var(--primary-dark);">${escapeHtml(sc.title)}</strong>
            <p style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(sc.subtitle)}</p>
            <div style="margin-top:4px;">
              <button type="button" class="btn btn-primary btn-sm" data-run-scenario="${sc.id}">
                Jalankan Skenario
              </button>
            </div>
          </div>
        `
        ).join('')}
      </div>
    </section>

    <div class="grid-2">
      <section class="card">
        <h3 class="card-title">Alat Bantu & Basis Pengetahuan</h3>
        <p class="card-subtitle" style="margin-top:4px;">Akses langsung kalkulator wadah dan katalog panduan 14 penyakit (P01–P14).</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
          <button type="button" class="btn btn-soft" id="info-open-calc">
            ${ICONS.calculator}
            <span>Kalkulator Volume & Takaran</span>
          </button>
          <button type="button" class="btn btn-outline" id="info-open-guide">
            ${ICONS.shield}
            <span>Panduan Penanganan Aman</span>
          </button>
        </div>
      </section>

      <section class="card">
        <h3 class="card-title">Penyimpanan Lokal (LocalStorage)</h3>
        <p class="card-subtitle" style="margin-top:4px;">
          Kelola data simulasi yang tersimpan di browser (Riwayat, Pemantauan, dan Draft Form).
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
          <button type="button" class="btn btn-outline" id="info-restore-demo">Muat Ulang Data Demo Awal</button>
          <button type="button" class="btn btn-danger-outline" id="info-clear-all">
            ${ICONS.trash}
            <span>Hapus Seluruh Data Demo</span>
          </button>
        </div>
      </section>
    </div>

    <section class="card">
      <h3 class="card-title">Tentang Prototype & Landasan Keilmuan (PRD v1.5)</h3>
      <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px;font-size:0.88rem;color:var(--text-muted);">
        <p>
          <strong>AquaCare Guide</strong> adalah prototype web responsif untuk aplikasi Android Sistem Pakar Diagnosa Penyakit
          dan Panduan Penanganan Ikan Hias Air Tawar Kecil (Cupang, Guppy, Molly, Platy, Neon Tetra, Corydoras, Danio, Rasbora).
        </p>
        <p>
          <strong>Arsitektur Hibrida:</strong> Mesin utama menggunakan <em>Forward Chaining</em> (<code>R01–R14</code>,
          <code>P01–P14</code>, <code>G01–G39</code>) untuk menentukan kandidat penyakit, sedangkan modul urgensi menggunakan
          <em>Fuzzy Sugeno Orde 0</em> (singleton <code>25</code>, <code>60</code>, <code>90</code>) dengan input rasio kecocokan,
          durasi gejala, dan indeks sensitivitas turunan (<code>1–10</code>).
        </p>
        <p>
          <strong>Rujukan Pakar Utama PRD:</strong> Prof. Dr. Sri Subekti, drh., DEA. (Guru Besar Parasitologi & Kesehatan Ikan,
          Fakultas Perikanan dan Kelautan, Universitas Airlangga).
        </p>
      </div>
    </section>

    <div class="alert alert-warning">
      <div class="alert-title">${ICONS.info}<span>Bagian yang Masih Menggunakan Data Simulasi / Provisional</span></div>
      <ul style="margin:4px 0 0 18px;padding:0;">
        <li><strong>Pemetaan Kode Gejala (G01–G39):</strong> Label gejala disimpan terpusat pada <code>js/data/symptoms.js</code> sebagai data provisional/dummy untuk demo UI.</li>
        <li><strong>Profil Spesies (S_dasar & V_min):</strong> Nilai dasar sensitivitas dan volume acuan pada <code>js/data/species.js</code> merupakan angka simulasi prototype.</li>
        <li><strong>Rule Base Sugeno Orde 0:</strong> Tabel kombinasi 27 aturan anteseden pada <code>js/data/rules.js</code> ditandai <code>DEMO ONLY - RULE BASE BELUM DIVALIDASI</code>.</li>
        <li><strong>Kalkulator Konsentrasi:</strong> Input konsentrasi (g/L) berstatus <em>Contoh Perhitungan — Bukan Rekomendasi Dosis</em>.</li>
      </ul>
    </div>
  `;

  container.querySelectorAll('[data-run-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-run-scenario');
      ctx.runScenario(id);
    });
  });

  container.querySelector('#info-reset-scenario')?.addEventListener('click', () => {
    ctx.resetScenarioDraft();
    showToast('Form diagnosa dikembalikan ke keadaan awal.');
  });

  container.querySelector('#info-open-calc')?.addEventListener('click', () => ctx.navigate('calculator'));
  container.querySelector('#info-open-guide')?.addEventListener('click', () => ctx.openHandlingGuide('P01', ctx.draft.speciesId || 'IKN01'));

  container.querySelector('#info-restore-demo')?.addEventListener('click', () => {
    showConfirm({
      title: 'Muat Ulang Data Demo Awal?',
      message: 'Riwayat dan daftar pemantauan akan dikembalikan ke data contoh awal.',
      confirmLabel: 'Muat Ulang',
      onConfirm: () => {
        ctx.restoreInitialData();
        showToast('Data demo awal berhasil dimuat ulang.', 'success');
      }
    });
  });

  container.querySelector('#info-clear-all')?.addEventListener('click', () => {
    showConfirm({
      title: 'Hapus Seluruh Data Demo?',
      message: 'Semua riwayat diagnosa, daftar pemantauan harian, dan draft pemeriksaan di LocalStorage akan dihapus.',
      confirmLabel: 'Ya, Hapus Semua',
      confirmClass: 'btn btn-danger-outline',
      onConfirm: () => {
        ctx.wipeAllData();
        showToast('Seluruh data demo telah dihapus.', 'warning');
      }
    });
  });
}
