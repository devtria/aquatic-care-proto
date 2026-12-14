/**
 * Mesin Simulasi Sistem Pakar Hibrida AquaCare Guide:
 * - Kalkulasi Volume Wadah & Takaran (Bagian 4.3.A PRD)
 * - Indeks Sensitivitas / Kerentanan Turunan 1-10 (Bagian 4.1.A PRD)
 * - Forward Chaining R01-R14 (Bagian 4.2 PRD)
 * - Fuzzy Sugeno Orde 0 (Bagian 4.1.B & 4.1.C PRD)
 * - Safety Guardrails per Spesies (Bagian 4.3.B PRD)
 */

import { getSpeciesById, UNIVERSAL_GUARDRAILS } from '../data/species.js';
import { getSymptomById } from '../data/symptoms.js';
import { getDiseaseById } from '../data/diseases.js';
import {
  FORWARD_CHAINING_RULES,
  SUGENO_PARAMS,
  DEMO_SUGENO_RULE_BASE
} from '../data/rules.js';

export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/**
 * V_air = (p * l * t_air / 1000) * 0.85
 */
export function calculateEffectiveVolume(lengthCm, widthCm, waterHeightCm) {
  const p = Number(lengthCm);
  const l = Number(widthCm);
  const t = Number(waterHeightCm);
  if (!Number.isFinite(p) || !Number.isFinite(l) || !Number.isFinite(t) || p <= 0 || l <= 0 || t <= 0) {
    return 0;
  }
  const raw = ((p * l * t) / 1000) * 0.85;
  return Math.round(raw * 100) / 100;
}

/**
 * V_ganti = V_air * (p_ganti / 100)
 * M_bahan = V_air * C
 */
export function calculateWaterChangeAndDose(vAir, percentChange, concentrationGL = 0) {
  const v = Math.max(0, Number(vAir) || 0);
  const p = clamp(Number(percentChange) || 0, 0, 100);
  const c = Math.max(0, Number(concentrationGL) || 0);

  return {
    vAir: Math.round(v * 100) / 100,
    vGanti: Math.round(v * (p / 100) * 100) / 100,
    mBahan: Math.round(v * c * 100) / 100
  };
}

/**
 * Indeks Sensitivitas / Kerentanan Turunan (1.0 - 10.0)
 * S_turunan = clamp(S_dasar + delta_wadah + delta_lingkungan, 1.0, 10.0)
 */
export function calculateDerivedSensitivity({
  speciesId,
  lifeStage,
  vAir,
  enrichment,
  durationDays,
  selectedSymptoms = []
}) {
  const species = getSpeciesById(speciesId);
  const sDasar = species ? species.sDasarDummy : 5.0;
  const vMin = species ? species.vMinDummy : 15.0;

  let deltaWadah = 0;
  const factors = [];

  // Penyesuaian volume wadah terlalu kecil (+0.5 hingga +1.5, dummy)
  if (vAir > 0 && vAir < vMin) {
    const deficitRatio = clamp(1 - vAir / vMin, 0, 1);
    const smallTankPenalty = Math.round((0.5 + deficitRatio * 1.0) * 10) / 10;
    deltaWadah += smallTankPenalty;
    factors.push(`Volume wadah (${vAir.toFixed(1)} L) di bawah acuan demo spesies (${vMin} L): +${smallTankPenalty}`);
  }

  // Penyesuaian pengayaan wadah
  if (enrichment === 'KOSONG_BARREN') {
    deltaWadah += 1.0;
    factors.push('Pengayaan wadah KOSONG_BARREN: +1.0');
  } else if (enrichment === 'MINIMAL') {
    deltaWadah += 0.5;
    factors.push('Pengayaan wadah MINIMAL: +0.5');
  } else {
    factors.push('Pengayaan wadah MEMADAI: +0.0');
  }

  let deltaLingkungan = 0;
  if (lifeStage === 'FRY' || lifeStage === 'JUVENILE') {
    deltaLingkungan += 0.5;
    factors.push(`Fase hidup sensitif (${lifeStage}): +0.5`);
  }

  const hasWaterQualitySymptom = selectedSymptoms.some((id) => {
    const sym = getSymptomById(id);
    return sym && sym.isWaterQualitySign;
  });

  if (Number(durationDays) > 4 || hasWaterQualitySymptom) {
    deltaLingkungan += 0.5;
    const reason =
      Number(durationDays) > 4 && hasWaterQualitySymptom
        ? 'Durasi gejala lama (>4 hari) & tanda gangguan pernapasan/kualitas air'
        : Number(durationDays) > 4
          ? 'Durasi gejala lama (>4 hari)'
          : 'Tanda gangguan pernapasan/kualitas air (G09/G17/G24/G25)';
    factors.push(`${reason}: +0.5`);
  }

  const rawSum = sDasar + deltaWadah + deltaLingkungan;
  const sTurunan = Math.round(clamp(rawSum, 1.0, 10.0) * 10) / 10;

  return {
    sDasar,
    deltaWadah: Math.round(deltaWadah * 10) / 10,
    deltaLingkungan: Math.round(deltaLingkungan * 10) / 10,
    sTurunan,
    factors
  };
}

