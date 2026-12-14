/**
 * Halaman G: Kalkulator Volume dan Takaran
 */

import { calculateEffectiveVolume, calculateWaterChangeAndDose } from '../../engine/expertSystem.js';
import { escapeHtml, ICONS } from '../components.js';

export function renderCalculator(container, ctx) {
  const { draft } = ctx;
  const state = {
    lengthCm: Number(draft.lengthCm) || 30,
    widthCm: Number(draft.widthCm) || 20,
    waterHeightCm: Number(draft.waterHeightCm) || 20,
    percentChange: 30,
    concentrationGL: 1.0
  };

  const compute = () => {
    const vAir = calculateEffectiveVolume(state.lengthCm, state.widthCm, state.waterHeightCm);
    return calculateWaterChangeAndDose(vAir, state.percentChange, state.concentrationGL);
  };

  const initial = compute();

  container.innerHTML = `
    <section class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Kalkulator Volume Wadah & Penggantian Air</h2>
          <p class="card-subtitle">Menghitung volume air efektif (faktor isi 0.85), volume air ganti parsial, dan simulasi massa bahan.</p>
        </div>
        <span class="badge badge-info">Formula PRD 4.3.A</span>
      </div>

      <div class="form-row-3">
        <div class="form-group">
          <label class="form-label" for="calc-p">Panjang Wadah (cm)</label>
          <input type="number" id="calc-p" min="1" step="0.5" class="form-control" value="${escapeHtml(state.lengthCm)}" />
        </div>
        <div class="form-group">
          <label class="form-label" for="calc-l">Lebar Wadah (cm)</label>
          <input type="number" id="calc-l" min="1" step="0.5" class="form-control" value="${escapeHtml(state.widthCm)}" />
        </div>
        <div class="form-group">
          <label class="form-label" for="calc-t">Tinggi Air (cm)</label>
          <input type="number" id="calc-t" min="1" step="0.5" class="form-control" value="${escapeHtml(state.waterHeightCm)}" />
        </div>
      </div>

      <div class="grid-2" style="margin-top:14px;">
        <div class="form-group">
          <label class="form-label" for="calc-pct">
            Persentase Penggantian Air: <strong id="calc-pct-label">${state.percentChange}%</strong> (Rentang 25–50%)
          </label>
          <input type="range" id="calc-pct" min="25" max="50" step="5" value="${state.percentChange}" style="width:100%;accent-color:var(--primary);" />
          <div class="row-between" style="font-size:0.76rem;color:var(--text-muted);">
            <span>25% (Ringan)</span>
            <span>35% (Sedang)</span>
            <span>50% (Maksimal Parsial)</span>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="calc-conc">
            Konsentrasi Bahan Contoh (g/L)
            <span class="badge badge-warning" style="margin-left:6px;">Contoh Perhitungan</span>
          </label>
          <input type="number" id="calc-conc" min="0" step="0.1" class="form-control" value="${state.concentrationGL}" />
          <span class="form-hint">Contoh Perhitungan — Bukan Rekomendasi Dosis.</span>
        </div>
      </div>
    </section>

    <section class="grid-3">
      <div class="stat-card">
        <span class="stat-label">Estimasi Volume Air Efektif (V_air)</span>
        <span class="stat-value" id="calc-res-vair">${initial.vAir.toFixed(2)} L</span>
        <span class="stat-meta"><code>(p × l × t_air / 1000) × 0.85</code></span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Volume Air Perlu Diganti (V_ganti)</span>
        <span class="stat-value" id="calc-res-vganti">${initial.vGanti.toFixed(2)} L</span>
        <span class="stat-meta"><code>V_air × (p_ganti / 100)</code></span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Simulasi Kebutuhan Bahan (M_bahan)</span>
        <span class="stat-value" id="calc-res-mbahan">${initial.mBahan.toFixed(2)} g</span>
        <span class="stat-meta">Contoh Perhitungan — Bukan Rekomendasi Dosis</span>
      </div>
    </section>

    <div class="alert alert-warning">
      <div class="alert-title">${ICONS.shield}<span>Peringatan Keamanan Perhitungan</span></div>
      <p>
        Angka konsentrasi (g/L) pada kalkulator ini hanya bersifat <strong>Contoh Perhitungan — Bukan Rekomendasi Dosis</strong>.
        Prototype ini tidak mengeluarkan dosis obat atau garam aktual yang belum divalidasi pakar. Pastikan selalu menyamakan suhu
        dan melakukan deklorinasi air sebelum penggantian air parsial.
      </p>
    </div>
  `;

  const updateOutputs = () => {
    const res = compute();
    container.querySelector('#calc-res-vair').textContent = `${res.vAir.toFixed(2)} L`;
    container.querySelector('#calc-res-vganti').textContent = `${res.vGanti.toFixed(2)} L`;
    container.querySelector('#calc-res-mbahan').textContent = `${res.mBahan.toFixed(2)} g`;
    container.querySelector('#calc-pct-label').textContent = `${state.percentChange}%`;
  };

  container.querySelector('#calc-p')?.addEventListener('input', (e) => {
    state.lengthCm = Number(e.target.value) || 0;
    updateOutputs();
  });
  container.querySelector('#calc-l')?.addEventListener('input', (e) => {
    state.widthCm = Number(e.target.value) || 0;
    updateOutputs();
  });
  container.querySelector('#calc-t')?.addEventListener('input', (e) => {
    state.waterHeightCm = Number(e.target.value) || 0;
    updateOutputs();
  });
  container.querySelector('#calc-pct')?.addEventListener('input', (e) => {
    state.percentChange = Number(e.target.value) || 25;
    updateOutputs();
  });
  container.querySelector('#calc-conc')?.addEventListener('input', (e) => {
    state.concentrationGL = Math.max(0, Number(e.target.value) || 0);
    updateOutputs();
  });
}
