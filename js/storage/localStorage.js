/**
 * Modul Penyimpanan Lokal (LocalStorage) untuk AquaCare Guide Prototype
 */

import { INITIAL_HISTORY, INITIAL_MONITORING } from '../data/dummyState.js';

const KEYS = {
  HISTORY: 'aquacare_history_v1',
  MONITORING: 'aquacare_monitoring_v1',
  DRAFT: 'aquacare_draft_v1',
  PREFS: 'aquacare_prefs_v1'
};

export function getDefaultDraft() {
  return {
    fishName: '',
    speciesId: 'IKN01',
    lifeStage: 'ADULT',
    useManualVolume: false,
    lengthCm: 30,
    widthCm: 20,
    waterHeightCm: 20,
    manualVolume: '',
    enrichment: 'MINIMAL',
    symptoms: [],
    durationPreset: 'BEBERAPA_HARI',
    durationDays: 3,
    activeSymptomCategory: 'tubuh_kulit_sirip'
  };
}

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in prototype
  }
}

export function loadHistory() {
  const data = safeRead(KEYS.HISTORY, null);
  if (!Array.isArray(data)) {
    const seeded = structuredClone(INITIAL_HISTORY);
    safeWrite(KEYS.HISTORY, seeded);
    return seeded;
  }
  return data;
}

export function saveHistory(list) {
  safeWrite(KEYS.HISTORY, list);
}

export function addHistoryEntry(entry) {
  const list = loadHistory();
  const updated = [entry, ...list];
  saveHistory(updated);
  return updated;
}

export function deleteHistoryEntry(id) {
  const list = loadHistory().filter((item) => item.id !== id);
  saveHistory(list);
  return list;
}

export function loadMonitoring() {
  const data = safeRead(KEYS.MONITORING, null);
  if (!Array.isArray(data)) {
    const seeded = structuredClone(INITIAL_MONITORING);
    safeWrite(KEYS.MONITORING, seeded);
    return seeded;
  }
  return data;
}

export function saveMonitoring(list) {
  safeWrite(KEYS.MONITORING, list);
}

export function loadDraft() {
  const data = safeRead(KEYS.DRAFT, null);
  if (!data || typeof data !== 'object') {
    return getDefaultDraft();
  }
  return { ...getDefaultDraft(), ...data };
}

export function saveDraft(draft) {
  safeWrite(KEYS.DRAFT, draft);
}

export function resetDraft() {
  const fresh = getDefaultDraft();
  saveDraft(fresh);
  return fresh;
}

export function loadPrefs() {
  return safeRead(KEYS.PREFS, { showReminderBanner: true });
}

export function savePrefs(prefs) {
  safeWrite(KEYS.PREFS, prefs);
}

export function resetToInitialDemoData() {
  const history = structuredClone(INITIAL_HISTORY);
  const monitoring = structuredClone(INITIAL_MONITORING);
  const draft = getDefaultDraft();
  const prefs = { showReminderBanner: true };
  safeWrite(KEYS.HISTORY, history);
  safeWrite(KEYS.MONITORING, monitoring);
  safeWrite(KEYS.DRAFT, draft);
  safeWrite(KEYS.PREFS, prefs);
  return { history, monitoring, draft, prefs };
}

export function clearAllDemoData() {
  safeWrite(KEYS.HISTORY, []);
  safeWrite(KEYS.MONITORING, []);
  const draft = getDefaultDraft();
  safeWrite(KEYS.DRAFT, draft);
  return { history: [], monitoring: [], draft };
}