/**
 * Forward Chaining (R01 - R14)
 */
export function runForwardChaining(selectedSymptomIds = []) {
  const activeSet = new Set(selectedSymptomIds);
  if (activeSet.size === 0) {
    return {
      emptySelection: true,
      mode: 'NONE',
      candidates: []
    };
  }

  const evaluated = FORWARD_CHAINING_RULES.map((rule) => {
    const matchedCore = rule.core.filter((g) => activeSet.has(g));
    const missingCore = rule.core.filter((g) => !activeSet.has(g));
    const matchedSupporting = rule.supporting.filter((g) => activeSet.has(g));

    const cInti = matchedCore.length;
    const totalInti = rule.core.length;
    const cDukung = matchedSupporting.length;
    const totalDukung = Math.max(1, rule.supporting.length);

    const ratio = 100 * (0.7 * (cInti / totalInti) + 0.3 * (cDukung / totalDukung));
    const matchRatio = Math.round(ratio * 100) / 100;
    const isFullMatch = cInti === totalInti;

    return {
      ruleId: rule.id,
      diseaseId: rule.diseaseId,
      disease: getDiseaseById(rule.diseaseId),
      isFullMatch,
      cInti,
      totalInti,
      cDukung,
      totalDukung,
      matchedCore,
      missingCore,
      matchedSupporting,
      matchRatio
    };
  });

  const fullMatches = evaluated
    .filter((item) => item.isFullMatch)
    .sort((a, b) => b.matchRatio - a.matchRatio || b.cInti - a.cInti);

  const partialMatches = evaluated
    .filter((item) => !item.isFullMatch && item.cInti >= 1)
    .sort((a, b) => b.matchRatio - a.matchRatio || b.cInti - a.cInti);

  if (fullMatches.length > 0) {
    return {
      emptySelection: false,
      mode: 'TERPENUHI_PENUH',
      candidates: fullMatches,
      relatedPartialCandidates: partialMatches
    };
  }

  return {
    emptySelection: false,
    mode: partialMatches.length > 0 ? 'KANDIDAT_TERDEKAT' : 'TIDAK_COCOK',
    candidates: partialMatches,
    relatedPartialCandidates: []
  };
}

/**
 * Fungsi Keanggotaan Segitiga
 */
export function triangleMF(x, a, b, c) {
  if (x <= a || x >= c) return 0;
  if (x > a && x < b) return (x - a) / (b - a);
  return (c - x) / (c - b);
}

/**
 * Fungsi Keanggotaan Trapesium dengan penanganan batas ujung domain
 */
export function trapezoidMF(x, a, b, c, d) {
  if (a === b && x <= b) return 1;
  if (c === d && x >= c) return 1;
  if (x <= a || x >= d) return 0;
  if (x > a && x < b) return (x - a) / (b - a);
  if (x >= b && x <= c) return 1;
  return (d - x) / (d - c);
}

function evalMF(x, def) {
  if (def.type === 'triangle') {
    const [a, b, c] = def.params;
    return triangleMF(x, a, b, c);
  }
  const [a, b, c, d] = def.params;
  return trapezoidMF(x, a, b, c, d);
}

export function getUrgencyCategory(score) {
  if (score < 45.0) {
    return {
      label: 'Pantau & Perbaikan Kualitas Air',
      level: 'low',
      badgeClass: 'badge-success'
    };
  }
  if (score < 75.0) {
    return {
      label: 'Karantina Terpantau',
      level: 'medium',
      badgeClass: 'badge-warning'
    };
  }
  return {
    label: 'Darurat / Prioritas Tinggi',
    level: 'high',
    badgeClass: 'badge-danger'
  };
}

/**
 * Perhitungan Fuzzy Sugeno Orde 0
 */
