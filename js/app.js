/**
 * AquaCare Guide — Main Application Router & State Controller
 */

import { DEMO_SCENARIOS } from './data/dummyState.js';
import { getSpeciesById } from './data/species.js';
import { getDiseaseById } from './data/diseases.js';
import { getSymptomById } from './data/symptoms.js';
import {
  loadHistory,
  saveHistory,
  addHistoryEntry,
  deleteHistoryEntry,
  loadMonitoring,
  saveMonitoring,
  loadDraft,
  saveDraft,
  resetDraft,
  loadPrefs,
  savePrefs,
  resetToInitialDemoData,
  clearAllDemoData
} from './storage/localStorage.js';
import { ICONS, escapeHtml, formatDateId, showModal, closeModal, showToast } from './ui/components.js';
import { renderDashboard } from './ui/pages/dashboard.js';
import { renderDiagnosisProfile } from './ui/pages/diagnosisProfile.js';
import { renderSymptomChecker } from './ui/pages/symptomChecker.js';
import { renderDiagnosisProcess } from './ui/pages/diagnosisProcess.js';
import { renderDiagnosisResult } from './ui/pages/diagnosisResult.js';
import { renderHandlingGuide } from './ui/pages/handlingGuide.js';
import { renderCalculator } from './ui/pages/calculator.js';
import { renderHistory } from './ui/pages/history.js';
import { renderMonitoring } from './ui/pages/monitoring.js';
import { renderInfoProfile } from './ui/pages/infoProfile.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Beranda', icon: ICONS.home, matches: ['dashboard'] },
  {
    id: 'diagnose-profile',
    label: 'Diagnosa',
    icon: ICONS.stethoscope,
    matches: ['diagnose-profile', 'diagnose-symptoms', 'diagnose-process', 'diagnose-result']
  },
  { id: 'history', label: 'Riwayat', icon: ICONS.history, matches: ['history'] },
  { id: 'monitoring', label: 'Pemantauan', icon: ICONS.clipboard, matches: ['monitoring'] },
  {
    id: 'info',
    label: 'Profil/Info',
    icon: ICONS.info,
    matches: ['info', 'handling-guide', 'calculator']
  }
];

const PAGE_META = {
  dashboard: { title: 'Beranda', subtitle: 'Ringkasan kesehatan ikan & akses cepat prototype' },
  'diagnose-profile': { title: 'Profil & Wadah', subtitle: 'Tahap 1 — Spesies ikan dan estimasi volume air' },
  'diagnose-symptoms': { title: 'Pemeriksaan Gejala', subtitle: 'Tahap 2 — Pilih gejala bertahap & durasi kemunculan' },
  'diagnose-process': { title: 'Proses Diagnosa', subtitle: 'Tahap 3 — Simulasi Forward Chaining & Sugeno Orde 0' },
  'diagnose-result': { title: 'Hasil Diagnosa', subtitle: 'Tahap 4 — Kandidat penyakit, urgensi, & safety guardrails' },
  'handling-guide': { title: 'Panduan Penanganan', subtitle: 'Langkah pertolongan awal aman & guardrail spesies' },
  calculator: { title: 'Kalkulator Wadah', subtitle: 'Estimasi volume efektif, air ganti, & contoh takaran' },
  history: { title: 'Riwayat Diagnosa', subtitle: 'Daftar pemeriksaan simulasi tersimpan' },
  monitoring: { title: 'Pemantauan Harian', subtitle: 'Checklist evaluasi harian & catatan kondisi ikan' },
  info: { title: 'Profil & Informasi', subtitle: 'Skenario demo, rujukan PRD, & pengelolaan data lokal' }
};

const state = {
  route: 'dashboard',
  navStack: [],
  history: loadHistory(),
  monitoring: loadMonitoring(),
  draft: loadDraft(),
  prefs: loadPrefs(),
  latestDiagnosis: null,
  guideState: { diseaseId: 'P01', speciesId: 'IKN01' },
  activeCleanup: null
};

function renderNavs() {
  const sidebarNav = document.getElementById('sidebar-nav');
  const bottomNav = document.getElementById('bottom-nav');

  const isMatch = (item) => item.matches.includes(state.route);

  sidebarNav.innerHTML = NAV_ITEMS.map(
    (item) => `
    <button type="button" class="sidebar-nav-item ${isMatch(item) ? 'active' : ''}" data-route="${item.id}">
      ${item.icon}
      <span>${item.label}</span>
    </button>
  `
  ).join('');

  bottomNav.innerHTML = NAV_ITEMS.map(
    (item) => `
    <button type="button" class="bottom-nav-item ${isMatch(item) ? 'active' : ''}" data-route="${item.id}">
      ${item.icon}
      <span>${item.label}</span>
    </button>
  `
  ).join('');

  document.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.getAttribute('data-route')));
  });
}

