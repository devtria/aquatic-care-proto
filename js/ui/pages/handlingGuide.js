/**
 * Halaman F: Panduan Penanganan Aman & Safety Guardrails per Spesies
 */

import { DISEASES_DATA, getDiseaseById } from '../../data/diseases.js';
import { SPECIES_DATA } from '../../data/species.js';
import { FORWARD_CHAINING_RULES } from '../../data/rules.js';
import { getSymptomById } from '../../data/symptoms.js';
import { getSpeciesGuardrails } from '../../engine/expertSystem.js';
import { escapeHtml, ICONS } from '../components.js';

export function renderHandlingGuide(container, ctx) {
  const { guideState, setGuideState, navigate } = ctx;
  const disease = getDiseaseById(guideState.diseaseId) || DISEASES_DATA[0];
  const { species, specific, universal } = getSpeciesGuardrails(guideState.speciesId || 'IKN01');
  const rule = FORWARD_CHAINING_RULES.find((r) => r.diseaseId === disease.id);
  const relatedSymptomIds = rule ? [...rule.core, ...rule.supporting] : [];

  const guardAlertClass =
    specific?.severity === 'danger'
      ? 'alert-danger'
      : specific?.severity === 'warning'
        ? 'alert-warning'
        : 'alert-info';

  container.innerHTML = `
    <section class="card">
      <div class="row-between" style="margin-bottom:12px;">
        <div>
          <span class="badge badge-primary">${disease.id} • ${escapeHtml(disease.causeGroup)}</span>
          <h2 class="card-title" style="font-size:1.25rem;margin-top:6px;">${escapeHtml(disease.name)}</h2>
          <p class="card-subtitle"><em>${escapeHtml(disease.technicalTerm)}</em></p>
        </div>
        <button type="button" class="btn btn-soft btn-sm" id="guide-open-calc">
          ${ICONS.calculator}
          <span>Buka Kalkulator</span>
        </button>
      </div>

      <div class="grid-2">
        <div class="form-group">
          <label class="form-label" for="guide-disease-select">Pilih Penyakit</label>
          <select id="guide-disease-select" class="form-control">
            ${DISEASES_DATA.map(
              (d) => `<option value="${d.id}" ${d.id === disease.id ? 'selected' : ''}>${d.id} — ${escapeHtml(d.name)}</option>`
            ).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="guide-species-select">Filter Safety Guardrail Spesies</label>
          <select id="guide-species-select" class="form-control">
            ${SPECIES_DATA.map(
              (s) => `<option value="${s.id}" ${s.id === (species?.id || 'IKN01') ? 'selected' : ''}>${escapeHtml(s.name)}</option>`
            ).join('')}
          </select>
        </div>
      </div>
    </section>

    <!-- Safety Guardrails Spesifik Spesies -->
    ${
      specific
        ? `
        <section class="alert ${guardAlertClass}">
          <div class="alert-title">${ICONS.shield}<span>Safety Guardrail Khusus: ${escapeHtml(species.name)} (${escapeHtml(specific.badge)})</span></div>
          <ul style="margin:4px 0 0 18px;padding:0;">
            ${specific.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
          </ul>
          <div style="margin-top:6px;font-size:0.84rem;">
            <strong>Status Garam Ikan (SOL05):</strong> ${escapeHtml(specific.sol05Status)} — ${escapeHtml(specific.sol05Note)}
          </div>
        </section>
      `
        : ''
    }

    <div class="grid-2">
      <section class="card">
        <h3 class="card-title">Deskripsi & Gejala Terkait</h3>
        <p style="margin-top:8px;font-size:0.9rem;color:var(--text-muted);">${escapeHtml(disease.description)}</p>

        <div style="margin-top:14px;">
          <strong style="font-size:0.86rem;">Kandidat Penyebab Umum:</strong>
          <p style="font-size:0.88rem;color:var(--text);margin-top:2px;">${escapeHtml(disease.causeGroup)}</p>
        </div>

        <div style="margin-top:14px;">
          <strong style="font-size:0.86rem;">Gejala Terkait pada Aturan (${rule ? rule.id : '-'}):</strong>
          <div class="chip-row" style="margin-top:6px;">
            ${relatedSymptomIds
              .map((gid) => {
                const sym = getSymptomById(gid);
                return `<span class="chip"><strong>${gid}</strong> ${escapeHtml(sym ? sym.label : '')}</span>`;
              })
              .join('')}
          </div>
        </div>
      </section>

      <section class="card">
        <h3 class="card-title">Langkah Penanganan Awal</h3>
        <ol style="margin:10px 0 0 18px;padding:0;display:flex;flex-direction:column;gap:8px;font-size:0.9rem;">
          ${disease.initialSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
        </ol>

        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);">
          <strong style="font-size:0.88rem;">Saran Isolasi / Karantina</strong>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(disease.isolationAdvice)}</p>
        </div>
      </section>
    </div>

    <div class="grid-2">
      <section class="card">
        <h3 class="card-title">Manajemen Kualitas Air & Penggantian Air</h3>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px;font-size:0.9rem;">
          <div>
            <strong>Manajemen Kualitas Air:</strong>
            <p style="color:var(--text-muted);margin-top:3px;">${escapeHtml(disease.waterQualityManagement)}</p>
          </div>
          <div>
            <strong>Informasi Penggantian Air:</strong>
            <p style="color:var(--text-muted);margin-top:3px;">${escapeHtml(disease.waterChangeInfo)}</p>
          </div>
        </div>
      </section>

      <section class="card">
        <h3 class="card-title">Peringatan Keamanan & Hal yang Dihindari</h3>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px;font-size:0.88rem;">
          <div>
            <strong style="color:var(--warning);">Peringatan Keamanan:</strong>
            <ul style="margin:4px 0 0 18px;padding:0;color:var(--text-muted);">
              ${disease.safetyWarnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <strong style="color:var(--danger);">Hal yang Perlu Dihindari:</strong>
            <ul style="margin:4px 0 0 18px;padding:0;color:var(--text-muted);">
              ${disease.avoidList.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>
    </div>

    <section class="alert alert-warning">
      <div class="alert-title">${ICONS.shield}<span>Aturan Keamanan Universal (Semua Spesies)</span></div>
      <ul style="margin:4px 0 0 18px;padding:0;">
        ${universal.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
      </ul>
    </section>

    <div class="sticky-action-bar">
      <button type="button" class="btn btn-outline" id="guide-back-btn">Kembali</button>
      <button type="button" class="btn btn-primary" id="guide-go-monitor">Lihat Pemantauan Harian</button>
    </div>
  `;

  container.querySelector('#guide-disease-select')?.addEventListener('change', (e) => {
    setGuideState({ ...guideState, diseaseId: e.target.value });
    renderHandlingGuide(container, ctx);
  });

  container.querySelector('#guide-species-select')?.addEventListener('change', (e) => {
    setGuideState({ ...guideState, speciesId: e.target.value });
    renderHandlingGuide(container, ctx);
  });

  container.querySelector('#guide-open-calc')?.addEventListener('click', () => navigate('calculator'));
  container.querySelector('#guide-back-btn')?.addEventListener('click', () => ctx.goBack());
  container.querySelector('#guide-go-monitor')?.addEventListener('click', () => navigate('monitoring'));
}
