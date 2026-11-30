import { MEDICINE_DATABASE } from '../data/medicines';
import type { MedicineDbItem, ScannedMedication } from '../types';

export interface RawScannedMed {
  name?: string;
  tablets?: string;
  quantity?: string;
  note?: string;
  instructions?: string;
  description?: string;
  intervalHours?: number;
}

/**
 * Known drug-name confusions from cursive handwriting.
 * Maps a misread name to the likely correct name when context matches.
 */
const DRUG_NAME_CONFUSIONS: Record<string, { correct: string; contextKeywords: string[] }> = {
  salbutamol: {
    correct: 'Sambong',
    contextKeywords: ['herbal', 'kidney', 'stone', 'diuretic', 'edema', 'blumea', 're-leaf', 'sambong forte'],
  },
  sambong: {
    correct: 'Salbutamol',
    contextKeywords: ['asthma', 'wheez', 'inhaler', 'puff', 'bronchodilator', 'ventolin', 'airway'],
  },
};

function applyDrugNameConfusionFix(name: string, note: string, description: string): string {
  const lowerName = name.toLowerCase().trim();
  const context = `${note} ${description}`.toLowerCase();

  for (const [misread, fix] of Object.entries(DRUG_NAME_CONFUSIONS)) {
    if (lowerName === misread.toLowerCase()) {
      const hasContext = fix.contextKeywords.some((kw) => context.includes(kw.toLowerCase()));
      if (hasContext) {
        return fix.correct;
      }
    }
  }

  return name;
}

export interface BuildEnhancedOcrCanvasResult {
  canvas: HTMLCanvasElement;
}

export function buildEnhancedOcrCanvas(srcCanvas: HTMLCanvasElement): HTMLCanvasElement {
  const out = document.createElement('canvas');
  out.width = srcCanvas.width;
  out.height = srcCanvas.height;
  const ctx = out.getContext('2d');
  if (ctx) {
    ctx.filter = 'grayscale(100%) contrast(145%) brightness(106%)';
    ctx.drawImage(srcCanvas, 0, 0);
    ctx.filter = 'none';
  }
  return out;
}