function updateTopbar() {
  const meta = PAGE_META[state.route] || PAGE_META.dashboard;
  document.getElementById('topbar-title').textContent = meta.title;
  document.getElementById('desktop-page-title').textContent = meta.title;
  document.getElementById('desktop-page-subtitle').textContent = meta.subtitle;

  const backBtn = document.getElementById('topbar-back-btn');
  backBtn.classList.toggle('hidden', state.navStack.length === 0 && state.route === 'dashboard');
}

function navigate(nextRoute, { pushHistory = true } = {}) {
  if (typeof state.activeCleanup === 'function') {
    state.activeCleanup();
    state.activeCleanup = null;
  }

  if (pushHistory && state.route !== nextRoute) {
    state.navStack.push(state.route);
    if (state.navStack.length > 20) state.navStack.shift();
  }

  state.route = nextRoute;
  renderNavs();
  updateTopbar();
  renderCurrentPage();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goBack() {
  if (state.navStack.length > 0) {
    const prev = state.navStack.pop();
    navigate(prev, { pushHistory: false });
  } else {
    navigate('dashboard', { pushHistory: false });
  }
}

const ctx = {
  get history() {
    return state.history;
  },
  get monitoring() {
    return state.monitoring;
  },
  get draft() {
    return state.draft;
  },
  get prefs() {
    return state.prefs;
  },
  get latestDiagnosis() {
    return state.latestDiagnosis;
  },
  get guideState() {
    return state.guideState;
  },
  navigate,
  goBack,
  updateDraft(patch) {
    state.draft = { ...state.draft, ...patch };
    saveDraft(state.draft);
  },
  setLatestDiagnosis(result) {
    state.latestDiagnosis = result;
  },
  setGuideState(next) {
    state.guideState = next;
  },
  openHandlingGuide(diseaseId, speciesId) {
    state.guideState = { diseaseId: diseaseId || 'P01', speciesId: speciesId || state.draft.speciesId || 'IKN01' };
    navigate('handling-guide');
  },
  saveDiagnosisToHistory(result, draft) {
    const top = result.forwardChaining.candidates[0];
    if (!top) return;
    const entry = {
      id: `HIS-${Date.now()}`,
      date: new Date().toISOString(),
      fishName: draft.fishName || 'Ikan Tanpa Nama',
      speciesId: draft.speciesId,
      lifeStage: draft.lifeStage,
      vAir: result.vAir,
      enrichment: draft.enrichment,
      symptoms: [...draft.symptoms],
      durationDays: Number(draft.durationDays),
      topDiseaseId: top.diseaseId,
      topRuleId: top.ruleId,
      matchRatio: top.matchRatio,
      ruleStatus: top.isFullMatch ? 'TERPENUHI_PENUH' : 'KANDIDAT_TERDEKAT',
      urgencyScore: result.sugeno.valid ? result.sugeno.score : 0,
      urgencyCategory: result.sugeno.valid ? result.sugeno.category.label : 'Belum Terhitung',
      sTurunan: result.sensitivity.sTurunan,
      statusLabel: 'Tersimpan dari Simulasi'
    };
    state.history = addHistoryEntry(entry);
  },
  removeHistoryEntry(id) {
    state.history = deleteHistoryEntry(id);
  },
  addFishToMonitoring(result, draft) {
    const top = result.forwardChaining.candidates[0];
    if (!top) return;
    const dis = top.disease;
    const sp = getSpeciesById(draft.speciesId);
    const isCory = draft.speciesId === 'IKN06';
    const newItem = {
      id: `MON-${Date.now()}`,
      fishName: draft.fishName || `${sp ? sp.commonName : 'Ikan'} #${state.monitoring.length + 1}`,
      speciesId: draft.speciesId,
      diseaseId: top.diseaseId,
      lastCondition: `Kandidat ${dis.id} (${dis.name}) • Kecocokan ${top.matchRatio}%`,
      lastCheckedDate: new Date().toISOString().slice(0, 10),
      status: result.sugeno.valid ? result.sugeno.category.label : 'Dipantau',
      nextEvaluation: 'Besok, 08:00',
      checklist: [
        { id: 'c1', label: 'Penggantian air parsial 25–30% (samakan suhu & deklorinasi)', done: false },
        { id: 'c2', label: 'Pantau nafsu makan dan pergerakan berenang', done: false },
        {
          id: 'c3',
          label: isCory
            ? 'Pastikan TIDAK menggunakan garam ikan dosis standar (SOL05 HINDARI)'
            : 'Periksa kejernihan air dan bersihkan sisa pakan',
          done: false
        }
      ],
      notes: [
        {
          date: new Date().toISOString().slice(0, 16).replace('T', ' '),
          text: `Ditambahkan dari hasil simulasi diagnosa (${dis.name}, skor urgensi ${result.sugeno.valid ? result.sugeno.score : '-'}).`
        }
      ]
    };
    state.monitoring = [newItem, ...state.monitoring];
    saveMonitoring(state.monitoring);
  },
  toggleMonitoringChecklist(monId, chkId) {
    state.monitoring = state.monitoring.map((m) => {
      if (m.id !== monId) return m;
      return {
        ...m,
        checklist: m.checklist.map((c) => (c.id === chkId ? { ...c, done: !c.done } : c))
      };
    });
    saveMonitoring(state.monitoring);
  },
  markMonitoringEvaluated(monId) {
    const today = new Date().toISOString().slice(0, 10);
    state.monitoring = state.monitoring.map((m) => {
      if (m.id !== monId) return m;
      return {
        ...m,
        lastCheckedDate: today,
        nextEvaluation: 'Besok, 08:00',
        checklist: m.checklist.map((c) => ({ ...c, done: true })),
        notes: [
          { date: new Date().toISOString().slice(0, 16).replace('T', ' '), text: 'Evaluasi harian ditandai selesai.' },
          ...m.notes
        ]
      };
    });
    saveMonitoring(state.monitoring);
  },
  addMonitoringNote(monId, text) {
    state.monitoring = state.monitoring.map((m) => {
      if (m.id !== monId) return m;
      return {
        ...m,
        lastCondition: text,
        lastCheckedDate: new Date().toISOString().slice(0, 10),
        notes: [{ date: new Date().toISOString().slice(0, 16).replace('T', ' '), text }, ...m.notes]
      };
    });
    saveMonitoring(state.monitoring);
  },
  removeMonitoringEntry(monId) {
    state.monitoring = state.monitoring.filter((m) => m.id !== monId);
    saveMonitoring(state.monitoring);
  },
  updatePrefs(patch) {
    state.prefs = { ...state.prefs, ...patch };
    savePrefs(state.prefs);
  },
  openHistoryDetail(id) {
    const item = state.history.find((h) => h.id === id);
    if (!item) return;
    const sp = getSpeciesById(item.speciesId);
    const dis = getDiseaseById(item.topDiseaseId);
    const symLabels = (item.symptoms || [])
      .map((gid) => {
        const g = getSymptomById(gid);
        return `<span class="chip"><strong>${gid}</strong> ${escapeHtml(g ? g.label : '')}</span>`;
      })
      .join('');

    showModal({
      title: `Detail Pemeriksaan — ${item.fishName || 'Ikan Tanpa Nama'}`,
      bodyHtml: `
        <div class="list-stack" style="font-size:0.9rem;">
          <div><strong>Tanggal:</strong> ${formatDateId(item.date)}</div>
          <div><strong>Spesies:</strong> ${escapeHtml(sp ? sp.name : item.speciesId)} (${escapeHtml(item.lifeStage)})</div>
          <div><strong>Volume Wadah:</strong> ${Number(item.vAir || 0).toFixed(2)} L • Pengayaan: ${escapeHtml(item.enrichment)}</div>
          <div><strong>Kandidat Penyakit:</strong> ${escapeHtml(dis ? `${dis.id} — ${dis.name}` : item.topDiseaseId)} (${item.matchRatio}%)</div>
          <div><strong>Skor Urgensi:</strong> ${item.urgencyScore} / 100 — ${escapeHtml(item.urgencyCategory)}</div>
          <div><strong>Indeks Sensitivitas Turunan:</strong> ${item.sTurunan} / 10</div>
          <div>
            <strong>Gejala Dipilih (${(item.symptoms || []).length}):</strong>
            <div class="chip-row" style="margin-top:6px;">${symLabels}</div>
          </div>
        </div>
      `,
      footerButtons: [
        { label: 'Tutup', className: 'btn btn-outline', onClick: closeModal },
        {
          label: 'Buka Panduan Penanganan',
          className: 'btn btn-primary',
          onClick: () => {
            closeModal();
            ctx.openHandlingGuide(item.topDiseaseId, item.speciesId);
          }
        }
      ]
    });
  },
  openDemoModal() {
    const bodyHtml = `
      <p style="font-size:0.88rem;color:var(--text-muted);">
        Pilih salah satu skenario uji untuk mengisi profil, wadah, dan gejala secara otomatis lalu menjalankan simulasi diagnosa:
      </p>
      <div class="list-stack">
        ${DEMO_SCENARIOS.map(
          (sc) => `
          <div class="list-item-card" style="background:var(--surface-subtle);">
            <strong style="font-size:0.92rem;color:var(--primary-dark);">${escapeHtml(sc.title)}</strong>
            <p style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(sc.subtitle)}</p>
            <div>
              <button type="button" class="btn btn-primary btn-sm" data-modal-scenario="${sc.id}">Jalankan Skenario</button>
            </div>
          </div>
        `
        ).join('')}
      </div>
    `;
    showModal({
      title: 'Pilih Skenario Demo PRD',
      bodyHtml,
      footerButtons: [
        {
          label: 'Reset Form',
          className: 'btn btn-outline',
          onClick: () => {
            ctx.resetScenarioDraft();
            closeModal();
            showToast('Form diagnosa di-reset ke awal.');
          }
        },
        { label: 'Tutup', className: 'btn btn-soft', onClick: closeModal }
      ]
    });

    document.querySelectorAll('[data-modal-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-modal-scenario');
        closeModal();
        ctx.runScenario(id);
      });
    });
  },
  runScenario(scenarioId) {
    const sc = DEMO_SCENARIOS.find((s) => s.id === scenarioId);
    if (!sc) return;
    state.draft = {
      ...state.draft,
      fishName: sc.fishName,
      speciesId: sc.speciesId,
      lifeStage: sc.lifeStage,
      useManualVolume: false,
      lengthCm: sc.lengthCm,
      widthCm: sc.widthCm,
      waterHeightCm: sc.waterHeightCm,
      manualVolume: '',
      enrichment: sc.enrichment,
      durationPreset: sc.durationPreset,
      durationDays: sc.durationDays,
      symptoms: [...sc.symptoms]
    };
    saveDraft(state.draft);
    showToast(`Menjalankan ${sc.title}...`, 'success');
    navigate('diagnose-process');
  },
  resetScenarioDraft() {
    state.draft = resetDraft();
    state.latestDiagnosis = null;
    if (state.route.startsWith('diagnose-')) {
      navigate('diagnose-profile', { pushHistory: false });
    }
  },
  restoreInitialData() {
    const data = resetToInitialDemoData();
    state.history = data.history;
    state.monitoring = data.monitoring;
    state.draft = data.draft;
    state.prefs = data.prefs;
    renderCurrentPage();
  },
  wipeAllData() {
    const data = clearAllDemoData();
    state.history = data.history;
    state.monitoring = data.monitoring;
    state.draft = data.draft;
    state.latestDiagnosis = null;
    renderCurrentPage();
  }
};

