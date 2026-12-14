/**
 * Halaman A: Dashboard (Beranda)
 */

import { EDUCATION_TIPS } from '../../data/dummyState.js';
import { getSpeciesById } from '../../data/species.js';
import { getDiseaseById } from '../../data/diseases.js';
import { escapeHtml, formatDateId, ICONS } from '../components.js';

export function renderDashboard(container, ctx) {
  const { history, monitoring, navigate } = ctx;
  const totalChecks = history.length;
  const totalMonitored = monitoring.length;
  const highPriorityCount = history.filter((h) => h.urgencyScore >= 75).length;
  const latest = history[0] || null;

  container.innerHTML = `
    <section class="hero-card">
      <span class="hero-badge">AquaCare Guide • Prototype SPK v1.5</span>
      <div>
        <h2>Halo, Penghobi Ikan Hias!</h2>
        <p style="margin-top:6px;">
          Kenali kandidat penyakit ikan hias air tawar kecil secara terstruktur, pahami tingkat urgensinya,
          dan ikuti panduan penanganan awal yang aman sesuai spesies.
        </p>
      </div>
      <div class="hero-actions">
        <button type="button" class="btn btn-accent" id="dash-start-diag">
          ${ICONS.stethoscope}
          <span>Mulai Diagnosa</span>
        </button>
        <button type="button" class="btn btn-ghost-light" id="dash-open-demo">
          Coba Skenario Demo
        </button>
      </div>
    </section>

    <section class="grid-stats" aria-label="Ringkasan Aktivitas">
      <div class="stat-card">
        <span class="stat-label">Pemeriksaan Simulasi</span>
        <span class="stat-value">${totalChecks}</span>
        <span class="stat-meta">Tersimpan di Riwayat</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Ikan Dipantau</span>
        <span class="stat-value">${totalMonitored}</span>
        <span class="stat-meta">Pemantauan harian aktif</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Prioritas Tinggi</span>
        <span class="stat-value">${highPriorityCount}</span>
        <span class="stat-meta">Skor urgensi ≥ 75</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Basis Pengetahuan</span>
        <span class="stat-value">14 / 39</span>
        <span class="stat-meta">Penyakit (P01–P14) & Gejala</span>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Akses Cepat</h3>
          <p class="card-subtitle">Shortcut fitur utama AquaCare Guide</p>
        </div>
      </div>
      <div class="shortcut-grid">
        <button type="button" class="shortcut-btn" data-nav="diagnose-profile">
          <div class="shortcut-icon">${ICONS.stethoscope}</div>
          <div>
            <div style="font-weight:700;font-size:0.9rem;">Mulai Diagnosa</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">Profil & cek gejala</div>
          </div>
        </button>
        <button type="button" class="shortcut-btn" data-nav="history">
          <div class="shortcut-icon">${ICONS.history}</div>
          <div>
            <div style="font-weight:700;font-size:0.9rem;">Riwayat Diagnosa</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">Lihat hasil tersimpan</div>
          </div>
        </button>
        <button type="button" class="shortcut-btn" data-nav="monitoring">
          <div class="shortcut-icon">${ICONS.clipboard}</div>
          <div>
            <div style="font-weight:700;font-size:0.9rem;">Pemantauan Harian</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">Checklist & catatan</div>
          </div>
        </button>
        <button type="button" class="shortcut-btn" data-nav="calculator">
          <div class="shortcut-icon">${ICONS.calculator}</div>
          <div>
            <div style="font-weight:700;font-size:0.9rem;">Kalkulator Wadah</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">Volume & air ganti</div>
          </div>
        </button>
      </div>
    </section>

    <div class="grid-2">
      <section class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Pemeriksaan Terakhir</h3>
            <p class="card-subtitle">Ringkasan aktivitas simulasi terbaru</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="dash-see-history">Semua</button>
        </div>
        ${
          latest
            ? (() => {
                const sp = getSpeciesById(latest.speciesId);
                const dis = getDiseaseById(latest.topDiseaseId);
                const badgeClass =
                  latest.urgencyScore >= 75
                    ? 'badge-danger'
                    : latest.urgencyScore >= 45
                      ? 'badge-warning'
                      : 'badge-success';
                return `
                  <div class="list-item-card" style="background:var(--surface-subtle);">
                    <div class="row-between">
                      <div>
                        <strong>${escapeHtml(latest.fishName || 'Ikan Tanpa Nama')}</strong>
                        <span class="badge badge-primary" style="margin-left:6px;">${escapeHtml(sp ? sp.commonName : latest.speciesId)}</span>
                      </div>
                      <span style="font-size:0.78rem;color:var(--text-muted);">${formatDateId(latest.date)}</span>
                    </div>
                    <div style="font-size:0.9rem;">
                      Kandidat: <strong>${escapeHtml(dis ? `${dis.id} — ${dis.name}` : latest.topDiseaseId)}</strong>
                    </div>
                    <div class="row-between">
                      <span class="badge ${badgeClass}">Urgensi ${latest.urgencyScore} • ${escapeHtml(latest.urgencyCategory)}</span>
                      <button type="button" class="btn btn-soft btn-sm" id="dash-open-latest" data-id="${escapeHtml(latest.id)}">
                        Lihat Detail
                      </button>
                    </div>
                  </div>
                `;
              })()
            : `
              <div class="empty-state">
                <p style="color:var(--text-muted);">Belum ada riwayat pemeriksaan tersimpan.</p>
                <button type="button" class="btn btn-primary btn-sm" id="dash-empty-diag">Mulai Diagnosa Pertama</button>
              </div>
            `
        }
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Edukasi Kesehatan Ikan</h3>
            <p class="card-subtitle">Prinsip aman untuk penghobi pemula</p>
          </div>
        </div>
        <div class="list-stack">
          ${EDUCATION_TIPS.slice(0, 3)
            .map(
              (tip) => `
              <div class="list-item-card">
                <div class="row-between">
                  <strong style="font-size:0.9rem;">${escapeHtml(tip.title)}</strong>
                  <span class="badge badge-info">${escapeHtml(tip.tag)}</span>
                </div>
                <p style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(tip.summary)}</p>
              </div>
            `
            )
            .join('')}
        </div>
      </section>
    </div>

    <div class="alert alert-info">
      <div class="alert-title">${ICONS.info}<span>Catatan Prototype & Validasi</span></div>
      <p>
        Seluruh data pemeriksaan awal, nilai sensitivitas dasar spesies, dan rule base Sugeno pada aplikasi ini
        adalah <strong>simulasi prototype</strong> berdasarkan rancangan PRD v1.5, bukan diagnosis veteriner resmi.
      </p>
    </div>
  `;

  container.querySelector('#dash-start-diag')?.addEventListener('click', () => navigate('diagnose-profile'));
  container.querySelector('#dash-open-demo')?.addEventListener('click', () => ctx.openDemoModal());
  container.querySelector('#dash-see-history')?.addEventListener('click', () => navigate('history'));
  container.querySelector('#dash-empty-diag')?.addEventListener('click', () => navigate('diagnose-profile'));
  container.querySelector('#dash-open-latest')?.addEventListener('click', (e) => {
    const id = e.currentTarget.getAttribute('data-id');
    ctx.openHistoryDetail(id);
  });
  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.getAttribute('data-nav')));
  });
}
