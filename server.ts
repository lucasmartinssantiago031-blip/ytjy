import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Initialize Gemini AI Client
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }
    return new GoogleGenAI({ apiKey });
  }

  // API Route: Generate Caption & Hashtags using Gemini
  app.post("/api/generate-caption", async (req, res) => {
    try {
      const { description, mood = "descontraído", language = "pt-BR" } = req.body;
      const ai = getGeminiClient();

      const prompt = `Você é um especialista em mídias sociais e Instagram. 
Crie uma legenda incrível e engajadora para uma publicação no Instagram.
Descrição da imagem/tema: ${description || "Uma foto bonita do dia a dia, estilo de vida e momentos especiais"}
Tom do texto: ${mood}
Idioma: ${language}

Regras:
1. Inclua emojis relevantes e naturais no texto.
2. Crie uma frase de impacto ou pergunta para gerar engajamento nos comentários.
3. Adicione de 5 a 10 hashtags muito relevantes ao final.
4. Responda APENAS com o texto final da legenda pronto para copiar e colar.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ caption: response.text ? response.text.trim() : "Momento especial capturado! ✨ #Instagram #InstaGood #Lifestyle" });
    } catch (error: any) {
      console.error("Error generating caption:", error);
      res.status(500).json({ 
        error: "Falha ao gerar legenda",
        fallback: "Curtindo os melhores momentos! 🌟✨ #InstaMoments #GoodVibes" 
      });
    }
  });

  // API Route: Generate AI Comments for posts
  app.post("/api/generate-ai-comment", async (req, res) => {
    try {
      const { postCaption, username = "amigo_insta" } = req.body;
      const ai = getGeminiClient();

      const prompt = `Gere 1 comentário natural, curto, amigável e realista em português para o seguinte post no Instagram:
Legenda do post: "${postCaption}"

O comentário deve parecer feito por um seguidor real (use emojis e gírias leves se apropriado, no máximo 2 frases).`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ comment: response.text ? response.text.trim() : "Que foto incrível! 🔥👏" });
    } catch (error: any) {
      res.json({ comment: "Demais!! 🔥👏" });
    }
  });

  // API Route: Direct Message AI Reply
  app.post("/api/chat-reply", async (req, res) => {
    try {
      const { messages, friendName = "Lucas", friendPersona = "um amigo descolado e animado" } = req.body;
      const ai = getGeminiClient();

      const conversationHistory = messages.map((m: { sender: string; text: string }) => `${m.sender}: ${m.text}`).join("\n");

      const prompt = `Você está atuando no chat de Mensagem Direta (DM) do Instagram simulando a pessoa "${friendName}".
Sua personalidade: ${friendPersona}.
Idioma: Português do Brasil.

Histórico da conversa no chat:
${conversationHistory}

Responda como ${friendName} à última mensagem de forma natural, descontraída, curta (1-3 frases) com tom amigável de Instagram. Use emojis.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ reply: response.text ? response.text.trim() : "Que legal! Conta mais! 😊✨" });
    } catch (error: any) {
      res.json({ reply: "Amei! Valeu por mandar! 🙌" });
    }
  });

  // Vite development middleware OR static server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Instagram Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
