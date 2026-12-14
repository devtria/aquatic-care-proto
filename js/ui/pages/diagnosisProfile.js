/**
 * Halaman B: Profil Ikan dan Parameter Wadah (Tahap 1 Diagnosa)
 */

import { SPECIES_DATA, LIFE_STAGES, ENRICHMENT_OPTIONS, getSpeciesById } from '../../data/species.js';
import { calculateEffectiveVolume } from '../../engine/expertSystem.js';
import { escapeHtml, renderDiagnosisStepper, ICONS, showToast } from '../components.js';

export function renderDiagnosisProfile(container, ctx) {
  const { updateDraft, navigate } = ctx;

  const computeVAir = () => {
    const d = ctx.draft;
    if (d.useManualVolume) {
      const m = Number(d.manualVolume);
      return Number.isFinite(m) && m > 0 ? Math.round(m * 100) / 100 : 0;
    }
    return calculateEffectiveVolume(d.lengthCm, d.widthCm, d.waterHeightCm);
  };

  const draft = ctx.draft;
  const selectedSpecies = getSpeciesById(draft.speciesId) || SPECIES_DATA[0];
  const currentVAir = computeVAir();

  container.innerHTML = `
    ${renderDiagnosisStepper(1)}

    <section class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">1. Profil Ikan</h2>
          <p class="card-subtitle">Pilih spesies dan fase hidup untuk kalibrasi sensitivitas dan keamanan penanganan.</p>
        </div>
        <span class="badge badge-primary">Tahap 1 dari 2</span>
      </div>

      <div class="grid-2">
        <div class="form-group">
          <label class="form-label" for="prof-fish-name">Nama Ikan <span style="color:var(--text-light);font-weight:400;">(Opsional)</span></label>
          <input
            type="text"
            id="prof-fish-name"
            class="form-control"
            placeholder="Contoh: Biru, Kori, atau Akuarium A"
            value="${escapeHtml(draft.fishName)}"
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="prof-species">Spesies Ikan Hias</label>
          <select id="prof-species" class="form-control">
            ${SPECIES_DATA.map(
              (sp) =>
                `<option value="${sp.id}" ${sp.id === draft.speciesId ? 'selected' : ''}>${escapeHtml(sp.name)}</option>`
            ).join('')}
          </select>
          <span class="form-hint" id="prof-species-note">${escapeHtml(selectedSpecies.shortNote)}</span>
        </div>
      </div>

      <div class="form-group" style="margin-top:14px;">
        <span class="form-label">Fase Hidup Ikan</span>
        <div class="grid-3" id="prof-lifestage-group">
          ${LIFE_STAGES.map(
            (ls) => `
            <button type="button" class="select-card ${draft.lifeStage === ls.id ? 'selected' : ''}" data-lifestage="${ls.id}">
              <span class="select-check">${draft.lifeStage === ls.id ? '✓' : ''}</span>
              <span class="select-card-body">
                <span class="select-card-title">${escapeHtml(ls.label)}</span>
                <span class="select-card-meta">${escapeHtml(ls.note)}</span>
              </span>
            </button>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">2. Parameter & Pengayaan Wadah</h2>
          <p class="card-subtitle">Menghitung estimasi volume air efektif untuk takaran dan indeks stres lingkungan.</p>
        </div>
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:0.84rem;font-weight:600;cursor:pointer;">
          <input type="checkbox" id="prof-manual-toggle" ${draft.useManualVolume ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--primary);" />
          Input Volume Manual
        </label>
      </div>

      <div id="prof-dim-inputs" class="${draft.useManualVolume ? 'hidden' : ''}">
        <div class="form-row-3">
          <div class="form-group">
            <label class="form-label" for="prof-length">Panjang Wadah (cm)</label>
            <input type="number" min="1" step="0.5" id="prof-length" class="form-control" value="${escapeHtml(draft.lengthCm)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="prof-width">Lebar Wadah (cm)</label>
            <input type="number" min="1" step="0.5" id="prof-width" class="form-control" value="${escapeHtml(draft.widthCm)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="prof-height">Tinggi Air (cm)</label>
            <input type="number" min="1" step="0.5" id="prof-height" class="form-control" value="${escapeHtml(draft.waterHeightCm)}" />
          </div>
        </div>
        <p class="form-hint" style="margin-top:6px;">
          Rumus PRD: <code>V_air = (p × l × t_air / 1000) × 0.85</code> (faktor pengisian/dekorasi 0.85).
        </p>
      </div>

      <div id="prof-manual-inputs" class="${draft.useManualVolume ? '' : 'hidden'}">
        <div class="form-group">
          <label class="form-label" for="prof-manual-vol">Volume Air Efektif (Liter)</label>
          <input type="number" min="0.5" step="0.5" id="prof-manual-vol" class="form-control" placeholder="Contoh: 12" value="${escapeHtml(draft.manualVolume)}" />
          <span class="form-hint">Gunakan opsi ini jika Anda belum mengetahui ukuran panjang, lebar, atau tinggi air wadah.</span>
        </div>
      </div>

      <div class="volume-preview" style="margin-top:14px;">
        <div>
          <div style="font-size:0.8rem;font-weight:600;color:var(--primary-dark);">Estimasi Volume Air Efektif</div>
          <div style="font-size:0.78rem;color:var(--text-muted);" id="prof-vol-sub">
            ${draft.useManualVolume ? 'Menggunakan input volume manual' : `${draft.lengthCm || 0} × ${draft.widthCm || 0} × ${draft.waterHeightCm || 0} cm × 0.85`}
          </div>
        </div>
        <div class="volume-number" id="prof-vol-display">${currentVAir.toFixed(2)} L</div>
      </div>

      <div class="form-group" style="margin-top:16px;">
        <span class="form-label">Kondisi Pengayaan Wadah</span>
        <div class="grid-3" id="prof-enrichment-group">
          ${ENRICHMENT_OPTIONS.map(
            (opt) => `
            <button type="button" class="select-card ${draft.enrichment === opt.id ? 'selected' : ''}" data-enrichment="${opt.id}">
              <span class="select-check">${draft.enrichment === opt.id ? '✓' : ''}</span>
              <span class="select-card-body">
                <span class="select-card-title">${escapeHtml(opt.label)}</span>
                <span class="select-card-meta">${escapeHtml(opt.desc)}</span>
              </span>
            </button>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Ringkasan Profil Sebelum Melanjutkan -->
    <section class="card" style="background:var(--surface-subtle);">
      <div class="row-between">
        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:0.04em;">
            Ringkasan Profil Ikan
          </div>
          <div id="prof-summary-line" style="font-size:0.95rem;font-weight:600;margin-top:4px;">
            ${escapeHtml(draft.fishName || 'Ikan Tanpa Nama')} • ${escapeHtml(selectedSpecies.commonName)} (${escapeHtml(draft.lifeStage)}) • ${currentVAir.toFixed(2)} L • ${escapeHtml(draft.enrichment)}
          </div>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-outline" id="prof-back-btn">Beranda</button>
          <button type="button" class="btn btn-primary" id="prof-next-btn">
            <span>Lanjut ke Gejala</span>
            ${ICONS.arrowRight}
          </button>
        </div>
      </div>
    </section>
  `;

  const refreshLiveVolumeAndSummary = () => {
    const d = ctx.draft;
    const vAir = computeVAir();
    const sp = getSpeciesById(d.speciesId) || SPECIES_DATA[0];
    const volDisplay = container.querySelector('#prof-vol-display');
    const volSub = container.querySelector('#prof-vol-sub');
    const summaryLine = container.querySelector('#prof-summary-line');
    const speciesNote = container.querySelector('#prof-species-note');

    if (volDisplay) volDisplay.textContent = `${vAir.toFixed(2)} L`;
    if (volSub) {
      volSub.textContent = d.useManualVolume
        ? 'Menggunakan input volume manual'
        : `${d.lengthCm || 0} × ${d.widthCm || 0} × ${d.waterHeightCm || 0} cm × 0.85`;
    }
    if (speciesNote) speciesNote.textContent = sp.shortNote;
    if (summaryLine) {
      summaryLine.textContent = `${d.fishName || 'Ikan Tanpa Nama'} • ${sp.commonName} (${d.lifeStage}) • ${vAir.toFixed(2)} L • ${d.enrichment}`;
    }
  };

  container.querySelector('#prof-fish-name')?.addEventListener('input', (e) => {
    updateDraft({ fishName: e.target.value });
    refreshLiveVolumeAndSummary();
  });

  container.querySelector('#prof-species')?.addEventListener('change', (e) => {
    updateDraft({ speciesId: e.target.value });
    refreshLiveVolumeAndSummary();
  });

  container.querySelectorAll('[data-lifestage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-lifestage');
      updateDraft({ lifeStage: val });
      container.querySelectorAll('[data-lifestage]').forEach((b) => {
        const active = b.getAttribute('data-lifestage') === val;
        b.classList.toggle('selected', active);
        b.querySelector('.select-check').textContent = active ? '✓' : '';
      });
      refreshLiveVolumeAndSummary();
    });
  });

  container.querySelector('#prof-manual-toggle')?.addEventListener('change', (e) => {
    const useManual = e.target.checked;
    updateDraft({ useManualVolume: useManual });
    container.querySelector('#prof-dim-inputs')?.classList.toggle('hidden', useManual);
    container.querySelector('#prof-manual-inputs')?.classList.toggle('hidden', !useManual);
    refreshLiveVolumeAndSummary();
  });

  ['#prof-length', '#prof-width', '#prof-height'].forEach((sel, idx) => {
    const field = ['lengthCm', 'widthCm', 'waterHeightCm'][idx];
    container.querySelector(sel)?.addEventListener('input', (e) => {
      updateDraft({ [field]: e.target.value });
      refreshLiveVolumeAndSummary();
    });
  });

  container.querySelector('#prof-manual-vol')?.addEventListener('input', (e) => {
    updateDraft({ manualVolume: e.target.value });
    refreshLiveVolumeAndSummary();
  });

  container.querySelectorAll('[data-enrichment]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-enrichment');
      updateDraft({ enrichment: val });
      container.querySelectorAll('[data-enrichment]').forEach((b) => {
        const active = b.getAttribute('data-enrichment') === val;
        b.classList.toggle('selected', active);
        b.querySelector('.select-check').textContent = active ? '✓' : '';
      });
      refreshLiveVolumeAndSummary();
    });
  });

  container.querySelector('#prof-back-btn')?.addEventListener('click', () => navigate('dashboard'));
  container.querySelector('#prof-next-btn')?.addEventListener('click', () => {
    if (computeVAir() <= 0) {
      showToast('Mohon isi dimensi wadah atau volume air manual yang valid (> 0 L).', 'warning');
      return;
    }
    navigate('diagnose-symptoms');
  });
}