function renderCurrentPage() {
  const container = document.getElementById('app-content');
  if (!container) return;

  switch (state.route) {
    case 'dashboard':
      renderDashboard(container, ctx);
      break;
    case 'diagnose-profile':
      renderDiagnosisProfile(container, ctx);
      break;
    case 'diagnose-symptoms':
      renderSymptomChecker(container, ctx);
      break;
    case 'diagnose-process':
      state.activeCleanup = renderDiagnosisProcess(container, ctx) || null;
      break;
    case 'diagnose-result':
      renderDiagnosisResult(container, ctx);
      break;
    case 'handling-guide':
      renderHandlingGuide(container, ctx);
      break;
    case 'calculator':
      renderCalculator(container, ctx);
      break;
    case 'history':
      renderHistory(container, ctx);
      break;
    case 'monitoring':
      renderMonitoring(container, ctx);
      break;
    case 'info':
      renderInfoProfile(container, ctx);
      break;
    default:
      renderDashboard(container, ctx);
  }
}

function initApp() {
  document.getElementById('topbar-back-btn')?.addEventListener('click', goBack);
  document.getElementById('topbar-demo-btn')?.addEventListener('click', () => ctx.openDemoModal());
  document.getElementById('topbar-diagnose-btn')?.addEventListener('click', () => navigate('diagnose-profile'));
  document.getElementById('sidebar-calc-btn')?.addEventListener('click', () => navigate('calculator'));

  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });

  renderNavs();
  updateTopbar();
  renderCurrentPage();
}

document.addEventListener('DOMContentLoaded', initApp);
