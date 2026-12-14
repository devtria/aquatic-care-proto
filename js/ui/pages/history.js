/**
 * Halaman H: Riwayat Diagnosa
 */

import { SPECIES_DATA, getSpeciesById } from '../../data/species.js';
import { DISEASES_DATA, getDiseaseById } from '../../data/diseases.js';
import { escapeHtml, formatDateId, showConfirm, showToast, ICONS } from '../components.js';

export function renderHistory(container, ctx) {
  const filters = {
    query: '',
    speciesId: '',
    diseaseId: '',
    urgencyLevel: ''
  };

  const renderInner = () => {
    const history = ctx.history || [];
    const filtered = history.filter((item) => {
      if (filters.speciesId && item.speciesId !== filters.speciesId) return false;
      if (filters.diseaseId && item.topDiseaseId !== filters.diseaseId) return false;
      if (filters.urgencyLevel) {
        if (filters.urgencyLevel === 'low' && item.urgencyScore >= 45) return false;
        if (filters.urgencyLevel === 'medium' && (item.urgencyScore < 45 || item.urgencyScore >= 75)) return false;
        if (filters.urgencyLevel === 'high' && item.urgencyScore < 75) return false;
      }
      if (filters.query.trim()) {
        const q = filters.query.trim().toLowerCase();
        const sp = getSpeciesById(item.speciesId);
        const dis = getDiseaseById(item.topDiseaseId);
        const text = `${item.fishName} ${sp ? sp.name : ''} ${dis ? dis.name : ''} ${item.topDiseaseId}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    container.innerHTML = `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Riwayat Diagnosa</h2>
            <p class="card-subtitle">Data pemeriksaan simulasi tersimpan di LocalStorage browser Anda.</p>
          </div>
          <span class="badge badge-primary">${history.length} Total</span>
        </div>

        <div class="grid-2">
          <div class="form-group">
            <label class="form-label" for="hist-search">Cari Riwayat</label>
            <input type="search" id="hist-search" class="form-control" placeholder="Nama ikan, spesies, atau penyakit..." value="${escapeHtml(filters.query)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="hist-species">Filter Spesies</label>
            <select id="hist-species" class="form-control">
              <option value="">Semua Spesies</option>
              ${SPECIES_DATA.map((s) => `<option value="${s.id}" ${filters.speciesId === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="hist-disease">Filter Penyakit</label>
            <select id="hist-disease" class="form-control">
              <option value="">Semua Penyakit</option>
              ${DISEASES_DATA.map((d) => `<option value="${d.id}" ${filters.diseaseId === d.id ? 'selected' : ''}>${d.id} — ${escapeHtml(d.name)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="hist-urgency">Filter Kategori Urgensi</label>
            <select id="hist-urgency" class="form-control">
              <option value="">Semua Kategori</option>
              <option value="low" ${filters.urgencyLevel === 'low' ? 'selected' : ''}>Z &lt; 45 (Pantau & Perbaikan Air)</option>
              <option value="medium" ${filters.urgencyLevel === 'medium' ? 'selected' : ''}>45 ≤ Z &lt; 75 (Karantina Terpantau)</option>
              <option value="high" ${filters.urgencyLevel === 'high' ? 'selected' : ''}>Z ≥ 75 (Darurat / Prioritas Tinggi)</option>
            </select>
          </div>
        </div>
      </section>

      ${
        filtered.length > 0
          ? `
          <div class="list-stack">
            ${filtered
              .map((item) => {
                const sp = getSpeciesById(item.speciesId);
                const dis = getDiseaseById(item.topDiseaseId);
                const badgeClass =
                  item.urgencyScore >= 75
                    ? 'badge-danger'
                    : item.urgencyScore >= 45
                      ? 'badge-warning'
                      : 'badge-success';

                return `
                  <article class="card">
                    <div class="row-between">
                      <div>
                        <strong style="font-size:1.02rem;">${escapeHtml(item.fishName || 'Ikan Tanpa Nama')}</strong>
                        <span class="badge badge-primary" style="margin-left:6px;">${escapeHtml(sp ? sp.commonName : item.speciesId)}</span>
                      </div>
                      <span style="font-size:0.8rem;color:var(--text-muted);">${formatDateId(item.date)}</span>
                    </div>

                    <div style="margin-top:8px;font-size:0.92rem;">
                      Kandidat Penyakit: <strong>${escapeHtml(dis ? `${dis.id} — ${dis.name}` : item.topDiseaseId)}</strong>
                      <span style="color:var(--text-muted);font-size:0.82rem;">(${item.matchRatio}% kecocokan)</span>
                    </div>

                    <div class="row-between" style="margin-top:10px;">
                      <div class="chip-row">
                        <span class="badge ${badgeClass}">Skor ${item.urgencyScore} • ${escapeHtml(item.urgencyCategory)}</span>
                        <span class="badge badge-neutral">${escapeHtml(item.statusLabel || 'Tersimpan')}</span>
                      </div>
                      <div style="display:flex;gap:8px;">
                        <button type="button" class="btn btn-soft btn-sm" data-open-hist="${escapeHtml(item.id)}">Detail</button>
                        <button type="button" class="btn btn-danger-outline btn-sm" data-del-hist="${escapeHtml(item.id)}" aria-label="Hapus riwayat">
                          ${ICONS.trash}
                        </button>
                      </div>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        `
          : `
          <div class="empty-state">
            <h3 class="card-title">Tidak Ada Riwayat Ditemukan</h3>
            <p style="color:var(--text-muted);font-size:0.88rem;">
              ${history.length === 0 ? 'Belum ada pemeriksaan yang disimpan.' : 'Coba ubah kata kunci atau filter pencarian Anda.'}
            </p>
            <button type="button" class="btn btn-primary btn-sm" id="hist-new-diag">Mulai Diagnosa Baru</button>
          </div>
        `
      }
    `;

    const searchEl = container.querySelector('#hist-search');
    searchEl?.addEventListener('input', (e) => {
      filters.query = e.target.value;
      const pos = e.target.selectionStart;
      renderInner();
      const restored = container.querySelector('#hist-search');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(pos, pos);
      }
    });

    container.querySelector('#hist-species')?.addEventListener('change', (e) => {
      filters.speciesId = e.target.value;
      renderInner();
    });
    container.querySelector('#hist-disease')?.addEventListener('change', (e) => {
      filters.diseaseId = e.target.value;
      renderInner();
    });
    container.querySelector('#hist-urgency')?.addEventListener('change', (e) => {
      filters.urgencyLevel = e.target.value;
      renderInner();
    });

    container.querySelectorAll('[data-open-hist]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.openHistoryDetail(btn.getAttribute('data-open-hist')));
    });

    container.querySelectorAll('[data-del-hist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-del-hist');
        showConfirm({
          title: 'Hapus Riwayat Pemeriksaan?',
          message: 'Catatan pemeriksaan simulasi ini akan dihapus dari LocalStorage.',
          confirmLabel: 'Hapus',
          confirmClass: 'btn btn-danger-outline',
          onConfirm: () => {
            ctx.removeHistoryEntry(id);
            renderInner();
            showToast('Riwayat pemeriksaan dihapus.');
          }
        });
      });
    });

    container.querySelector('#hist-new-diag')?.addEventListener('click', () => ctx.navigate('diagnose-profile'));
  };

  renderInner();
}
