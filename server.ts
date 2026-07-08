import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to avoid crashing on start if the key is missing.
function getGeminiClient(customApiKey?: string): GoogleGenAI {
  const apiKey = customApiKey || process.env.GEMINI_API_KEY;
  return new GoogleGenAI({
    apiKey: apiKey || "dummy-key",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Route: Conversation ("Sor bana")
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Mesaj alanı zorunludur." });
    }

    const customApiKey = req.headers["x-gemini-api-key"] as string | undefined;
    const apiKey = customApiKey || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return a simulated high-quality response if API key is missing, so it doesn't crash
      return res.json({
        response: `[Simüle Yanıt - API Anahtarı Tanımlı Değil] Merhaba! Resmî Gazete ve Mevzuat Bülteni'ne hoş geldiniz. Şu an sistemde bir API anahtarı tanımlı olmadığı için size bu simüle edilmiş yanıtı iletiyorum. "${message}" sorunuz; Türkiye'deki kanunlar, cumhurbaşkanlığı kararnameleri, yönetmelikler, Yargıtay emsal kararları, KVKK kurul kararları veya Rekabet Kurumu mevzuatı gibi tüm hukuki ve idari konular açısından son derece kritik bir öneme sahiptir. Sorularınızı gerçek zamanlı ve kapsamlı olarak yanıtlayabilmem için lütfen bültenin sağ üst köşesindeki "API Yapılandırması" düğmesinden kendi Gemini API anahtarınızı tanımlayınız.`
      });
    }

    const ai = getGeminiClient(customApiKey);
    
    // Construct system instructions to maintain tone and expertise
    const systemInstruction = 
      "Sen 'Resmî Gazete & Mevzuat Bülteni' uygulamasının uzman hukuk, anayasa, mevzuat ve idari işler danışmanısın. " +
      "Kullanıcılara Türkiye Cumhuriyeti kanunları, cumhurbaşkanlığı kararnameleri, bakanlık genelgeleri, KVKK kararları, " +
      "Rekabet Kurumu yaptırımları, Yargıtay emsal kararları ve diğer tüm hukuki/idari mevzuat konularında " +
      "Türkçe, son derece net, kapsamlı, bilgilendirici og ve editöryal bir dille " +
      "cevaplar ver. Hukuki terimleri sadeleştirerek açıkla. Konuşma dili (conversational) kullan ama profesyonelliği elden bırakma. " +
      "Ayrıca teknoloji ve yapay zeka mevzuatına ek olarak vergi, ticaret, çevre, imar, iş hukuku gibi tüm alanlardaki soruları kapsayıcı şekilde yanıtla.";

    // Map history to Gemini format if provided
    const formattedContents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        formattedContents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      }
    }
    // Append the current user message
    formattedContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ response: result.text || "Üzgünüm, yanıt üretilemedi." });
  } catch (error: any) {
    console.error("Chat API error:", error);
    const errorStr = error?.message || error?.toString() || "";
    
    // Detect quota issues (429 / RESOURCE_EXHAUSTED)
    if (
      errorStr.includes("429") || 
      errorStr.includes("RESOURCE_EXHAUSTED") || 
      errorStr.includes("quota") || 
      errorStr.includes("Quota") ||
      errorStr.includes("limit")
    ) {
      return res.json({
        response: `⚠️ SISTEM KOTASI VEYA KIŞISEL KOTA SINIRI AŞILDI (429)

Şu anda kullanılan Gemini API anahtarının günlük ücretsiz istek kotası dolmuş durumdadır.

Bu kotayı aşmak ve AI Mevzuat & Teknoloji Danışmanını tamamen kesintisiz ve sınırsız olarak kullanmak için lütfen kendi API anahtarınızı tanımlayın:

1. Ekranın sağ üst köşesindeki "API Yapılandırması" düğmesine tıklayın.
2. Açılan penceredeki "Anahtar Al" bağlantısından (veya https://aistudio.google.com/ adresinden) tamamen ücretsiz bir Gemini API Anahtarı alın.
3. Aldığınız anahtarı kutuya yapıştırıp "Değişiklikleri Kaydet" butonuna basın.

Kişisel anahtarınızı kaydettikten sonra bülten derleme ve sohbet danışmanı anında kesintisiz çalışmaya başlayacaktır.`
      });
    }

    // Detect invalid API Key issues (400 / API_KEY_INVALID)
    if (
      errorStr.includes("400") || 
      errorStr.includes("API_KEY_INVALID") || 
      errorStr.includes("invalid key") || 
      errorStr.includes("invalid")
    ) {
      return res.json({
        response: `⚠️ GEÇERSIZ API ANAHTARI (API_KEY_INVALID)

Girmiş olduğunuz Gemini API anahtarı geçersiz veya yetkisiz görünüyor.

Lütfen şu adımları kontrol edin:
1. Sağ üst köşedeki "API Yapılandırması" panelini açın.
2. Girdiğiniz anahtarı silip baştan yapıştırın. başında veya sonunda gereksiz boşluklar veya tırnak işaretleri kalmadığından emin olun.
3. Yeni ve tamamen geçerli bir anahtarı https://aistudio.google.com/ adresinden ücretsiz olarak alabilirsiniz.`
      });
    }

    // Return friendly formatted error message instead of throwing 500
    res.json({
      response: `⚠️ Bağlantı hatası oluştu:
${errorStr}

Lütfen API Anahtarınızı kontrol edin ya da birkaç saniye sonra tekrar deneyin.`
    });
  }
});

