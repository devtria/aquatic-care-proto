/**
 * Halaman E: Hasil Diagnosa
 */

import { getSymptomById } from '../../data/symptoms.js';
import {
  escapeHtml,
  renderDiagnosisStepper,
  showToast,
  ICONS
} from '../components.js';
import { runFullDiagnosisSimulation } from '../../engine/expertSystem.js';

export function renderDiagnosisResult(container, ctx) {
  const { draft, latestDiagnosis, setLatestDiagnosis, navigate, saveDiagnosisToHistory, addFishToMonitoring, openHandlingGuide } = ctx;

  if (!draft.symptoms || draft.symptoms.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2 class="card-title">Belum Ada Gejala Dipilih</h2>
        <p style="color:var(--text-muted);max-width:440px;">
          Silakan pilih minimal satu gejala pada pemeriksaan gejala bertahap sebelum melihat hasil diagnosa.
        </p>
        <button type="button" class="btn btn-primary" id="res-go-symptoms">Pilih Gejala Sekarang</button>
      </div>
    `;
    container.querySelector('#res-go-symptoms')?.addEventListener('click', () => navigate('diagnose-symptoms'));
    return;
  }

  let result = latestDiagnosis;
  if (!result || !result.ok) {
    result = runFullDiagnosisSimulation(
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
  }

  const { forwardChaining, sensitivity, sugeno, guardrails, vAir } = result;
  const candidates = forwardChaining.candidates || [];
  const relatedPartial = forwardChaining.relatedPartialCandidates || [];
  const isFallback = forwardChaining.mode === 'KANDIDAT_TERDEKAT';
  const noMatch = forwardChaining.mode === 'TIDAK_COCOK';

  const sp = guardrails.species;
  const specificGuard = guardrails.specific;
  const guardAlertClass =
    specificGuard?.severity === 'danger'
      ? 'alert-danger'
      : specificGuard?.severity === 'warning'
        ? 'alert-warning'
        : 'alert-info';

  container.innerHTML = `
    ${renderDiagnosisStepper(4)}

    <!-- Disclaimer -->
    <div class="alert alert-info alert-compact">
      <div class="alert-title">${ICONS.info}<span>Disclaimer Simulasi Prototype</span></div>
      <p>
        Hasil ini adalah <strong>simulasi prototype</strong> (Forward Chaining & Fuzzy Sugeno Orde 0) dengan data dummy PRD,
        <strong>bukan diagnosis veteriner resmi</strong>.
      </p>
    </div>

    ${
      isFallback
        ? `
        <div class="alert alert-warning">
          <div class="alert-title">Kandidat Terdekat — Gejala Belum Lengkap</div>
          <p>
            Belum ada aturan penyakit yang seluruh gejala intinya terpenuhi penuh. Sistem menampilkan kandidat terdekat
            dengan minimal 1 gejala inti cocok. Silakan tambahkan gejala pembeda pada pemeriksaan gejala untuk hasil lebih akurat.
          </p>
          <div>
            <button type="button" class="btn btn-outline btn-sm" id="res-add-symptoms">Lengkapi Gejala Pembeda</button>
          </div>
        </div>
      `
        : ''
    }

    ${
      noMatch
        ? `
        <div class="empty-state">
          <h2 class="card-title">Belum Ada Kandidat Aturan yang Cocok</h2>
          <p style="color:var(--text-muted);max-width:480px;">
            Kombinasi gejala yang dipilih belum memenuhi minimal satu gejala inti pada aturan R01–R14.
            Coba periksa kembali gejala visual atau perilaku ikan.
          </p>
          <button type="button" class="btn btn-primary" id="res-retry-symptoms">Ubah Pilihan Gejala</button>
        </div>
      `
        : ''
    }

    ${
      candidates.length > 0
        ? `
        <div class="grid-2">
          <!-- Tingkat Urgensi & Indeks Turunan -->
          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Tingkat Urgensi (Fuzzy Sugeno Orde 0)</h2>
                <p class="card-subtitle">Berdasarkan kecocokan teratas, durasi (${draft.durationDays} hari), & sensitivitas</p>
              </div>
              <span class="badge badge-neutral">Rule Base Demo</span>
            </div>

            ${
              sugeno.valid
                ? `
                <div class="row-between" style="margin-bottom:10px;">
                  <div>
                    <div style="font-size:2.1rem;font-weight:800;font-family:var(--font-display);color:var(--primary);">
                      ${sugeno.score.toFixed(1)} <span style="font-size:0.95rem;font-weight:600;color:var(--text-muted);">/ 100</span>
                    </div>
                  </div>
                  <span class="badge ${sugeno.category.badgeClass}" style="font-size:0.84rem;padding:6px 12px;">
                    ${escapeHtml(sugeno.category.label)}
                  </span>
                </div>
                <div class="progress-bar-track" style="margin-bottom:10px;">
                  <div class="progress-bar-fill" style="width:${Math.min(100, sugeno.score)}%;"></div>
                </div>
                <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px;">
                  Dihitung dari rata-rata terbobot aturan Sugeno aktif (input: kecocokan <strong>${sugeno.inputs.x1.toFixed(1)}%</strong>,
                  durasi <strong>${sugeno.inputs.x2} hari</strong>, sensitivitas <strong>${sugeno.inputs.x3.toFixed(1)}</strong>;
                  singleton: Rendah=25, Sedang=60, Tinggi=90).
                </p>
              `
                : `
                <div class="alert alert-warning">
                  <div class="alert-title">Skor Tidak Tersedia</div>
                  <p>${escapeHtml(sugeno.error)}</p>
                </div>
              `
            }

            <div style="border-top:1px solid var(--border);padding-top:12px;margin-top:8px;">
              <div class="row-between">
                <span style="font-weight:600;font-size:0.9rem;">Indeks Sensitivitas Turunan (1–10)</span>
                <strong style="font-size:1.1rem;color:var(--primary);">${sensitivity.sTurunan.toFixed(1)} / 10</strong>
              </div>
              <p style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">
                S_dasar demo (${sensitivity.sDasar}) + Δwadah (${sensitivity.deltaWadah}) + Δlingkungan (${sensitivity.deltaLingkungan})
              </p>
              <ul style="margin:8px 0 0 18px;padding:0;font-size:0.82rem;color:var(--text-muted);">
                ${sensitivity.factors.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
              </ul>
            </div>
          </section>

          <!-- Profil & Safety Guardrails Spesies -->
          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Safety Guardrails Spesies</h2>
                <p class="card-subtitle">${escapeHtml(sp ? sp.name : draft.speciesId)} • Volume ${vAir.toFixed(2)} L</p>
              </div>
              <span class="badge badge-primary">${escapeHtml(sp ? sp.morphologyLabel : '')}</span>
            </div>

            ${
              specificGuard
                ? `
                <div class="alert ${guardAlertClass}" style="margin-bottom:10px;">
                  <div class="alert-title">${ICONS.shield}<span>${escapeHtml(specificGuard.badge)}</span></div>
                  <ul style="margin:4px 0 0 18px;padding:0;">
                    ${specificGuard.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
                  </ul>
                  <div style="margin-top:6px;font-size:0.82rem;">
                    <strong>Status Garam Ikan (SOL05):</strong> ${escapeHtml(specificGuard.sol05Status)} — ${escapeHtml(specificGuard.sol05Note)}
                  </div>
                </div>
              `
                : ''
            }

            <div class="sticky-action-bar">
              <button type="button" class="btn btn-primary btn-sm" id="res-save-history">Simpan ke Riwayat</button>
              <button type="button" class="btn btn-soft btn-sm" id="res-add-monitor">+ Tambah ke Pemantauan</button>
              <button type="button" class="btn btn-outline btn-sm" id="res-edit-symptoms">Ubah Gejala</button>
            </div>
          </section>
        </div>

        <!-- Daftar Kandidat Penyakit Terurut -->
        <section class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Kandidat Penyakit (${candidates.length} Ditemukan)</h2>
              <p class="card-subtitle">Diurutkan berdasarkan rasio kecocokan tertinggi (bobot 70% gejala inti, 30% pendukung)</p>
            </div>
          </div>

          <div class="list-stack">
            ${candidates
              .map((cand, index) => {
                const dis = cand.disease;
                const statusBadge = cand.isFullMatch
                  ? '<span class="badge badge-success">Terpenuhi Penuh</span>'
                  : '<span class="badge badge-warning">Kandidat Terdekat — Gejala Belum Lengkap</span>';
                return `
                  <article class="list-item-card" style="${index === 0 ? 'border-color:var(--secondary);background:var(--surface-subtle);' : ''}">
                    <div class="row-between">
                      <div>
                        <span class="badge badge-primary">${cand.ruleId} → ${dis.id}</span>
                        <strong style="font-size:1.02rem;margin-left:6px;">${escapeHtml(dis.name)}</strong>
                      </div>
                      ${statusBadge}
                    </div>

                    <div style="font-size:0.84rem;color:var(--text-muted);">
                      <em>${escapeHtml(dis.technicalTerm)}</em> • Kelompok penyebab: <strong>${escapeHtml(dis.causeGroup)}</strong>
                    </div>

                    <div>
                      <div class="row-between" style="font-size:0.84rem;margin-bottom:4px;">
                        <span>Rasio Kecocokan Aturan</span>
                        <strong>${cand.matchRatio.toFixed(1)}%</strong>
                      </div>
                      <div class="progress-bar-track">
                        <div class="progress-bar-fill" style="width:${Math.min(100, cand.matchRatio)}%;"></div>
                      </div>
                    </div>

                    <div class="grid-2" style="font-size:0.82rem;margin-top:4px;">
                      <div>
                        <strong>Gejala Inti Cocok (${cand.cInti}/${cand.totalInti}):</strong>
                        <div class="chip-row" style="margin-top:4px;">
                          ${cand.matchedCore
                            .map((gid) => {
                              const g = getSymptomById(gid);
                              return `<span class="chip"><strong>${gid}</strong> ${escapeHtml(g ? g.label : '')}</span>`;
                            })
                            .join('')}
                        </div>
                        ${
                          cand.missingCore.length > 0
                            ? `<div style="color:var(--warning);margin-top:4px;">Belum terpenuhi: ${cand.missingCore.join(', ')}</div>`
                            : ''
                        }
                      </div>
                      <div>
                        <strong>Gejala Pendukung Cocok (${cand.cDukung}/${cand.totalDukung}):</strong>
                        <div class="chip-row" style="margin-top:4px;">
                          ${
                            cand.matchedSupporting.length > 0
                              ? cand.matchedSupporting
                                  .map((gid) => {
                                    const g = getSymptomById(gid);
                                    return `<span class="chip"><strong>${gid}</strong> ${escapeHtml(g ? g.label : '')}</span>`;
                                  })
                                  .join('')
                              : '<span style="color:var(--text-light);">Tidak ada gejala pendukung yang dipilih</span>'
                          }
                        </div>
                      </div>
                    </div>

                    <div class="row-between" style="margin-top:6px;">
                      <button type="button" class="btn btn-primary btn-sm" data-guide-disease="${dis.id}">
                        Buka Panduan Penanganan Aman
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </section>

        ${
          relatedPartial.length > 0
            ? `
            <section class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Kandidat Pembanding Lain (${relatedPartial.length})</h3>
                  <p class="card-subtitle">Aturan dengan sebagian gejala inti cocok (diurutkan berdasarkan rasio kecocokan).</p>
                </div>
              </div>
              <div class="list-stack">
                ${relatedPartial
                  .map(
                    (cand) => `
                  <div class="list-item-card">
                    <div class="row-between">
                      <div>
                        <span class="badge badge-neutral">${cand.ruleId} → ${cand.disease.id}</span>
                        <strong style="margin-left:6px;">${escapeHtml(cand.disease.name)}</strong>
                      </div>
                      <span class="badge badge-warning">Sebagian Gejala Inti (${cand.matchRatio.toFixed(1)}%)</span>
                    </div>
                    <div style="font-size:0.82rem;color:var(--text-muted);">
                      Gejala inti cocok: ${cand.matchedCore.join(', ')} • Belum terpenuhi: ${cand.missingCore.join(', ')}
                    </div>
                    <div>
                      <button type="button" class="btn btn-outline btn-sm" data-guide-disease="${cand.disease.id}">
                        Lihat Panduan ${cand.disease.id}
                      </button>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </section>
          `
            : ''
        }
      `
        : ''
    }
  `;

  container.querySelector('#res-add-symptoms')?.addEventListener('click', () => navigate('diagnose-symptoms'));
  container.querySelector('#res-retry-symptoms')?.addEventListener('click', () => navigate('diagnose-symptoms'));
  container.querySelector('#res-edit-symptoms')?.addEventListener('click', () => navigate('diagnose-symptoms'));

  container.querySelector('#res-save-history')?.addEventListener('click', () => {
    if (!candidates[0]) return;
    saveDiagnosisToHistory(result, draft);
    showToast('Hasil simulasi diagnosa disimpan ke Riwayat.', 'success');
  });

  container.querySelector('#res-add-monitor')?.addEventListener('click', () => {
    if (!candidates[0]) return;
    addFishToMonitoring(result, draft);
    showToast('Ikan ditambahkan ke daftar Pemantauan Harian.', 'success');
  });

  container.querySelectorAll('[data-guide-disease]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const diseaseId = btn.getAttribute('data-guide-disease');
      openHandlingGuide(diseaseId, draft.speciesId);
    });
  });
}
