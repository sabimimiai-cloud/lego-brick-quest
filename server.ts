import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

interface GenerateQuestPayload {
  theme: string;
  customIdea?: string;
  difficulty: string;
  timeLabel: string;
  brickTypes: string[];
  hasMixedBox: boolean;
  customPiecesNote?: string;
  buildMode: string;
  preference: string;
  experienceMode: string;
  avoidTitles?: string[];
}

app.post('/api/generate-quest', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(200).json({ mode: 'deterministic', reason: 'API key not configured' });
    return;
  }

  const body = req.body as GenerateQuestPayload;
  if (!body || !body.theme || !body.difficulty) {
    res.status(400).json({ error: 'Missing required quest parameters.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const brickSummary = body.hasMixedBox
      ? 'Mixed box of assorted bricks' + (body.brickTypes.length ? ` plus ${body.brickTypes.join(', ')}` : '')
      : body.brickTypes.length > 0
      ? body.brickTypes.join(', ')
      : 'Basic assorted bricks';

    const prompt = [
      `Create an original, fun physical plastic brick building challenge (NOT step-by-step piece instructions).`,
      `Audience mode: ${body.experienceMode} (adapt vocabulary, tone, and complexity clearly for this age/group).`,
      `Theme: ${body.theme}${body.customIdea ? ` (Builder's own idea: ${body.customIdea})` : ''}.`,
      `Difficulty: ${body.difficulty}.`,
      `Suggested time: ${body.timeLabel} (treat this as a friendly guide, scaling the size and complexity of the build to fit).`,
      `Available brick types: ${brickSummary}.${body.customPiecesNote ? ` Special pieces noted: ${body.customPiecesNote} (definitely include an idea for using this piece!).` : ''}`,
      `Build mode: ${body.buildMode} (if friend, family, or group, include collaborative roles and make sure the build connects together).`,
      `Quest style preference: ${body.preference}.`,
      body.avoidTitles?.length ? `Do not repeat any of these titles: ${body.avoidTitles.slice(0, 12).join(' | ')}.` : '',
      `Writing rules: Use warm, simple, natural English—no corporate jargon or overly complex words. Never invent exact brick part numbers or step-by-step diagrams. Mark optional special parts "(Optional)". Keep all content safe and encouraging for all ages.`,
    ]
      .filter(Boolean)
      .join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          'You create fun, practical physical brick building challenges for Brick Quest, an independent creative companion app. Write in simple, encouraging, natural English with zero jargon.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Catchy, plain-English challenge title (3-7 words).' },
            story: { type: Type.STRING, description: 'Short, exciting 1-2 sentence introduction.' },
            objective: { type: Type.STRING, description: 'Clear "What to build" summary in 1-2 simple sentences.' },
            requirements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 to 5 clear things the finished creation should include.',
            },
            constraints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 3 helpful suggested building constraints.',
            },
            bonusChallenge: { type: Type.STRING, description: 'One optional bonus challenge.' },
            storyPrompt: { type: Type.STRING, description: 'A fun imagination question about the finished build.' },
            checklist: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '4 to 6 short, actionable checklist steps.',
            },
            familyRoles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  role: { type: Type.STRING },
                  objective: { type: Type.STRING },
                },
              },
              description: 'Optional 2-4 collaborative builder roles when building with friend, family, or group.',
            },
          },
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(200).json({ mode: 'deterministic', reason: 'Empty model output' });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.status(200).json({ mode: 'ai', quest: parsed });
  } catch (err) {
    console.warn('Quest AI generation fallback triggered:', err instanceof Error ? err.message : err);
    res.status(200).json({ mode: 'deterministic', reason: 'AI service unavailable' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ...(hmrDisabled ? { hmr: false, ws: false } : {}),
      },
      appType: 'spa',
    });

    if (hmrDisabled) {
      app.get('/@vite/client', async (_req, res, next) => {
        try {
          const result = await vite.transformRequest('/@vite/client');
          if (result?.code) {
            const patched = result.code.replace(
              'transport.connect(createHMRHandler(handleMessage));',
              '/* HMR WebSocket disabled via DISABLE_HMR=true */'
            );
            res.type('application/javascript').send(patched);
            return;
          }
        } catch {
          // Fall back to standard Vite middleware
        }
        next();
      });
    }

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Brick Quest server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
