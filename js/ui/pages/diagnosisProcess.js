/**
 * Halaman D: Halaman Proses Diagnosa (Animasi Simulasi 6 Tahap)
 */

import { renderDiagnosisStepper, ICONS, showToast } from '../components.js';
import { runFullDiagnosisSimulation } from '../../engine/expertSystem.js';

const PROCESS_STAGES = [
  'Mengumpulkan gejala terpilih',
  'Memeriksa aturan penyakit (Forward Chaining R01–R14)',
  'Menentukan kandidat penyakit',
  'Menghitung rasio kecocokan gejala',
  'Menghitung tingkat urgensi (Fuzzy Sugeno Orde 0)',
  'Menyiapkan hasil diagnosa & safety guardrails'
];

export function renderDiagnosisProcess(container, ctx) {
  const { draft, setLatestDiagnosis, navigate } = ctx;

  if (!draft.symptoms || draft.symptoms.length === 0) {
    showToast('Belum ada gejala dipilih. Mengarahkan kembali ke pemeriksaan gejala.', 'warning');
    navigate('diagnose-symptoms');
    return;
  }

  container.innerHTML = `
    ${renderDiagnosisStepper(3)}

    <section class="card processing-card">
      <div class="pulse-ring" aria-hidden="true">
        ${ICONS.stethoscope}
      </div>
      <div>
        <h2 class="card-title">Memproses Simulasi Diagnosa</h2>
        <p class="card-subtitle">Menjalankan mesin Forward Chaining & modul Fuzzy Sugeno Orde 0...</p>
      </div>

      <div class="process-steps-list" id="proc-steps">
        ${PROCESS_STAGES.map(
          (label, idx) => `
          <div class="process-step-row" data-stage="${idx}">
            <span class="step-dot" style="width:22px;height:22px;font-size:0.72rem;">${idx + 1}</span>
            <span>${label}</span>
          </div>
        `
        ).join('')}
      </div>
    </section>
  `;

  let current = 0;
  const rows = container.querySelectorAll('[data-stage]');
  const timers = [];

  const advance = () => {
    rows.forEach((row, idx) => {
      row.classList.toggle('done', idx < current);
      row.classList.toggle('active', idx === current);
      const dot = row.querySelector('.step-dot');
      if (dot) dot.textContent = idx < current ? '✓' : String(idx + 1);
    });

    if (current < PROCESS_STAGES.length) {
      current += 1;
      const t = window.setTimeout(advance, 240);
      timers.push(t);
    } else {
      const result = runFullDiagnosisSimulation(
        {
          fishName: draft.fishName,
          speciesId: draft.speciesId,
          lifeStage: draft.lifeStage,
          lengthCm: draft.lengthCm,
          widthCm: draft.widthCm,
          waterHeightCm: draft.waterHeightCm,
          manualVolume: draft.useManualVolume ? draft.manualVolume : null,
          enrichment: draft.enrichment
        },
        draft.symptoms,
        draft.durationDays
      );
      setLatestDiagnosis(result);
      navigate('diagnose-result');
    }
  };

  advance();

  // Return cleanup function in case user navigates away mid-animation
  return () => {
    timers.forEach((t) => window.clearTimeout(t));
  };
}
