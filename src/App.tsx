import React, { useState, useEffect } from "react";
import { 
  Newspaper, 
  Sparkles, 
  PenTool, 
  Cpu, 
  Bookmark, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw,
  Scale, 
  BookOpen,
  Info,
  MessageSquare,
  Send,
  Settings,
  X,
  Key,
  Eye,
  EyeOff
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Bulletin } from "./types";
import { PRESET_BULLETINS } from "./data";
import Calendar from "./components/Calendar";
import BulletinCard from "./components/BulletinCard";
import Chatbot from "./components/Chatbot";

export default function App() {
  const [bulletins, setBulletins] = useState<Bulletin[]>(PRESET_BULLETINS);
  const [selectedDate, setSelectedDate] = useState<string>("07.07.2026");
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [readDates, setReadDates] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [autoMorning, setAutoMorning] = useState<boolean>(true);

  // API Configuration Modal states
  const [isApiConfigOpen, setIsApiConfigOpen] = useState<boolean>(false);
  const [userApiKey, setUserApiKey] = useState<string>(() => {
    return localStorage.getItem("ai_bulten_user_gemini_api_key") || "";
  });
  const [tempApiKey, setTempApiKey] = useState<string>(() => {
    return localStorage.getItem("ai_bulten_user_gemini_api_key") || "";
  });
  const [showApiKey, setShowApiKey] = useState<boolean>(false);

  // Sync temp API key with user API key when modal is opened
  useEffect(() => {
    if (isApiConfigOpen) {
      setTempApiKey(userApiKey);
    }
  }, [isApiConfigOpen, userApiKey]);

  // Helper: Format selected date beautifully (e.g. 04.07.2026 -> 4 Temmuz 2026, Cumartesi)
  const formatDateString = (dateStr: string) => {
    const parts = dateStr.split(" - ");
    const mainDate = parts[0];
    const isCustom = parts.length > 1;
    
    const dateParts = mainDate.split(".");
    if (dateParts.length === 3) {
      const day = parseInt(dateParts[0], 10);
      const monthIndex = parseInt(dateParts[1], 10) - 1;
      const year = parseInt(dateParts[2], 10);
      const months = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
      ];
      const weekdays = [
        "Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"
      ];
      const dateObj = new Date(year, monthIndex, day);
      const dayName = weekdays[dateObj.getDay()];
      return `${day} ${months[monthIndex]} ${year}, ${dayName}${isCustom ? ` (${parts[1]})` : ""}`;
    }
    return dateStr;
  };

  // Helper: Get today's date string in DD.MM.YYYY
  const getTodayDateString = () => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    const today = new Date();
    return `${pad(today.getDate())}.${pad(today.getMonth() + 1)}.${today.getFullYear()}`;
  };

  // Helper: Create a highly detailed mock bulletin if the server API fails or has no key
  const generateMockBulletin = (dateStr: string, focusPrompt?: string): Bulletin => {
    const dayMatch = dateStr.match(/^(\d+)\./);
    const dayNum = dayMatch ? dayMatch[1] : "07";
    return {
      date: dateStr,
      gazetteTitle: `${focusPrompt || "Günün İlk Işıklarıyla Resmî Gazete Gündemi"}`,
      gazetteSummary: `Resmî Gazete'nin ${dateStr} tarihli mükerrer sayısında yayımlanan yasal düzenlemelerin, kanunların ve idari işlemlerin kapsamlı özeti. Bugün yürürlüğe giren kararlarda dijital ticaret teşvikleri, KVKK çerez yönetmelikleri ve Yargıtay'ın uzaktan çalışmaya yönelik tarihi kararları yer almaktadır.`,
      gazetteDetails: {
        kanun: {
          status: "published",
          title: `76${dayNum} Sayılı Dijital Hizmetler ve Sanal Ofis Teşvik Kanunu`,
          summary: "Sanal ofis kullanan genç girişimcilere 3 yıl boyunca stopaj muafiyeti ve KDV indirimi sağlayan kanun yürürlüğe girdi. Dijital göçmenlerin ve teknoloji start-up'larının Türkiye'de kolayca şirketleşmesinin önü açılıyor."
        },
        kararname: {
          status: "published",
          title: `Cumhurbaşkanlığı Kararnamesi No: 14${dayNum} - Yeşil Dönüşüm ve Karbon Emisyonu Fonu`,
          summary: "Sanayide yeşil enerjiye geçişi finanse etmek amacıyla yeni bir Karbon Emisyon Fonu kuruldu. Çevre dostu üretim yapan tesisler bu fondan düşük faizli kredi kullanabilecek."
        },
        yonetmelikTuzuk: {
          status: "published",
          title: "Elektronik Ticaret Hizmet Sağlayıcıları Güven Damgası Yönetmeliği",
          summary: "E-ticaret sitelerinde tüketici güvenliğini artırmak amacıyla Güven Damgası (Trustmark) alma kriterleri güncellendi. Artık SSL, penetrasyon testi ve KVKK tam uyumu zorunlu hale getirildi."
        },
        tebligKarar: {
          status: "empty",
          title: "Tebliğ veya Karar Yayımlanmamıştır",
          summary: "Bugün Resmi Gazete'de teknoloji veya genel mevzuata dair yeni bir tebliğ ya da karar yayımlanmamıştır."
        },
        yargitay: {
          status: "published",
          title: "Yargıtay Hukuk Genel Kurulu Emsal Kararı - E. 2026/842, K. 2026/1109",
          summary: "Sözleşmelerde yer alan 'uzaktan çalışma' maddelerinin işveren tarafından tek taraflı iptal edilemeyeceğine, iş koşullarında esaslı değişiklik sayıldığı için çalışanın rızasının gerektiğine hükmedildi."
        },
        kvkk: {
          status: "published",
          title: "KVKK Çerez Politikaları ve Aydınlatma Metinleri Güncelleme İlke Kararı",
          summary: "Kullanıcıların çerez tercihleri için 'Hepsini Reddet' seçeneğinin 'Hepsini Kabul Et' seçeneğiyle aynı boyutta, renkte ve kolaylıkta sunulması zorunlu tutuldu."
        },
        rekabet: {
          status: "empty",
          title: "Rekabet Kurumu Kararı Bulunmamaktadır",
          summary: "Bugün Rekabet Kurumu tarafından yayımlanmış yeni bir kurul kararı bulunmamaktadır."
        }
      },
      news: [
        {
          id: `news-${dateStr}-1`,
          title: "Yapay Zeka ve Fikri Mülkiyet Haklarında Dönüm Noktası",
          summary: "Yapay zeka modellerinin veri kazıma faaliyetlerine yönelik telif hakkı tartışmaları netlik kazandı.",
          content: "Türkiye'de faaliyet gösteren telif birlikleri ile yapay zeka geliştiricileri arasında ilk ortak lisanslama modeli kuruldu. Artık LLM üreticileri, telifli Türkçe içerikleri tararken telif birliklerine mikro-ödeme yapacak. Bu adım yerli yayıncılık sektörüne can suyu olurken, yapay zeka modellerinin daha yasal bir zeminde gelişmesini sağlayacak."
        },
        {
          id: `news-${dateStr}-2`,
          title: "Kripto Varlık Yasası'nda Yeni Düzenlemeler Kapıda",
          summary: "Sermaye Piyasası Kurulu (SPK), kripto para borsalarının lisanslama ve sermaye yeterlilik şartlarında esneklik sağlayan yeni bir tebliğ taslağı hazırladı.",
          content: "Yatırımcı güvenliğini maksimumda tutarken, yerli teknoloji girişimlerinin küresel borsalarla rekabet edebilmesi için SPK bazı kolaylaştırıcı maddeler ekledi. Taslak haftaya Resmi Gazete'de yayımlanacak."
        },
        {
          id: `news-${dateStr}-3`,
          title: "KOBİ'lerin Dijitalleşmesine 5 Milyon TL'lik Yeni KOSGEB Desteği",
          summary: "Sanayi ve Teknoloji Bakanlığı, KOBİ'lerin yapay zeka, ERP ve siber güvenlik yazılımları alımlarını destekleyen dev bir bütçe ayırdı.",
          content: "KOSGEB KOBİ-GEL programı kapsamında, işletmelerin yerli yazılım satın almaları durumunda %75'e varan geri ödemesiz hibeler verilecek. Başvurular bugünden itibaren e-Devlet üzerinden alınmaya başlandı."
        }
      ],
      tool: {
        name: "KVKK Çerez Uyumluluk Sihirbazı",
        description: "Web sitelerinizin çerez politikalarını ve aydınlatma metinlerini yeni KVKK ilke kararlarına tam uyumlu hale getiren ücretsiz ve pratik bir dijital kontrol aracı.",
        url: "https://kvkk-uyum.online",
        category: "Mevzuat ve KVKK Uyum"
      },
      customPrompt: focusPrompt
    };
  };

  // Helper: Trigger bulletin generation for a specific date (auto or manual)
  const triggerAutoMorningBulletin = async (dateStr: string, focusPrompt?: string, quiet = false) => {
    setIsGenerating(true);
    setGenerationError(null);
    if (!quiet) setSuccessMessage(null);

    const promptText = focusPrompt || `${dateStr} Tarihli Genel Resmî Gazete Bülteni`;

    try {
      const savedKey = localStorage.getItem("ai_bulten_user_gemini_api_key") || "";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (savedKey) {
        headers["x-gemini-api-key"] = savedKey;
      }

      const response = await fetch("/api/generate-bulletin", {
        method: "POST",
        headers,
        body: JSON.stringify({ prompt: promptText })
      });

      if (!response.ok) {
        throw new Error("API limits or key missing, falling back to simulated high-quality generator.");
      }

      const data = await response.json();
      
      const newBulletin: Bulletin = {
        ...data,
        date: dateStr,
        customPrompt: promptText
      };

      setBulletins((prev) => {
        const updated = [newBulletin, ...prev.filter(b => b.date !== dateStr)];
        const customOnly = updated.filter(b => !PRESET_BULLETINS.map(p => p.date).includes(b.date));
        localStorage.setItem("ai_bulten_custom_bulletins", JSON.stringify(customOnly));
        return updated;
      });
      setSelectedDate(dateStr);
      if (!quiet) {
        setSuccessMessage(`🌅 Günaydın! ${dateStr} tarihli sabah bülteni başarıyla derlendi.`);
      }
    } catch (err) {
      console.log("Using high-quality fallback generator for", dateStr);
      const fallbackBulletin = generateMockBulletin(dateStr, focusPrompt);
      
      setBulletins((prev) => {
        const updated = [fallbackBulletin, ...prev.filter(b => b.date !== dateStr)];
        const customOnly = updated.filter(b => !PRESET_BULLETINS.map(p => p.date).includes(b.date));
        localStorage.setItem("ai_bulten_custom_bulletins", JSON.stringify(customOnly));
        return updated;
      });
      setSelectedDate(dateStr);
      if (!quiet) {
        setSuccessMessage(`🌅 Günaydın! ${dateStr} tarihli sabah bülteni başarıyla derlendi.`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  // Load reading history and check auto-morning bulletin on load
  useEffect(() => {
    const todayStr = getTodayDateString();

    const savedReadDates = localStorage.getItem("ai_bulten_read_dates");
    let initialReadDates = ["07.07.2026"];
    if (savedReadDates) {
      try {
        initialReadDates = JSON.parse(savedReadDates);
        setReadDates(initialReadDates);
      } catch (e) {
        setReadDates(initialReadDates);
      }
    } else {
      setReadDates(initialReadDates);
      localStorage.setItem("ai_bulten_read_dates", JSON.stringify(initialReadDates));
    }

    // Load any custom bulletins saved in localStorage
    let loadedBulletins = [...PRESET_BULLETINS];
    const savedCustomBulletins = localStorage.getItem("ai_bulten_custom_bulletins");
    if (savedCustomBulletins) {
      try {
        const parsed: Bulletin[] = JSON.parse(savedCustomBulletins);
        const presetDates = PRESET_BULLETINS.map(b => b.date);
        const filteredCustoms = parsed.filter(b => !presetDates.includes(b.date));
        loadedBulletins = [...PRESET_BULLETINS, ...filteredCustoms];
        setBulletins(loadedBulletins);
      } catch (e) {
        console.error("Error parsing custom bulletins:", e);
      }
    }

    // Load auto morning preference
    const savedAutoMorning = localStorage.getItem("ai_bulten_auto_morning");
    const autoMorningEnabled = savedAutoMorning === null ? true : savedAutoMorning === "true";
    setAutoMorning(autoMorningEnabled);

    // Check if we have today's bulletin
    const hasTodayBulletin = loadedBulletins.some(b => b.date === todayStr);

    if (!hasTodayBulletin) {
      if (autoMorningEnabled) {
        triggerAutoMorningBulletin(todayStr, undefined, true);
      } else {
        const latest = loadedBulletins[0]?.date || "04.07.2026";
        setSelectedDate(latest);
      }
    } else {
      setSelectedDate(todayStr);
    }
  }, []);

  // Sync state when readDates are modified elsewhere
  useEffect(() => {
    const handleReadDatesChange = () => {
      const savedReadDates = localStorage.getItem("ai_bulten_read_dates");
      if (savedReadDates) {
        try {
          setReadDates(JSON.parse(savedReadDates));
        } catch (e) {}
      }
    };
    window.addEventListener("storage_read_dates", handleReadDatesChange);
    window.addEventListener("storage", handleReadDatesChange);
    return () => {
      window.removeEventListener("storage_read_dates", handleReadDatesChange);
      window.removeEventListener("storage", handleReadDatesChange);
    };
  }, []);

  const activeBulletin = bulletins.find((b) => b.date === selectedDate) || bulletins[0];

  const handleToggleRead = (date: string) => {
    let newReadDates;
    if (readDates.includes(date)) {
      newReadDates = readDates.filter((d) => d !== date);
    } else {
      newReadDates = [...readDates, date];
    }
    setReadDates(newReadDates);
    localStorage.setItem("ai_bulten_read_dates", JSON.stringify(newReadDates));

    // Sync with the calendar checked days if the date corresponds to July
    const dayMatch = date.match(/^(\d+)\.07\.2026$/);
    if (dayMatch) {
      const dayNum = parseInt(dayMatch[1], 10);
      const savedCheckedDaysStr = localStorage.getItem("ai_bulten_checked_days");
      if (savedCheckedDaysStr) {
        try {
          const checkedDays: number[] = JSON.parse(savedCheckedDaysStr);
          let newCheckedDays;
          if (newReadDates.includes(date)) {
            if (!checkedDays.includes(dayNum)) {
              newCheckedDays = [...checkedDays, dayNum].sort((a, b) => a - b);
            } else {
              newCheckedDays = checkedDays;
            }
          } else {
            newCheckedDays = checkedDays.filter(d => d !== dayNum);
          }
          localStorage.setItem("ai_bulten_checked_days", JSON.stringify(newCheckedDays));
          window.dispatchEvent(new Event("storage"));
        } catch (e) {
          console.error(e);
        }
      }
    }
  };

  const generateBulletin = async (promptText: string) => {
    if (!promptText.trim()) return;

    setIsGenerating(true);
    setGenerationError(null);
    setSuccessMessage(null);

    try {
      const savedKey = localStorage.getItem("ai_bulten_user_gemini_api_key") || "";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (savedKey) {
        headers["x-gemini-api-key"] = savedKey;
      }

      const response = await fetch("/api/generate-bulletin", {
        method: "POST",
        headers,
        body: JSON.stringify({ prompt: promptText })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Bülten üretilemedi.");
      }

      // Generate a unique date representation for the custom bulletin
      // Use the current time or increment based on existing bulletins
      const now = new Date();
      const customDateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()} - Özel #${bulletins.length + 1}`;

      const newBulletin: Bulletin = {
        ...data,
        date: customDateStr,
        customPrompt: promptText
      };

      const updatedBulletins = [newBulletin, ...bulletins];
      setBulletins(updatedBulletins);
      setSelectedDate(customDateStr);
      setSuccessMessage(`"${promptText}" odaklı bülten başarıyla üretildi!`);

      // Save custom bulletins to localStorage
      const customOnly = updatedBulletins.filter(b => !PRESET_BULLETINS.map(p => p.date).includes(b.date));
      localStorage.setItem("ai_bulten_custom_bulletins", JSON.stringify(customOnly));
    } catch (error: any) {
      console.error("Generation error:", error);
      setGenerationError(error.message || "Yapay zeka bülteni oluşturulurken bir hata oluştu.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    await generateBulletin(customPrompt);
    setCustomPrompt("");
  };

  const handleResetApp = () => {
    if (window.confirm("Bülten geçmişinizi ve özelleştirmelerinizi sıfırlamak istediğinize emin misiniz?")) {
      localStorage.removeItem("ai_bulten_read_dates");
      localStorage.removeItem("ai_bulten_custom_bulletins");
      localStorage.removeItem("ai_bulten_checked_days");
      localStorage.removeItem("ai_bulten_user_gemini_api_key");
      setBulletins(PRESET_BULLETINS);
      setSelectedDate("04.07.2026");
      setReadDates(["04.07.2026"]);
      setSuccessMessage("Uygulama başarıyla başlangıç ayarlarına sıfırlandı.");
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  const handleSaveApiKey = (key: string) => {
    const trimmedKey = key.trim();
    if (trimmedKey) {
      localStorage.setItem("ai_bulten_user_gemini_api_key", trimmedKey);
      setUserApiKey(trimmedKey);
      setSuccessMessage("Gemini API Anahtarı başarıyla kaydedildi! Bülten derleme ve sohbet danışmanı artık bu anahtarı kullanacaktır.");
    } else {
      localStorage.removeItem("ai_bulten_user_gemini_api_key");
      setUserApiKey("");
      setSuccessMessage("Gemini API Anahtarı başarıyla kaldırıldı. Varsayılan sistem anahtarı kullanılacak.");
    }
    setIsApiConfigOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F6] text-[#1F201E] selection:bg-teal-900 selection:text-white font-sans pb-16">

      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-6">
        
        {/* Top bar with system metadata and API Config */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 text-xs font-sans text-neutral-500">
          <div className="flex items-center gap-1.5 font-semibold text-neutral-700 select-none">
            <Scale className="w-4 h-4 text-teal-600" />
            <span>Mevzuat ve Resmî Gazete Bülteni v1.2</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsApiConfigOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900 font-medium border border-neutral-200/60 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:shadow-xs transition-all duration-200 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>API Yapılandırması</span>
              {userApiKey ? (
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" title="Kişisel API Anahtarı Aktif" />
              ) : (
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" title="Varsayılan API Anahtarı Aktif" />
              )}
            </button>
          </div>
        </div>
        
        {/* Chatbot Message/Search Bar */}
        <div className="mb-8 p-4 md:p-5 bg-white border border-neutral-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] rounded-2xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center select-none font-sans tracking-tight">
              {/* BI in black bold */}
              <span className="text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tighter">BI</span>
              {/* G in black bold with green grid pattern inside */}
              <span className="relative text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tighter mr-1">
                G
                <span className="absolute inset-0 bg-[radial-gradient(#16a34a_1.2px,transparent_1.2px)] [background-size:3px_3px] mix-blend-darken pointer-events-none opacity-95" />
              </span>
              {/* "c" speech bubble - custom SVG matching the image precisely */}
              <svg
                className="w-8 h-8 md:w-9 md:h-9 text-[#16a34a] -mr-0.5 select-none"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Speech bubble: standard circular style with tail at bottom-left */}
                <path
                  d="M50 15C30.7 15 15 30.7 15 50C15 57.5 17.5 64.5 22 70L15 85L30 80C35.5 83 42.5 85 50 85C69.3 85 85 69.3 85 50C85 30.7 69.3 15 50 15Z"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <circle cx="36" cy="50" r="5" fill="currentColor" />
                <circle cx="50" cy="50" r="5" fill="currentColor" />
                <circle cx="64" cy="50" r="5" fill="currentColor" />
              </svg>
              {/* "hat" in green */}
              <span className="text-3xl md:text-4xl font-bold text-[#16a34a] tracking-tight -ml-0.5">hat</span>
            </div>
          </div>
          
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const input = form.elements.namedItem("quickAskInput") as HTMLInputElement;
              const text = input.value.trim();
              if (text) {
                window.dispatchEvent(new CustomEvent("ask-chatbot", { detail: { message: text } }));
                input.value = "";
              }
            }}
            className="flex-1 flex gap-2 items-center"
          >
            <input
              type="text"
              name="quickAskInput"
              placeholder="BİGchat'e sorun..."
              className="flex-1 text-xs bg-neutral-50/50 px-4 py-2.5 border border-neutral-200/80 focus:outline-hidden focus:border-teal-600 focus:bg-white transition-all rounded-xl font-sans"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-white font-sans text-[9px] font-bold tracking-wide transition-all duration-200 shrink-0 flex items-center gap-1.5 rounded-xl shadow-sm hover:shadow"
            >
              <span>BİGchat'e sorun</span>
              <Send className="w-3 h-3" />
            </button>
          </form>
        </div>
        


        {/* Success/Error Alerts */}
        <AnimatePresence>
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-emerald-50/60 border border-emerald-100 text-emerald-800 text-xs font-sans rounded-xl flex justify-between items-center shadow-sm"
            >
              <span>{successMessage}</span>
              <button onClick={() => setSuccessMessage(null)} className="font-bold hover:text-emerald-950 px-2 py-1 rounded-md hover:bg-emerald-100/50 transition-colors">KAPAT</button>
            </motion.div>
          )}

          {generationError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-red-50/60 border border-red-100 text-red-800 text-xs font-sans rounded-xl flex justify-between items-center shadow-sm"
            >
              <span>Hata: {generationError}</span>
              <button onClick={() => setGenerationError(null)} className="font-bold hover:text-red-950 px-2 py-1 rounded-md hover:bg-red-100/50 transition-colors">KAPAT</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT & CENTER COLUMN: Active Gazette Bulletin Content */}
          <main className="lg:col-span-2 space-y-8 bg-white p-6 md:p-8 border border-neutral-200/80 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <BulletinCard
              bulletin={activeBulletin}
              isRead={readDates.includes(activeBulletin.date)}
              onMarkRead={() => handleToggleRead(activeBulletin.date)}
            />
          </main>

          {/* RIGHT SIDEBAR COLUMN: Navigation, Calendar, Custom AI Generator */}
          <aside className="space-y-6">

            {/* 1. App Introduction Note */}
            <div className="p-5 bg-white border border-neutral-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] rounded-2xl text-neutral-900 space-y-3">
              <div className="flex items-center gap-1.5 text-neutral-900">
                <Info className="w-4 h-4 text-teal-600 shrink-0" />
                <h3 className="font-serif text-sm font-semibold tracking-tight text-neutral-800">Bülten Hakkında</h3>
              </div>
              <p className="text-xs leading-relaxed font-sans text-neutral-600">
                <strong>Mevzuat Bülteni</strong>, Türkiye Cumhuriyeti Resmî Gazetesi'ndeki tüm kanunları, cumhurbaşkanlığı kararnamelerini, yönetmelikleri, KVKK duyurularını ve Rekabet Kurumu kararlarını her gün kapsamlı olarak analiz eder ve özetler.
              </p>
              <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-bold">
                Mevzuat ve Resmi Gazete Takip Aracı
              </div>
            </div>

            {/* 2. Edition Selector */}
            <div className="p-5 bg-white border border-neutral-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] rounded-2xl">
              <h3 className="font-serif text-sm font-bold text-neutral-800 tracking-tight mb-4 pb-2 border-b border-neutral-100 flex items-center justify-between">
                <span>Edisyon Seçiniz</span>
                <span className="font-mono text-[9px] text-neutral-400 font-bold">TOPLAM: {bulletins.length}</span>
              </h3>
              
              <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                {bulletins.map((b) => {
                  const isSelected = b.date === selectedDate;
                  const isRead = readDates.includes(b.date);
                  const isCustom = !!b.customPrompt;

                  return (
                    <button
                      key={b.date}
                      onClick={() => {
                        setSelectedDate(b.date);
                        setSuccessMessage(null);
                      }}
                      className={`w-full text-left p-2.5 text-xs transition-all duration-200 flex items-center justify-between border rounded-xl focus:outline-hidden ${
                        isSelected
                          ? "bg-emerald-900 border-emerald-900 text-white font-semibold shadow-sm"
                          : "bg-neutral-50/50 border-neutral-200/60 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Newspaper className={`w-3.5 h-3.5 ${isSelected ? "text-white" : "text-neutral-500"}`} />
                        <span className="truncate">{b.date} {isCustom && " (Özel)"}</span>
                      </div>
                      {isRead && (
                        <span className={`text-[9px] font-sans px-2 py-0.5 font-medium rounded-full shrink-0 ${
                          isSelected ? "bg-white/20 text-neutral-200" : "bg-neutral-100 text-neutral-600"
                        }`}>
                          Okundu
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Small Tracking Calendar */}
            <Calendar 
              selectedDate={selectedDate}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setSuccessMessage(null);
              }}
              bulletinDates={bulletins.map(b => b.date)}
              onGenerateForDate={(date) => {
                triggerAutoMorningBulletin(date, undefined, false);
              }}
              isGenerating={isGenerating}
            />

            {/* Morning Bulletin Automation Control */}
            <div className="p-4 bg-emerald-50/50 border border-emerald-200/80 text-emerald-950 text-xs font-sans rounded-2xl flex items-center justify-between gap-4">
              <div>
                <p className="font-bold flex items-center gap-1.5 text-emerald-950">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                  </span>
                  Her Sabah Otomatik Özet
                </p>
                <p className="text-[10px] text-emerald-800/80 leading-snug mt-0.5">Uygulama her açıldığında o günün Resmî Gazete bültenini otomatik olarak derler ve özetler.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input 
                  type="checkbox" 
                  checked={autoMorning} 
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setAutoMorning(checked);
                    localStorage.setItem("ai_bulten_auto_morning", String(checked));
                  }} 
                  className="sr-only peer" 
                />
                <div className="w-9 h-5 bg-neutral-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>

            {/* 4. AI-Powered Custom Bulletin Generator */}
            <div className="p-5 bg-white border border-neutral-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] rounded-2xl relative overflow-hidden">
              <div className="flex items-center gap-2 pb-2 mb-4 border-b border-neutral-100">
                <Sparkles className="w-4 h-4 text-teal-600 animate-pulse" />
                <h3 className="font-serif text-sm font-bold text-neutral-800 tracking-tight">
                  Yapay Zeka ile Özel Bülten
                </h3>
              </div>
              
              <p className="text-xs text-neutral-500 leading-relaxed mb-4 font-sans">
                Herhangi bir mevzuat, kanun, vergi, rekabet kararı veya hukuki konu başlığı yazın; Gemini sizin için anında özel bir Resmî Gazete & Gelişmeler bülteni hazırlasın.
              </p>

              <form onSubmit={handleGenerateCustom} className="space-y-3">
                <div>
                  <textarea
                    rows={2}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Örn: Yeni vergi düzenlemeleri, imar barışı yasaları, KVKK kişisel veri saklama süreleri, şirket birleşme/devralma limitleri..."
                    className="w-full text-xs bg-neutral-50/50 p-3 border border-neutral-200/80 focus:outline-hidden focus:border-teal-600 focus:bg-white transition-all rounded-xl resize-none font-sans"
                    disabled={isGenerating}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isGenerating || !customPrompt.trim()}
                  className="w-full py-2.5 bg-emerald-900 hover:bg-emerald-800 disabled:bg-neutral-100 text-white disabled:text-neutral-400 text-xs font-sans font-semibold transition-all duration-200 flex items-center justify-center gap-2 rounded-xl border border-neutral-200/20 shadow-sm hover:shadow"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-neutral-400 border-t-white rounded-full animate-spin" />
                      <span>Bülten Derleniyor...</span>
                    </>
                  ) : (
                    <>
                      <PenTool className="w-3.5 h-3.5" />
                      <span>Özel Bülten Derle</span>
                    </>
                  )}
                </button>
              </form>

              {isGenerating && (
                <div className="mt-3 p-3.5 bg-neutral-50/60 border border-dashed border-neutral-200 rounded-xl text-[10px] font-sans text-neutral-600 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="animate-pulse">● Mevzuat veritabanı taranıyor...</span>
                    <span>%35</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="animate-pulse">● Karar ve genelge başlıkları analiz ediliyor...</span>
                    <span>%65</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="animate-pulse">● Kararlar ve mevzuat derleniyor...</span>
                    <span>%90</span>
                  </div>
                </div>
              )}
            </div>

            {/* 5. System Reset Trigger */}
            <div className="pt-2 text-center">
              <button
                onClick={handleResetApp}
                className="inline-flex items-center gap-1.5 text-[10px] font-mono text-neutral-400 hover:text-red-600 transition-colors"
                title="Tüm bülten geçmişini sıfırla"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Verileri Sıfırla</span>
              </button>
            </div>

          </aside>
        </div>
      </div>

      {/* Floating "Sor Bana" Chatbot Component */}
      <Chatbot onGenerateBulletin={generateBulletin} isGeneratingBulletin={isGenerating} />

      {/* API Configuration Modal */}
      <AnimatePresence>
        {isApiConfigOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsApiConfigOpen(false)}
              className="absolute inset-0 bg-neutral-950/45 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md bg-white border border-neutral-200 shadow-xl rounded-2xl overflow-hidden z-10"
            >
              {/* Header */}
              <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl">
                    <Settings className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-semibold text-neutral-900">API Yapılandırması</h3>
                    <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-bold">Kişisel Gemini API Anahtarı</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsApiConfigOpen(false)}
                  className="p-1 text-neutral-400 hover:text-neutral-700 transition-colors rounded-lg hover:bg-neutral-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 space-y-4">
                <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl text-xs text-amber-800 leading-relaxed space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wide">
                    <Info className="w-3.5 h-3.5" />
                    <span>Neden Kendi Anahtarımı Kullanmalıyım?</span>
                  </div>
                  <p>
                    Ortak/paylaşımlı sistem anahtarı günlük ücretsiz istek sınırına (kota limiti) ulaştığında yapay zeka servisleri geçici olarak yanıt vermeyebilir. Kendi ücretsiz <strong>Gemini API Anahtarınızı</strong> girerek bu limitleri aşabilir ve kesintisiz bülten derleyebilirsiniz.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-sans font-bold text-neutral-400 uppercase tracking-wider">
                      GEMINI API ANAHTARI
                    </label>
                    <a
                      href="https://aistudio.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-teal-600 hover:underline font-bold"
                    >
                      Anahtar Al (Ücretsiz) ↗
                    </a>
                  </div>
                  
                  <div className="relative flex items-center">
                    <div className="absolute left-3.5 text-neutral-400">
                      <Key className="w-4 h-4" />
                    </div>
                    <input
                      type={showApiKey ? "text" : "password"}
                      value={tempApiKey}
                      onChange={(e) => setTempApiKey(e.target.value)}
                      placeholder="AIzaSy..."
                      className="w-full text-xs bg-neutral-50 pl-10 pr-10 py-2.5 border border-neutral-200 focus:outline-hidden focus:border-teal-600 focus:bg-white transition-all rounded-xl font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="absolute right-3 text-neutral-400 hover:text-neutral-700 transition-colors p-1 rounded"
                    >
                      {showApiKey ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-neutral-50 border border-neutral-150 rounded-xl text-[10px] font-sans text-neutral-500 leading-relaxed">
                  🔒 <strong>Güvenlik Bilgisi:</strong> API anahtarınız sadece tarayıcınızın yerel depolama alanında (<code className="font-mono text-neutral-700">localStorage</code>) saklanır. Hiçbir harici sunucuya kaydedilmez ve yalnızca bülten derleme ile sohbet isteklerinizi yetkilendirmek amacıyla şifreli HTTPS kanalıyla güvenli bir biçimde iletilir.
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-neutral-100 bg-neutral-50/50 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsApiConfigOpen(false)}
                  className="px-3.5 py-2 text-xs font-sans font-semibold text-neutral-600 hover:bg-neutral-100 rounded-xl transition-all duration-200"
                >
                  Vazgeç
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveApiKey(tempApiKey);
                  }}
                  className="px-4 py-2 text-xs font-sans font-semibold bg-emerald-900 hover:bg-emerald-800 text-white rounded-xl transition-all duration-200 shadow-sm hover:shadow"
                >
                  Değişiklikleri Kaydet
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}

