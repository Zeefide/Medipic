import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

function getErrorStatus(err) {
  const e = err;
  if (typeof e?.statusCode === 'number') return e.statusCode;
  if (typeof e?.status === 'number') return e.status;
  const msg = e?.message || '';
  if (msg.includes('503') || msg.includes('UNAVAILABLE')) return 503;
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) return 429;
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED')) return 403;
  if (msg.includes('400') || msg.includes('API_KEY_INVALID')) return 400;
  return 500;
}

async function generatePrescriptionJson(ai, mimeType, imageBase64, prompt) {
  const attempts = [
    { model: 'gemini-2.5-flash', thinkingLevel: ThinkingLevel.LOW },
    { model: 'gemini-2.0-flash-lite' },
  ];

  let lastErr = null;

  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i];
    if (i > 0) {
      await new Promise((resolve) => setTimeout(resolve, 700 * i));
    }

    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: imageBase64,
              },
            },
            { text: prompt },
          ],
        },
        config: {
          ...(attempt.thinkingLevel
            ? { thinkingConfig: { thinkingLevel: attempt.thinkingLevel } }
            : {}),
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              medications: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: {
                      type: Type.STRING,
                      description: 'Medicine name and strength if visible.',
                    },
                    tablets: {
                      type: Type.STRING,
                      description: 'Tablets/capsules per dose and total count.',
                    },
                    note: {
                      type: Type.STRING,
                      description: 'Plain-English dosing instruction.',
                    },
                    description: {
                      type: Type.STRING,
                      description: 'Brief description of what the medicine treats.',
                    },
                    intervalHours: {
                      type: Type.INTEGER,
                      description: 'Hours between doses (e.g. 24, 12, 8, 6, 4).',
                    },
                  },
                  required: ['name', 'tablets', 'note', 'description'],
                },
              },
            },
            required: ['medications'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('Model returned an empty response for this image.');
      }

      return { text: rawText, modelUsed: attempt.model };
    } catch (err) {
      lastErr = err;
      const status = getErrorStatus(err);
      if (status !== 503 && status !== 429) {
        throw err;
      }
    }
  }

  throw lastErr ?? new Error('Unable to process prescription with Gemini Vision.');
}

const PROMPT = [
  'You are an expert clinical pharmacist specializing in reading handwritten medical prescriptions and pharmacy receipts.',
  'Carefully examine the entire image in any orientation (upright, rotated, or tilted).',
  'Decipher physician cursive handwriting, faint ink, and medical shorthand (such as Rx, Sig, #, OD, BID, TID, QID, q4h, q6h, q8h, q12h, PRN, tab, cap, syr, susp, x 7d).',
  'Extract every medication visible on the prescription or receipt, even if the handwriting is messy or partially abbreviated.',
  'CRITICAL: Doctor handwriting often makes these look identical. Read letter-by-letter and do not guess:',
  '- "Sambong" (herbal, Blumea balsamifera) vs "Salbutamol" (asthma inhaler/tablet) — these are completely different medicines. Look at the first syllable: "Sam-" vs "Sal-".',
  '- If the word starts with "Sam-" it is Sambong; if it starts with "Sal-" it is Salbutamol. Never substitute one for the other.',
  'For each medication provide:',
  '- name: Medicine name and strength if visible (e.g., "Cefuroxime 500 mg")',
  '- tablets: Dose per intake and total quantity if shown (e.g., "1 tablet per dose (#14 tablets)")',
  '- note: Clear plain-English dosing instruction (e.g., "Drink this every 12 hours after meals")',
  '- description: Brief plain-English description of what this medicine treats or how it helps',
  '- intervalHours: Integer hours between doses (24 for once daily/OD, 12 for BID/2x daily, 8 for TID/3x daily, 6 for QID/4x daily, 4 for q4h)',
  'Only return an empty medications list if the image clearly does not contain any prescription, medicine label, or pharmacy receipt.',
].join('\n');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { imageBase64, mimeType } = req.body || {};

    if (!imageBase64) {
      res.status(400).json({ error: 'Missing prescription image data.' });
      return;
    }

    const rawMimeType =
      typeof mimeType === 'string' ? mimeType.trim().toLowerCase() : 'image/jpeg';

    if (!ALLOWED_MIME_TYPES.has(rawMimeType)) {
      res.status(400).json({ error: 'Unsupported image format. Please upload a JPEG, PNG, or WebP photo.' });
      return;
    }

    if (imageBase64.length > 10 * 1024 * 1024) {
      res.status(413).json({ error: 'Image is too large. Please upload a smaller prescription photo.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(500).json({ error: 'GEMINI_API_KEY is not configured. Please add it in Vercel Project Settings > Environment Variables.' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const { text: rawText, modelUsed } = await generatePrescriptionJson(
      ai,
      rawMimeType,
      imageBase64,
      PROMPT
    );

    let parsed = { medications: [] };
    try {
      parsed = JSON.parse(rawText);
    } catch {
      const cleaned = rawText.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
      parsed = JSON.parse(cleaned);
    }

    const rawList = Array.isArray(parsed.medications) ? parsed.medications : [];
    const medications = rawList.map((med, index) => ({
      name:
        typeof med.name === 'string' && med.name.trim()
          ? med.name.trim()
          : `Medication ${index + 1}`,
      tablets:
        typeof med.tablets === 'string' && med.tablets.trim()
          ? med.tablets.trim()
          : '1 tablet per dose',
      note:
        typeof med.note === 'string' && med.note.trim()
          ? med.note.trim()
          : 'Take as directed by your doctor',
      description: typeof med.description === 'string' ? med.description.trim() : '',
      intervalHours:
        typeof med.intervalHours === 'number' && Number.isFinite(med.intervalHours)
          ? Math.max(1, Math.min(48, Math.round(med.intervalHours)))
          : undefined,
    }));

    res.status(200).json({ medications, modelUsed });
  } catch (err) {
    const errorObj = err;
    const status = getErrorStatus(err);
    const message = errorObj?.message || 'Failed to read prescription with Gemini Vision.';

    if (status === 400 || status === 403) {
      res.status(status).json({
        error: 'Invalid or unauthorized Gemini API key. Please check Settings > Secrets.',
      });
      return;
    }
    if (status === 429) {
      res.status(429).json({
        error: 'Gemini API rate limit reached. Please wait a moment or check your plan in Settings > Secrets.',
      });
      return;
    }
    if (status === 503) {
      res.status(503).json({
        error: 'Gemini Vision service is temporarily busy. Please try scanning again in a few seconds.',
      });
      return;
    }

    res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
}
