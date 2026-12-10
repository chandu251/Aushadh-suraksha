import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

const MAX_BASE64_LENGTH = 8_500_000; // ~6.3 MB decoded image limit

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/extract-medicine-from-photo', async (req, res) => {
    try {
      const { imageBase64, mimeType } = req.body ?? {};

      if (typeof mimeType !== 'string' || !ALLOWED_MIME_TYPES.has(mimeType.toLowerCase())) {
        return res.status(400).json({
          error: 'Unsupported image format. Please upload a JPEG, PNG, or WebP photo.',
        });
      }

      if (
        typeof imageBase64 !== 'string' ||
        imageBase64.length < 32 ||
        imageBase64.length > MAX_BASE64_LENGTH ||
        !/^[A-Za-z0-9+/=]+$/.test(imageBase64)
      ) {
        return res.status(400).json({
          error: 'Invalid or oversized image data. Please upload a clear photo under 6 MB.',
        });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Photo scanning is temporarily unavailable because the server GEMINI_API_KEY is not configured. Please type the medicine name in the search bar instead.',
        });
      }

      const normalizedMime = mimeType.toLowerCase() === 'image/jpg' ? 'image/jpeg' : mimeType.toLowerCase();

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: normalizedMime,
                data: imageBase64,
              },
            },
            {
              text: 'Inspect this image of a medicine strip, bottle, box, or label. Extract ONLY the brand name, active ingredient(s)/salt name(s), and dosage form visibly printed on the packaging. Do NOT guess unseen ingredients and do NOT generate disposal instructions.',
            },
          ],
        },
        config: {
          systemInstruction:
            'You are an OCR extraction assistant for medicine labels. Only report text clearly visible on the medicine package or strip. Never invent ingredients, never guess blurred text, and never provide medical or disposal advice.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isMedicineLabel: {
                type: Type.BOOLEAN,
                description: 'True only if the image clearly shows a medicine package, strip, bottle, or label.',
              },
              detectedBrandName: {
                type: Type.STRING,
                description: 'Visible brand name printed on the pack, or empty string if unreadable/absent.',
              },
              detectedIngredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'List of active pharmaceutical ingredients or salt names visibly printed (without strength numbers if possible, e.g. "Tramadol Hydrochloride", "Paracetamol").',
              },
              dosageForm: {
                type: Type.STRING,
                description: 'Visible dosage form such as Tablet, Capsule, Syrup, Injection, Patch, Cream, or empty string.',
              },
              confidence: {
                type: Type.STRING,
                description: 'One of: high, medium, low.',
              },
            },
            required: [
              'isMedicineLabel',
              'detectedBrandName',
              'detectedIngredients',
              'dosageForm',
              'confidence',
            ],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        return res.status(502).json({
          error: 'Could not read structured medicine information from the photo. Please try a clearer photo or enter the name manually.',
        });
      }

      return res.json({
        isMedicineLabel: Boolean(parsed.isMedicineLabel),
        detectedBrandName:
          typeof parsed.detectedBrandName === 'string' ? parsed.detectedBrandName.trim() : '',
        detectedIngredients: Array.isArray(parsed.detectedIngredients)
          ? parsed.detectedIngredients
              .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
              .map((item) => item.trim())
          : [],
        dosageForm: typeof parsed.dosageForm === 'string' ? parsed.dosageForm.trim() : '',
        confidence:
          parsed.confidence === 'high' || parsed.confidence === 'medium' || parsed.confidence === 'low'
            ? parsed.confidence
            : 'low',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Photo extraction error:', message);
      return res.status(502).json({
        error: 'Unable to analyze the medicine photo right now. Please try typing the medicine name instead.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Aushadh Suraksha server running on http://0.0.0.0:${port}`);
  });
}

startServer();