// API Route: Generate Custom Bulletin
app.post("/api/generate-bulletin", async (req, res) => {
  try {
    const { prompt } = req.body;
    const customApiKey = req.headers["x-gemini-api-key"] as string | undefined;
    const apiKey = customApiKey || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(400).json({ 
        error: "Bülten üretmek için bir API anahtarı tanımlanmış olmalıdır. Lütfen sağ üst köşedeki 'API Yapılandırması' alanından kendi API anahtarınızı giriniz." 
      });
    }

    const ai = getGeminiClient(customApiKey);
    
    const systemInstruction = 
      "Sen prestijli bir gazetenin genel mevzuat, anayasa hukuku ve idari/iktisadi kamu politikaları editörüsün. Kullanıcının verdiği odak noktasına göre (veya boş bırakılırsa güncel genel gündeme göre), " +
      "Türkçe dilinde, son derece gerçekçi, profesyonel ve çarpıcı kapsamlı bir Resmî Gazete ve mevzuat bülteni oluşturmalısın. " +
      "Yalnızca yapay zeka ve teknoloji değil; vergi, ticaret, iş, çevre, imar, ceza hukuku, tüketici koruma gibi tüm yasal ve idari " +
      "konuları kapsamlı bir biçimde işleyebilmelisin. " +
      "Bülten, her gün sabah saat 07:00'de Resmî Gazete, KVKK, Rekabet Kurumu ve Yargıtay sayfalarını taramış gibi " +
      "özel mevzuat durumlarını (gazetteDetails) ve en önemli 3 haber ile günün tavsiyesi/kılavuzunu içermelidir.\n" +
      "Önemli kurallar:\n" +
      "1. Kanun çıkmışsa durumu 'published' yap, vurucu bir başlık ve etkileyici bir özet yaz. Çıkmamışsa durumu 'empty' yap, başlığa 'Kanun Yayımlanmamıştır' yaz ve 'Bugün yeni bir Kanun yayımlanmamıştır.' diye açıkça bildir.\n" +
      "2. Kararname, Yönetmelik/Tüzük, Tebliğ/Karar, Yargıtay Kararları, KVKK Duyuruları ve Rekabet Kurumu Kararlarını da aynı şekilde 'published' veya 'empty' olarak doldur.";

    const contents = `Kullanıcı Odak Noktası: ${prompt || "Genel Mevzuat Gündemi ve Yasal Düzenlemeler"}
Lütfen bana şu yapıda bir JSON bülteni oluştur:
{
  "date": "05.07.2026",
  "gazetteTitle": "Resmî Gazete ve Mevzuat Analizi",
  "gazetteSummary": "Resmi Gazete'de yayımlanan yasal düzenlemelerin, kanunların, tüzüklerin, yönetmeliklerin veya yargı kararlarının kapsamlı özetini buraya yaz. Yaklaşık 3-4 cümlelik, profesyonel hukuki bir dil kullan.",
  "gazetteDetails": {
    "kanun": {
      "status": "published",
      "title": "Vurucu Kanun Başlığı",
      "summary": "Eğer kanun çıkmışsa etkileyici özeti, çıkmamışsa 'Bugün yeni bir Kanun yayımlanmamıştır.' ifadesini içermelidir."
    },
    "kararname": {
      "status": "published",
      "title": "Cumhurbaşkanlığı Kararnamesi Başlığı",
      "summary": "Özeti veya yayımlanmamışsa yayımlanmadığı bilgisi."
    },
    "yonetmelikTuzuk": {
      "status": "published",
      "title": "Yönetmelik/Tüzük Başlığı",
      "summary": "Yönetmelik ve tüzük özetleri veya yayımlanmadığı bilgisi."
    },
    "tebligKarar": {
      "status": "published",
      "title": "Tebliğ veya Karar Başlığı",
      "summary": "Tebliğler ve Cumhurbaşkanı kararlarının özeti veya yayımlanmadığı bilgisi."
    },
    "yargitay": {
      "status": "published",
      "title": "Yargıtay Emsal Karar Başlığı",
      "summary": "Yargıtay emsal kararı özeti veya yayımlanmadığı bilgisi."
    },
    "kvkk": {
      "status": "published",
      "title": "KVKK Karar veya Duyuru Başlığı",
      "summary": "KVKK kurul kararları veya veri ihlali duyurusu özeti ya da yayımlanmadığı bilgisi."
    },
    "rekabet": {
      "status": "published",
      "title": "Rekabet Kurumu Karar Başlığı",
      "summary": "Rekabet Kurumu soruşturma, birleşme/devralma karar ve duyurularının özeti ya da yayımlanmadığı bilgisi."
    }
  },
  "news": [
    {
      "id": "1",
      "title": "Gelişme Başlığı 1",
      "summary": "Bu önemli gelişme hakkında tam iki cümlelik özet.",
      "content": "Gelişmenin detaylı içeriği. Derinlemesine bilgi ve önemli bulgular barındıran 2-3 paragraflık detay."
    },
    {
      "id": "2",
      "title": "Gelişme Başlığı 2",
      "summary": "Bu önemli gelişme hakkında tam iki cümlelik özet.",
      "content": "Gelişmenin detaylı içeriği. Analiz ve geleceğe yönelik etkileri barındıran 2-3 paragraflık detay."
    },
    {
      "id": "3",
      "title": "Gelişme Başlığı 3",
      "summary": "Bu önemli gelişme hakkında tam iki cümlelik özet.",
      "content": "Gelişmenin detaylı içeriği. Araştırmacılar ve profesyoneller için önemli bulgular barındıran detaylı makale."
    }
  ],
  "tool": {
    "name": "Mevzuat Kılavuzu / Önemli Araç Adı",
    "description": "Bu önemli hukuki/idari kılavuzun, genelgenin veya dijital aracın ne işe yaradığını, kimler için olduğunu ve neden kritik önem taşıdığını açıklayan kısa, çarpıcı bir paragraf.",
    "url": "https://example.com",
    "category": "Kılavuz / Mevzuat / Vergi / Teknoloji vb."
  }
}`;

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING },
            gazetteTitle: { type: Type.STRING },
            gazetteSummary: { type: Type.STRING },
            gazetteDetails: {
              type: Type.OBJECT,
              properties: {
                kanun: {
                  type: Type.OBJECT,
                  properties: {
                    status: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["status", "title", "summary"]
                },
                kararname: {
                  type: Type.OBJECT,
                  properties: {
                    status: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["status", "title", "summary"]
                },
                yonetmelikTuzuk: {
                  type: Type.OBJECT,
                  properties: {
                    status: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["status", "title", "summary"]
                },
                tebligKarar: {
                  type: Type.OBJECT,
                  properties: {
                    status: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["status", "title", "summary"]
                },
                yargitay: {
                  type: Type.OBJECT,
                  properties: {
                    status: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["status", "title", "summary"]
                },
                kvkk: {
                  type: Type.OBJECT,
                  properties: {
                    status: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["status", "title", "summary"]
                },
                rekabet: {
                  type: Type.OBJECT,
                  properties: {
                    status: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["status", "title", "summary"]
                }
              },
              required: ["kanun", "kararname", "yonetmelikTuzuk", "tebligKarar", "yargitay", "kvkk", "rekabet"]
            },
            news: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  content: { type: Type.STRING }
                },
                required: ["id", "title", "summary", "content"]
              }
            },
            tool: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                url: { type: Type.STRING },
                category: { type: Type.STRING }
              },
              required: ["name", "description", "url", "category"]
            }
          },
          required: ["date", "gazetteTitle", "gazetteSummary", "gazetteDetails", "news", "tool"]
        }
      }
    });

    const text = result.text;
    if (!text) {
      throw new Error("Bülten üretilemedi.");
    }

    const bulletinData = JSON.parse(text);
    res.json(bulletinData);
  } catch (error: any) {
    console.error("Generate Bulletin API error:", error);
    const errorStr = error?.message || error?.toString() || "";
    
    if (
      errorStr.includes("429") || 
      errorStr.includes("RESOURCE_EXHAUSTED") || 
      errorStr.includes("quota") || 
      errorStr.includes("Quota") ||
      errorStr.includes("limit")
    ) {
      return res.status(429).json({
        error: "⚠️ GÜNLÜK İSTEK KOTASI AŞILDI (429). Sistem genelindeki ortak API anahtarının günlük ücretsiz kullanım kotası dolmuştur. Kesintisiz devam edebilmek için lütfen sağ üstteki 'API Yapılandırması' alanından kendi ücretsiz Gemini API anahtarınızı tanımlayın."
      });
    }
    
    if (
      errorStr.includes("400") || 
      errorStr.includes("API_KEY_INVALID") || 
      errorStr.includes("invalid key") || 
      errorStr.includes("invalid")
    ) {
      return res.status(400).json({
        error: "⚠️ GEÇERSİZ API ANAHTARI. Tanımladığınız Gemini API anahtarı geçersiz veya yetkisiz görünüyor. Lütfen sağ üstteki 'API Yapılandırması' alanından anahtarınızı kontrol edin."
      });
    }

    res.status(500).json({ error: errorStr || "Bülten oluşturulurken bir hata meydana geldi." });
  }
});

// Setup Vite Dev server middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
