/**
 * Halaman I: Pemantauan Harian
 */

import { getSpeciesById } from '../../data/species.js';
import { getDiseaseById } from '../../data/diseases.js';
import { escapeHtml, showConfirm, showToast, ICONS } from '../components.js';

export function renderMonitoring(container, ctx) {
  const renderInner = () => {
    const list = ctx.monitoring || [];
    const prefs = ctx.prefs || { showReminderBanner: true };

    container.innerHTML = `
      ${
        prefs.showReminderBanner && list.length > 0
          ? `
          <div class="alert alert-info">
            <div class="row-between">
              <div class="alert-title">${ICONS.bell}<span>Simulasi Pengingat Evaluasi Harian</span></div>
              <button type="button" class="btn btn-outline btn-sm" id="mon-dismiss-reminder">Tutup</button>
            </div>
            <p>
              Pengingat antarmuka (simulasi): Anda memiliki <strong>${list.length} ikan</strong> dalam jadwal pemantauan harian
              dan penggantian air parsial terukur. (Bukan notifikasi sistem Android sungguhan).
            </p>
          </div>
        `
          : ''
      }

      <section class="card">
        <div class="row-between">
          <div>
            <h2 class="card-title">Pemantauan Harian Ikan</h2>
            <p class="card-subtitle">Pantau kondisi harian, checklist perawatan, dan catatan perkembangan ikan.</p>
          </div>
          <span class="badge badge-primary">${list.length} Ikan Dipantau</span>
        </div>
      </section>

      ${
        list.length > 0
          ? `
          <div class="list-stack">
            ${list
              .map((mon) => {
                const sp = getSpeciesById(mon.speciesId);
                const dis = getDiseaseById(mon.diseaseId);
                const doneCount = mon.checklist.filter((c) => c.done).length;
                return `
                  <article class="card">
                    <div class="row-between">
                      <div>
                        <strong style="font-size:1.05rem;">${escapeHtml(mon.fishName)}</strong>
                        <span class="badge badge-primary" style="margin-left:6px;">${escapeHtml(sp ? sp.commonName : mon.speciesId)}</span>
                        ${dis ? `<span class="badge badge-neutral" style="margin-left:4px;">${dis.id} — ${escapeHtml(dis.name)}</span>` : ''}
                      </div>
                      <span class="badge badge-warning">${escapeHtml(mon.status)}</span>
                    </div>

                    <div class="grid-2" style="margin-top:10px;font-size:0.86rem;background:var(--surface-subtle);padding:12px;border-radius:var(--radius-sm);border:1px solid var(--border);">
                      <div>
                        <div style="color:var(--text-muted);">Kondisi Terakhir (${escapeHtml(mon.lastCheckedDate)}):</div>
                        <strong>${escapeHtml(mon.lastCondition)}</strong>
                      </div>
                      <div>
                        <div style="color:var(--text-muted);">Jadwal Evaluasi Berikutnya:</div>
                        <strong>${escapeHtml(mon.nextEvaluation)}</strong>
                      </div>
                    </div>

                    <div style="margin-top:14px;">
                      <div class="row-between" style="margin-bottom:8px;">
                        <strong style="font-size:0.9rem;">Checklist Evaluasi Harian (${doneCount}/${mon.checklist.length})</strong>
                        <button type="button" class="btn btn-soft btn-sm" data-complete-eval="${escapeHtml(mon.id)}">
                          ${ICONS.check}
                          <span>Tandai Evaluasi Selesai</span>
                        </button>
                      </div>
                      <div class="list-stack">
                        ${mon.checklist
                          .map(
                            (chk) => `
                            <label class="checklist-item ${chk.done ? 'checked' : ''}">
                              <input type="checkbox" data-toggle-chk="${escapeHtml(mon.id)}:${escapeHtml(chk.id)}" ${chk.done ? 'checked' : ''} />
                              <span style="font-size:0.88rem;">${escapeHtml(chk.label)}</span>
                            </label>
                          `
                          )
                          .join('')}
                      </div>
                    </div>

                    <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);">
                      <strong style="font-size:0.9rem;">Catatan Kondisi Ikan</strong>
                      <div class="list-stack" style="margin-top:8px;">
                        ${mon.notes
                          .map(
                            (n) => `
                            <div style="font-size:0.83rem;padding:8px 10px;background:var(--surface-subtle);border-radius:var(--radius-sm);border:1px solid var(--border);">
                              <span style="color:var(--text-muted);font-weight:600;">${escapeHtml(n.date)}</span> — ${escapeHtml(n.text)}
                            </div>
                          `
                          )
                          .join('')}
                      </div>

                      <form class="mon-note-form" data-note-mon="${escapeHtml(mon.id)}" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
                        <input type="text" class="form-control" style="flex:1;min-width:200px;" placeholder="Tambah catatan kondisi ikan hari ini..." required />
                        <button type="submit" class="btn btn-primary btn-sm">Tambah Catatan</button>
                        <button type="button" class="btn btn-outline btn-sm" data-guide-mon="${escapeHtml(mon.diseaseId)}:${escapeHtml(mon.speciesId)}">Panduan</button>
                        <button type="button" class="btn btn-danger-outline btn-sm" data-del-mon="${escapeHtml(mon.id)}" aria-label="Hapus pemantauan">${ICONS.trash}</button>
                      </form>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        `
          : `
          <div class="empty-state">
            <h3 class="card-title">Belum Ada Ikan dalam Pemantauan</h3>
            <p style="color:var(--text-muted);font-size:0.88rem;">
              Lakukan simulasi diagnosa lalu klik "Tambah ke Pemantauan" pada halaman hasil.
            </p>
            <button type="button" class="btn btn-primary btn-sm" id="mon-start-diag">Mulai Diagnosa</button>
          </div>
        `
      }
    `;

    container.querySelector('#mon-dismiss-reminder')?.addEventListener('click', () => {
      ctx.updatePrefs({ showReminderBanner: false });
      renderInner();
    });

    container.querySelector('#mon-start-diag')?.addEventListener('click', () => ctx.navigate('diagnose-profile'));

    container.querySelectorAll('[data-toggle-chk]').forEach((input) => {
      input.addEventListener('change', (e) => {
        const [monId, chkId] = e.target.getAttribute('data-toggle-chk').split(':');
        ctx.toggleMonitoringChecklist(monId, chkId);
        renderInner();
      });
    });

    container.querySelectorAll('[data-complete-eval]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const monId = btn.getAttribute('data-complete-eval');
        ctx.markMonitoringEvaluated(monId);
        renderInner();
        showToast('Evaluasi harian ditandai selesai. Jadwal berikutnya diperbarui.', 'success');
      });
    });

    container.querySelectorAll('.mon-note-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const monId = form.getAttribute('data-note-mon');
        const input = form.querySelector('input');
        const text = input.value.trim();
        if (!text) return;
        ctx.addMonitoringNote(monId, text);
        renderInner();
        showToast('Catatan kondisi ikan ditambahkan.', 'success');
      });
    });

    container.querySelectorAll('[data-guide-mon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [diseaseId, speciesId] = btn.getAttribute('data-guide-mon').split(':');
        ctx.openHandlingGuide(diseaseId || 'P01', speciesId || 'IKN01');
      });
    });

    container.querySelectorAll('[data-del-mon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const monId = btn.getAttribute('data-del-mon');
        showConfirm({
          title: 'Hapus Ikan dari Pemantauan?',
          message: 'Catatan pemantauan harian untuk ikan ini akan dihapus dari LocalStorage.',
          confirmLabel: 'Hapus',
          confirmClass: 'btn btn-danger-outline',
          onConfirm: () => {
            ctx.removeMonitoringEntry(monId);
            renderInner();
            showToast('Ikan dihapus dari daftar pemantauan.');
          }
        });
      });
    });
  };

  renderInner();
}
