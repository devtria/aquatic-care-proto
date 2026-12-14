/**
 * Halaman C: Pemeriksaan Gejala Bertahap (Guided Symptom Checker)
 */

import {
  SYMPTOM_CATEGORIES,
  SYMPTOMS_DATA,
  DURATION_OPTIONS,
  getSymptomById
} from '../../data/symptoms.js';
import {
  escapeHtml,
  renderDiagnosisStepper,
  showConfirm,
  showToast,
  ICONS
} from '../components.js';

export function renderSymptomChecker(container, ctx) {
  const { updateDraft, navigate } = ctx;
  const selectedSet = new Set(ctx.draft.symptoms || []);
  let searchQuery = '';

  const renderInner = () => {
    const draft = ctx.draft;
    const activeCat = draft.activeSymptomCategory || SYMPTOM_CATEGORIES[0].id;
    const currentCatObj = SYMPTOM_CATEGORIES.find((c) => c.id === activeCat) || SYMPTOM_CATEGORIES[0];
    const filteredSymptoms = SYMPTOMS_DATA.filter((sym) => {
      if (sym.category !== currentCatObj.id) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.trim().toLowerCase();
      return sym.id.toLowerCase().includes(q) || sym.label.toLowerCase().includes(q);
    });

    const selectedList = Array.from(selectedSet)
      .map((id) => getSymptomById(id))
      .filter(Boolean);

    container.innerHTML = `
      ${renderDiagnosisStepper(2)}

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Pemeriksaan Gejala Bertahap</h2>
            <p class="card-subtitle">Pilih satu atau lebih gejala yang tampak pada ikan di tiap kategori.</p>
          </div>
          <span class="badge badge-primary">${selectedList.length} Gejala Dipilih</span>
        </div>

        <div class="tabs-scroll" role="tablist" aria-label="Kategori Gejala">
          ${SYMPTOM_CATEGORIES.map((cat) => {
            const countInCat = SYMPTOMS_DATA.filter(
              (s) => s.category === cat.id && selectedSet.has(s.id)
            ).length;
            const isActive = cat.id === currentCatObj.id;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${isActive}"
                class="tab-btn ${isActive ? 'active' : ''}"
                data-cat="${cat.id}"
              >
                <span>${escapeHtml(cat.shortTitle)}</span>
                <span class="tab-count">${countInCat}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div style="margin-top:14px;display:flex;flex-direction:column;gap:10px;">
          <div class="row-between">
            <div>
              <h3 style="font-size:0.96rem;">${escapeHtml(currentCatObj.title)}</h3>
              <p style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(currentCatObj.description)}</p>
            </div>
          </div>

          <input
            type="search"
            id="sym-search"
            class="form-control"
            placeholder="Cari kode (mis. G01) atau deskripsi gejala di kategori ini..."
            value="${escapeHtml(searchQuery)}"
          />

          <div class="option-grid" id="sym-list">
            ${
              filteredSymptoms.length > 0
                ? filteredSymptoms
                    .map((sym) => {
                      const isSel = selectedSet.has(sym.id);
                      return `
                        <button type="button" class="select-card ${isSel ? 'selected' : ''}" data-sym="${sym.id}">
                          <span class="select-check">${isSel ? '✓' : ''}</span>
                          <span class="select-card-body">
                            <span class="select-card-title">
                              <span class="badge badge-neutral" style="margin-right:6px;">${sym.id}</span>
                              ${escapeHtml(sym.label)}
                            </span>
                            <span class="select-card-meta">Mapping kode–label: Data Dummy/Provisional (PRD)</span>
                          </span>
                        </button>
                      `;
                    })
                    .join('')
                : `<p style="color:var(--text-muted);font-size:0.88rem;padding:12px 0;">Tidak ada gejala yang cocok dengan pencarian "${escapeHtml(searchQuery)}".</p>`
            }
          </div>
        </div>
      </section>

      <!-- Durasi Gejala -->
      <section class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Durasi Kemunculan Gejala</h3>
            <p class="card-subtitle">Digunakan sebagai input Fuzzy Sugeno Orde 0 (domain 0–14 hari).</p>
          </div>
        </div>

        <div class="grid-3">
          ${DURATION_OPTIONS.map(
            (opt) => `
            <button type="button" class="select-card ${draft.durationPreset === opt.id ? 'selected' : ''}" data-dur-preset="${opt.id}">
              <span class="select-check">${draft.durationPreset === opt.id ? '✓' : ''}</span>
              <span class="select-card-body">
                <span class="select-card-title">${escapeHtml(opt.label)}</span>
                <span class="select-card-meta">Rentang: ${escapeHtml(opt.rangeText)}</span>
              </span>
            </button>
          `
          ).join('')}
        </div>

        <div class="form-group" style="margin-top:12px;max-width:260px;">
          <label class="form-label" for="sym-duration-days">Perkiraan Hari Gejala Muncul (0–14 hari)</label>
          <input
            type="number"
            id="sym-duration-days"
            min="0"
            max="14"
            step="0.5"
            class="form-control"
            value="${escapeHtml(draft.durationDays)}"
          />
        </div>
      </section>

      <!-- Ringkasan Gejala Terpilih -->
      <section class="card" style="background:var(--surface-subtle);">
        <div class="row-between" style="margin-bottom:10px;">
          <h3 class="card-title">Ringkasan Gejala Terpilih (${selectedList.length})</h3>
          ${
            selectedList.length > 0
              ? `<button type="button" class="btn btn-danger-outline btn-sm" id="sym-clear-all">Hapus Semua Pilihan</button>`
              : ''
          }
        </div>

        ${
          selectedList.length > 0
            ? `
              <div class="chip-row" style="margin-bottom:14px;">
                ${selectedList
                  .map(
                    (s) => `
                    <span class="chip">
                      <strong>${s.id}</strong>
                      <span>${escapeHtml(s.label)}</span>
                      <button type="button" data-remove-sym="${s.id}" aria-label="Hapus ${s.id}" style="background:none;border:none;cursor:pointer;color:var(--text-muted);font-weight:700;">✕</button>
                    </span>
                  `
                  )
                  .join('')}
              </div>
            `
            : `<p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px;">Belum ada gejala dipilih. Pilih minimal satu gejala dari kategori di atas.</p>`
        }

        <div class="sticky-action-bar">
          <button type="button" class="btn btn-outline" id="sym-back-btn">Kembali ke Profil</button>
          <button type="button" class="btn btn-primary" id="sym-submit-btn">
            <span>Proses Diagnosa</span>
            ${ICONS.arrowRight}
          </button>
        </div>
      </section>
    `;

    // Wire events
    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCat = btn.getAttribute('data-cat');
        updateDraft({ activeSymptomCategory: nextCat });
        searchQuery = '';
        renderSymptomChecker(container, ctx);
      });
    });

    const searchInput = container.querySelector('#sym-search');
    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderInner();
      const restored = container.querySelector('#sym-search');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(pos, pos);
      }
    });

    container.querySelectorAll('[data-sym]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-sym');
        if (selectedSet.has(id)) selectedSet.delete(id);
        else selectedSet.add(id);
        updateDraft({ symptoms: Array.from(selectedSet) });
        renderInner();
      });
    });

    container.querySelectorAll('[data-remove-sym]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-remove-sym');
        selectedSet.delete(id);
        updateDraft({ symptoms: Array.from(selectedSet) });
        renderInner();
      });
    });

    container.querySelector('#sym-clear-all')?.addEventListener('click', () => {
      showConfirm({
        title: 'Hapus Semua Pilihan Gejala?',
        message: 'Seluruh gejala yang sudah Anda pilih pada pemeriksaan ini akan dikosongkan.',
        confirmLabel: 'Hapus Semua',
        confirmClass: 'btn btn-danger-outline',
        onConfirm: () => {
          selectedSet.clear();
          updateDraft({ symptoms: [] });
          renderInner();
          showToast('Semua pilihan gejala telah dihapus.');
        }
      });
    });

    container.querySelectorAll('[data-dur-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const presetId = btn.getAttribute('data-dur-preset');
        const found = DURATION_OPTIONS.find((d) => d.id === presetId);
        updateDraft({
          durationPreset: presetId,
          durationDays: found ? found.defaultDays : 3
        });
        renderInner();
      });
    });

    container.querySelector('#sym-duration-days')?.addEventListener('input', (e) => {
      const raw = e.target.value;
      const val = Math.min(14, Math.max(0, Number(raw) || 0));
      let preset = 'BARU';
      if (val > 4) preset = 'LAMA';
      else if (val >= 2) preset = 'BEBERAPA_HARI';
      updateDraft({ durationDays: raw === '' ? 0 : val, durationPreset: preset });

      container.querySelectorAll('[data-dur-preset]').forEach((btn) => {
        const isMatch = btn.getAttribute('data-dur-preset') === preset;
        btn.classList.toggle('selected', isMatch);
        const chk = btn.querySelector('.select-check');
        if (chk) chk.textContent = isMatch ? '✓' : '';
      });
    });

    container.querySelector('#sym-back-btn')?.addEventListener('click', () => navigate('diagnose-profile'));
    container.querySelector('#sym-submit-btn')?.addEventListener('click', () => {
      if (selectedSet.size === 0) {
        showToast('Pilih minimal satu gejala teramati terlebih dahulu.', 'warning');
        return;
      }
      navigate('diagnose-process');
    });
  };

  renderInner();
}