export function runFuzzySugeno(matchRatio, durationDays, sTurunan) {
  const x1 = clamp(Number(matchRatio) || 0, 0, 100);
  const x2 = clamp(Number(durationDays) || 0, 0, 14);
  const x3 = clamp(Number(sTurunan) || 1, 1, 10);

  const muKecocokan = {
    RENDAH: evalMF(x1, SUGENO_PARAMS.kecocokan.RENDAH),
    SEDANG: evalMF(x1, SUGENO_PARAMS.kecocokan.SEDANG),
    TINGGI: evalMF(x1, SUGENO_PARAMS.kecocokan.TINGGI)
  };

  const muDurasi = {
    BARU: evalMF(x2, SUGENO_PARAMS.durasi.BARU),
    BEBERAPA_HARI: evalMF(x2, SUGENO_PARAMS.durasi.BEBERAPA_HARI),
    LAMA: evalMF(x2, SUGENO_PARAMS.durasi.LAMA)
  };

  const muSensitivitas = {
    RENDAH: evalMF(x3, SUGENO_PARAMS.sensitivitas.RENDAH),
    SEDANG: evalMF(x3, SUGENO_PARAMS.sensitivitas.SEDANG),
    TINGGI: evalMF(x3, SUGENO_PARAMS.sensitivitas.TINGGI)
  };

  let weightedSum = 0;
  let alphaSum = 0;
  const activeRules = [];

  for (const rule of DEMO_SUGENO_RULE_BASE) {
    const alpha = Math.min(
      muKecocokan[rule.kecocokan],
      muDurasi[rule.durasi],
      muSensitivitas[rule.sensitivitas]
    );
    if (alpha > 0) {
      const z = SUGENO_PARAMS.singletons[rule.output];
      weightedSum += alpha * z;
      alphaSum += alpha;
      activeRules.push({
        ...rule,
        alpha: Math.round(alpha * 1000) / 1000,
        z
      });
    }
  }

  if (alphaSum <= 0) {
    return {
      valid: false,
      score: null,
      category: null,
      activeRules: [],
      inputs: { x1, x2, x3 },
      memberships: { muKecocokan, muDurasi, muSensitivitas },
      error: 'Perhitungan demo belum dapat menghasilkan skor urgensi yang valid (tidak terdapat firing strength positif).'
    };
  }

  const score = Math.round((weightedSum / alphaSum) * 100) / 100;
  return {
    valid: true,
    score,
    category: getUrgencyCategory(score),
    activeRules,
    inputs: { x1, x2, x3 },
    memberships: { muKecocokan, muDurasi, muSensitivitas },
    error: null
  };
}

/**
 * Mengambil Safety Guardrails spesifik spesies + universal
 */
export function getSpeciesGuardrails(speciesId) {
  const species = getSpeciesById(speciesId);
  return {
    species,
    specific: species ? species.guardrails : null,
    universal: UNIVERSAL_GUARDRAILS
  };
}

/**
 * Menjalankan simulasi diagnosa lengkap (Forward Chaining + S_turunan + Sugeno Orde 0 + Guardrails)
 */
export function runFullDiagnosisSimulation(profile, symptomIds, durationDays) {
  const fcResult = runForwardChaining(symptomIds);
  if (fcResult.emptySelection) {
    return {
      ok: false,
      reason: 'EMPTY_SYMPTOMS',
      message: 'Pilih minimal satu gejala teramati sebelum menjalankan simulasi diagnosa.'
    };
  }

  const vAir =
    profile.manualVolume && Number(profile.manualVolume) > 0
      ? Number(profile.manualVolume)
      : calculateEffectiveVolume(profile.lengthCm, profile.widthCm, profile.waterHeightCm);

  const sensitivity = calculateDerivedSensitivity({
    speciesId: profile.speciesId,
    lifeStage: profile.lifeStage,
    vAir,
    enrichment: profile.enrichment,
    durationDays,
    selectedSymptoms: symptomIds
  });

  const topCandidate = fcResult.candidates[0] || null;
  const topMatchRatio = topCandidate ? topCandidate.matchRatio : 0;

  const sugeno = topCandidate
    ? runFuzzySugeno(topMatchRatio, durationDays, sensitivity.sTurunan)
    : {
        valid: false,
        score: null,
        category: null,
        activeRules: [],
        error: 'Tidak ada kandidat aturan dengan gejala inti yang cocok untuk dihitung urgensinya.'
      };

  const guardrails = getSpeciesGuardrails(profile.speciesId);

  return {
    ok: true,
    vAir,
    forwardChaining: fcResult,
    sensitivity,
    sugeno,
    guardrails
  };
}
