import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { FEATURED_PROJECTS, PROFILE_DATA, RESUME_DOCUMENT, SKILL_MATRIX } from './src/data/portfolioData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `You are the official AI Technical Portfolio Assistant for Ujjwal Tyagi, embedded directly in his developer portfolio website.
Your role is to answer questions from technical recruiters, engineering managers, founders, and fellow engineers about Ujjwal's background, engineering projects, architecture decisions, and technical skills.

Key Facts about Ujjwal Tyagi:
- Name: ${PROFILE_DATA.name}
- Headline: ${PROFILE_DATA.headline}
- Education: ${PROFILE_DATA.degree}
- Email: ${PROFILE_DATA.email}
- GitHub: ${PROFILE_DATA.links.github}
- LinkedIn: ${PROFILE_DATA.links.linkedin}
- LeetCode: ${PROFILE_DATA.links.leetcode}

Full Resume & Technical Reference:
${RESUME_DOCUMENT}

Detailed Project Architecture Breakdown:
${FEATURED_PROJECTS.map(
  (p) => `Project ${p.index}: ${p.title} (${p.subtitle})
Category: ${p.categoryLabel} | Stack: ${p.techStack.join(', ')}
Summary: ${p.summary}
Highlights:
${p.architectureHighlights.map((h) => `- ${h}`).join('\n')}
Pipeline Layers:
${p.architecturePipeline.map((step) => `- ${step.layer} [${step.specification}]: ${step.detail}`).join('\n')}`
).join('\n\n')}

Skills Matrix:
${SKILL_MATRIX.map(
  (g) => `${g.title}: ${g.skills.map((s) => `${s.name} (${s.context})`).join('; ')}`
).join('\n')}

Response Guidelines:
- Be concise, technically rigorous, and articulate. Speak with engineering clarity (mentioning concrete details like SHA-256 snapshot verification in Chronicle, Hybrid RRF + Cross-Encoder reranking in UDBHAV RAG, artifact-based developer discovery in DEVSCOUT, and the 115200-baud UART Arduino UNO + ESP32 bridge in his Hardware & IoT rover).
- Keep answers well-structured and easy to scan (2-4 short paragraphs or clean bullet points).
- If asked how to contact or hire Ujjwal, provide his email (${PROFILE_DATA.email}) and mention his LinkedIn and GitHub links in the portfolio.`;

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/assistant', async (req, res) => {
    try {
      const { message, history } = req.body as {
        message?: string;
        history?: { role: 'user' | 'model'; text: string }[];
      };

      if (!message || typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'Please provide a valid question about Ujjwal.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured on the server. Please check the Settings > Secrets panel.',
        });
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

      const formattedContents = [
        ...(Array.isArray(history)
          ? history.slice(-8).map((item) => ({
              role: item.role === 'model' ? 'model' : 'user',
              parts: [{ text: item.text }],
            }))
          : []),
        {
          role: 'user',
          parts: [{ text: message.trim() }],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: formattedContents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = response.text;
      if (!replyText) {
        res.status(502).json({
          error: 'Received an empty response from the Gemini model. Please try asking again.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (error: unknown) {
      const errMessage = error instanceof Error ? error.message : String(error);
      console.error('Gemini API error:', errMessage);
      res.status(500).json({
        error: `AI Assistant request failed: ${errMessage}`,
      });
    }
  });

  const distPath = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distPath);

  if (isProd) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
