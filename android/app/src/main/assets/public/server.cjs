var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_url = require("url");
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
var import_meta = {};
import_dotenv.default.config();
var __filename = (0, import_url.fileURLToPath)(import_meta.url);
var __dirname = import_path.default.dirname(__filename);
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json({ limit: "10mb" }));
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }
    return new import_genai.GoogleGenAI({ apiKey });
  }
  app.post("/api/generate-caption", async (req, res) => {
    try {
      const { description, mood = "descontra\xEDdo", language = "pt-BR" } = req.body;
      const ai = getGeminiClient();
      const prompt = `Voc\xEA \xE9 um especialista em m\xEDdias sociais e Instagram. 
Crie uma legenda incr\xEDvel e engajadora para uma publica\xE7\xE3o no Instagram.
Descri\xE7\xE3o da imagem/tema: ${description || "Uma foto bonita do dia a dia, estilo de vida e momentos especiais"}
Tom do texto: ${mood}
Idioma: ${language}

Regras:
1. Inclua emojis relevantes e naturais no texto.
2. Crie uma frase de impacto ou pergunta para gerar engajamento nos coment\xE1rios.
3. Adicione de 5 a 10 hashtags muito relevantes ao final.
4. Responda APENAS com o texto final da legenda pronto para copiar e colar.`;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ caption: response.text ? response.text.trim() : "Momento especial capturado! \u2728 #Instagram #InstaGood #Lifestyle" });
    } catch (error) {
      console.error("Error generating caption:", error);
      res.status(500).json({
        error: "Falha ao gerar legenda",
        fallback: "Curtindo os melhores momentos! \u{1F31F}\u2728 #InstaMoments #GoodVibes"
      });
    }
  });
  app.post("/api/generate-ai-comment", async (req, res) => {
    try {
      const { postCaption, username = "amigo_insta" } = req.body;
      const ai = getGeminiClient();
      const prompt = `Gere 1 coment\xE1rio natural, curto, amig\xE1vel e realista em portugu\xEAs para o seguinte post no Instagram:
Legenda do post: "${postCaption}"

O coment\xE1rio deve parecer feito por um seguidor real (use emojis e g\xEDrias leves se apropriado, no m\xE1ximo 2 frases).`;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ comment: response.text ? response.text.trim() : "Que foto incr\xEDvel! \u{1F525}\u{1F44F}" });
    } catch (error) {
      res.json({ comment: "Demais!! \u{1F525}\u{1F44F}" });
    }
  });
  app.post("/api/chat-reply", async (req, res) => {
    try {
      const { messages, friendName = "Lucas", friendPersona = "um amigo descolado e animado" } = req.body;
      const ai = getGeminiClient();
      const conversationHistory = messages.map((m) => `${m.sender}: ${m.text}`).join("\n");
      const prompt = `Voc\xEA est\xE1 atuando no chat de Mensagem Direta (DM) do Instagram simulando a pessoa "${friendName}".
Sua personalidade: ${friendPersona}.
Idioma: Portugu\xEAs do Brasil.

Hist\xF3rico da conversa no chat:
${conversationHistory}

Responda como ${friendName} \xE0 \xFAltima mensagem de forma natural, descontra\xEDda, curta (1-3 frases) com tom amig\xE1vel de Instagram. Use emojis.`;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ reply: response.text ? response.text.trim() : "Que legal! Conta mais! \u{1F60A}\u2728" });
    } catch (error) {
      res.json({ reply: "Amei! Valeu por mandar! \u{1F64C}" });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(__dirname, "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Instagram Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