export function buildHighContrastOcrCanvas(srcCanvas: HTMLCanvasElement): HTMLCanvasElement {
  const scale = srcCanvas.width < 1200 ? 1.5 : 1.0;
  const out = document.createElement('canvas');
  out.width = Math.round(srcCanvas.width * scale);
  out.height = Math.round(srcCanvas.height * scale);
  const ctx = out.getContext('2d');
  if (ctx) {
    ctx.filter = 'grayscale(100%) contrast(185%) brightness(112%)';
    ctx.drawImage(srcCanvas, 0, 0, out.width, out.height);
    ctx.filter = 'none';
  }
  return out;
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function fuzzyMatchDbDrug(lineLower: string): MedicineDbItem | null {
  const cleaned = lineLower.replace(/[^a-z0-9+\s-]/g, ' ');
  const tokens = cleaned.split(/\s+/).filter((t) => t.length >= 4);

  for (const item of MEDICINE_DATABASE) {
    const genericLow = item.generic.toLowerCase();
    const firstWord = genericLow.split(/[\s(+]/)[0];
    if (firstWord && firstWord.length >= 4 && cleaned.includes(firstWord)) {
      return item;
    }
    const brandList = item.brands
      .toLowerCase()
      .split(',')
      .map((s) => s.trim());
    for (const b of brandList) {
      const bFirst = b.split(/\s+/)[0];
      if (bFirst && bFirst.length >= 4 && cleaned.includes(bFirst)) {
        return item;
      }
    }
  }

  let bestMatch: MedicineDbItem | null = null;
  let bestScore = Infinity;
  for (const item of MEDICINE_DATABASE) {
    const candidates = [
      item.generic.toLowerCase().split(/[\s(+]/)[0],
      ...item.brands
        .toLowerCase()
        .split(',')
        .map((s) => s.trim().split(/\s+/)[0]),
    ].filter((c): c is string => Boolean(c && c.length >= 4));

    for (const cand of candidates) {
      for (const tok of tokens) {
        if (tok.startsWith(cand.slice(0, 4)) || cand.startsWith(tok.slice(0, 4))) {
          const dist = levenshteinDistance(tok.slice(0, cand.length), cand);
          const maxAllowed = Math.max(2, Math.floor(cand.length * 0.45));
          if (dist <= maxAllowed && dist < bestScore) {
            bestScore = dist;
            bestMatch = item;
          }
        }
      }
    }
  }
  return bestMatch;
}

export function parseRawTextWithFormulary(rawText: string): {
  medications: RawScannedMed[];
  rawText: string;
} {
  const lines = (rawText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const meds: RawScannedMed[] = [];
  const seenIds = new Set<string>();

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lower = line.toLowerCase();
    const matched = fuzzyMatchDbDrug(lower);
    if (matched && !seenIds.has(matched.id)) {
      seenIds.add(matched.id);
      const contextBlock = [line, lines[i + 1] || '', lines[i + 2] || ''].join(' ');
      const qtyMatch = contextBlock.match(/#\s*(\d+)/);
      const tabMatch = contextBlock.match(
        /(\d+(?:\.\d+)?)\s*(?:tab|tabs|tablet|tablets|cap|caps|capsule|capsules)/i
      );
      const hoursMatch = contextBlock.match(/(?:every|q|ir)\s*(\d{1,2})\s*(?:h|hr|hrs|hour|hours)/i);
      const timesDayMatch = contextBlock.match(/(\d+)\s*(?:x|times)\s*(?:a\s*)?(?:day|daily)/i);

      let intervalHours = matched.defaultIntervalHours;
      if (hoursMatch) intervalHours = Math.max(1, Math.min(24, parseInt(hoursMatch[1], 10)));
      else if (timesDayMatch) {
        const perDay = parseInt(timesDayMatch[1], 10);
        if (perDay > 0) intervalHours = Math.max(1, Math.round(24 / perDay));
      }

      const perDose = tabMatch ? `${tabMatch[1]} tablet(s) per dose` : matched.defaultTablets;
      const totalPart = qtyMatch ? ` (#${qtyMatch[1]} total)` : '';

      meds.push({
        name: `${matched.generic} ${matched.strength}`.trim(),
        tablets: `${perDose}${totalPart}`,
        note: hoursMatch
          ? `Drink this every ${intervalHours} hours`
          : timesDayMatch
            ? `Drink this ${timesDayMatch[1]} times a day (every ${intervalHours} hours)`
            : matched.defaultNote,
        description: matched.description,
        intervalHours,
      });
    }
  }

  return { medications: meds, rawText };
}

export async function scanWithServerGemini(
  canvas: HTMLCanvasElement
): Promise<{ medications: RawScannedMed[]; modelUsed?: string }> {
  const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  const base64Data = dataUrl.split(',')[1];
  if (!base64Data) {
    throw new Error('Could not encode prescription image for reading.');
  }

  const response = await fetch('/api/scan-prescription', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imageBase64: base64Data,
      mimeType: 'image/jpeg',
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    medications?: RawScannedMed[];
    modelUsed?: string;
    error?: string;
  };

  if (!response.ok) {
    throw new Error(payload.error || `Prescription scan failed (HTTP ${response.status}).`);
  }

  return {
    medications: Array.isArray(payload.medications) ? payload.medications : [],
    modelUsed: payload.modelUsed,
  };
}

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), {
        once: true,
      });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

interface TesseractGlobal {
  PSM?: { SPARSE_TEXT?: string };
  createWorker: (
    lang: string,
    oem?: number,
    options?: Record<string, string>
  ) => Promise<{
    setParameters: (params: Record<string, unknown>) => Promise<void>;
    recognize: (img: HTMLCanvasElement) => Promise<{ data?: { text?: string } }>;
    terminate: () => Promise<void>;
  }>;
}

export async function readWithOfflineTesseract(
  sourceCanvas: HTMLCanvasElement
): Promise<{ medications: RawScannedMed[] }> {
  const win = window as unknown as { Tesseract?: TesseractGlobal };
  const cdnUrl = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';

  if (!win.Tesseract) {
    try {
      await loadScriptOnce(cdnUrl);
    } catch {
      return { medications: [] };
    }
  }

  if (!win.Tesseract) return { medications: [] };

  let worker: Awaited<ReturnType<TesseractGlobal['createWorker']>> | null = null;
  try {
    worker = await win.Tesseract.createWorker('eng', 1);
    await worker.setParameters({
      tessedit_pageseg_mode: win.Tesseract.PSM?.SPARSE_TEXT || '11',
    });
    const targetCanvas = buildHighContrastOcrCanvas(sourceCanvas);
    const result = await worker.recognize(targetCanvas);
    const rawText = result?.data?.text || '';
    return parseRawTextWithFormulary(rawText);
  } catch {
    return { medications: [] };
  } finally {
    if (worker) {
      try {
        await worker.terminate();
      } catch {
        // ignore termination error
      }
    }
  }
}

export function normalizeScannedMed(rawMed: RawScannedMed, index: number): ScannedMedication {
  const name = String(rawMed?.name || `Medication ${index + 1}`).trim();
  const correctedName = applyDrugNameConfusionFix(name, String(rawMed?.note || ''), String(rawMed?.description || ''));
  const dbMatch = MEDICINE_DATABASE.find(
    (d) =>
      correctedName.toLowerCase().includes(d.generic.toLowerCase().split(' ')[0]) ||
      d.brands
        .toLowerCase()
        .split(',')
        .some((b) => correctedName.toLowerCase().includes(b.trim().toLowerCase()))
  );

  let intervalHours = Number(rawMed?.intervalHours) || (dbMatch ? dbMatch.defaultIntervalHours : 8);
  const noteText = String(rawMed?.note || rawMed?.instructions || '').trim();
  const everyMatch = noteText.match(/every\s+(\d{1,2})\s*(?:hour|hr|hrs|h)/i);
  const timesDayMatch = noteText.match(/(\d+)\s*(?:times|x)\s*(?:a\s*)?(?:day|daily)/i);
  if (everyMatch) {
    intervalHours = Math.max(1, Math.min(24, parseInt(everyMatch[1], 10)));
  } else if (timesDayMatch) {
    const d = parseInt(timesDayMatch[1], 10);
    if (d > 0) intervalHours = Math.max(1, Math.round(24 / d));
  }

  const tablets = String(
    rawMed?.tablets ||
      rawMed?.quantity ||
      (dbMatch ? dbMatch.defaultTablets : '1 tablet per dose')
  ).trim();

  const note = noteText || (dbMatch ? dbMatch.defaultNote : `Drink this every ${intervalHours} hours`);
  const description = String(
    rawMed?.description || (dbMatch ? dbMatch.description : '')
  ).trim();

  return {
    id: `scan-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
    name: correctedName,
    tablets,
    note,
    description,
    intervalHours,
  };
}

export function generateSamplePrescriptionDataUrl(): string {
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = 920;
  sampleCanvas.height = 1120;
  const ctx = sampleCanvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, sampleCanvas.width, sampleCanvas.height);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.fillText('7 Bagay Road, Caritan Centro, Tuguegarao City', 65, 75);
  ctx.font = '18px Inter, sans-serif';
  ctx.fillStyle = '#334155';
  ctx.fillText('Name: Rayver Cruz                 Age: 21     Date: 11/04/2026', 65, 118);

  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillStyle = '#1e293b';
  ctx.fillText('Rx', 65, 195);

  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillStyle = '#0f172a';
  const rxLines = [
    'Cefuroxime 500 mg tablet   # 14',
    '   Sig: 1 tab 2x daily x 7 days (after meals)',
    '',
    'Paracetamol 500 mg tablet   # 16',
    '   Sig: 1 tab every 4 hrs x 6 doses',
    '   fever as needed for pain',
    '',
    'Sambong tablet 500 mg   # 15',
    '   Sig: 1 tab 3x daily x 5 days',
  ];
  let y = 265;
  for (const line of rxLines) {
    ctx.fillText(line, 125, y);
    y += 44;
  }

  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillStyle = '#1e293b';
  ctx.fillText('Alexann Marielle M. Paulino, MD', 460, 880);
  ctx.font = '16px Inter, sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('License No. 0149874   •   "OBSERVE GENERIC LAW"', 460, 912);

  return sampleCanvas.toDataURL('image/jpeg', 0.92);
}

let sharedAudioCtx: AudioContext | null = null;

export function playAlarmChime(): void {
  try {
    const win = window as unknown as {
      AudioContext?: typeof AudioContext;
      webkitAudioContext?: typeof AudioContext;
    };
    const AudioContextClass = win.AudioContext || win.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioContextClass();
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }

    const now = sharedAudioCtx.currentTime;
    const notes = [880, 1174.66, 880];
    notes.forEach((freq, idx) => {
      if (!sharedAudioCtx) return;
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.18);
      gain.gain.setValueAtTime(0.001, now + idx * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.18 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.18 + 0.16);
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now + idx * 0.18);
      osc.stop(now + idx * 0.18 + 0.17);
    });
  } catch {
    // ignore Web Audio restrictions
  }
}

export function formatCountdown(remainingMs: number): string {
  const totalSecs = Math.max(0, Math.floor(remainingMs / 1000));
  const hrs = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

export function formatClockTime(ms: number | null): string {
  if (!ms) return 'Not taken yet';
  return new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function toDatetimeLocalValue(ms: number | null): string {
  const d = new Date(ms || Date.now());
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60000);
  return local.toISOString().slice(0, 16);
}
