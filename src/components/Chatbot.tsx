import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, User, Bot, ArrowRight, Newspaper } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

const QUICK_PROMPTS = [
  "Yeni Cumhurbaşkanlığı Kararnamesi ile hangi kadro ve kurullar oluşturuldu?",
  "KVKK'ya göre veri sorumlularının VERBİS'e kayıt yükümlülüğü nedir?",
  "Rekabet Kurumu'nun birleşme ve devralma izin limiti sınırları nelerdir?",
  "Anayasa Mahkemesi veya Yargıtay'ın emsal kararlarının bağlayıcılığı nedir?"
];

interface ChatbotProps {
  onGenerateBulletin?: (prompt: string) => Promise<void>;
  isGeneratingBulletin?: boolean;
}

export default function Chatbot({ onGenerateBulletin, isGeneratingBulletin }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [bultenInput, setBultenInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "model",
          text: "Merhaba! Ben Resmî Gazete ve Mevzuat Bülteni'nin hukuki ve idari mevzuat uzmanıyım. Resmî Gazete'deki tüm kanunlar, kararnameler, yönetmelikler, Yargıtay emsal kararları, KVKK duyuruları veya Rekabet Kurumu kararları hakkında aklınıza takılan her şeyi bana sorabilirsiniz. Nasıl yardımcı olabilirim?",
          timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    }
  }, [messages]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMessage]);
    setChatInput("");
    setIsLoading(true);

    try {
      // Map existing messages to history format for API
      const history = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({
          role: m.role,
          text: m.text
        }));

      const savedKey = localStorage.getItem("ai_bulten_user_gemini_api_key") || "";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (savedKey) {
        headers["x-gemini-api-key"] = savedKey;
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({ message: textToSend, history })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Yanıt alınamadı.");
      }

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: data.response,
        timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error: any) {
      console.error("Chat error:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: `Üzgünüm, bir hata oluştu: ${error.message || "Lütfen internet bağlantınızı kontrol edip tekrar deneyin."}`,
        timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendRef = useRef(handleSend);
  useEffect(() => {
    handleSendRef.current = handleSend;
  });

  useEffect(() => {
    const handleAsk = (e: Event) => {
      const customEvent = e as CustomEvent<{ message: string }>;
      const message = customEvent.detail?.message;
      setIsOpen(true);
      if (message) {
        // Wait a small bit for opening animation, then send
        setTimeout(() => {
          handleSendRef.current(message);
        }, 100);
      }
    };
    window.addEventListener("ask-chatbot", handleAsk);
    return () => window.removeEventListener("ask-chatbot", handleAsk);
  }, []);

  const handleBulletinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bultenInput.trim() || isGeneratingBulletin) return;
    if (onGenerateBulletin) {
      const prompt = bultenInput;
      setBultenInput("");
      await onGenerateBulletin(prompt);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Floating Action Trigger Button when Closed */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 bg-emerald-900 text-white border border-emerald-850 flex items-center justify-center shadow-lg hover:shadow-xl hover:bg-emerald-800 transition-all duration-300 group rounded-full"
            title="Sohbet Danışmanı"
          >
            <MessageSquare className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Panel when Expanded */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="sor-bana-chatbox"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="absolute bottom-0 right-0 w-[420px] max-w-[calc(100vw-2rem)] h-[620px] max-h-[90vh] bg-white border border-neutral-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.12)] flex flex-col z-50 rounded-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-neutral-800 flex items-center justify-center rounded-lg border border-neutral-700">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm tracking-wide">AI Mevzuat & Teknoloji Danışmanı</h3>
                  <p className="text-[10px] text-teal-400 font-sans tracking-wide">Çevrimiçi · Gemini 2.5</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-neutral-800 transition-colors text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 bg-neutral-50/50 space-y-4">
              {messages.map((msg) => {
                const isModel = msg.role === "model";
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${isModel ? "justify-start" : "justify-end"}`}
                  >
                    {isModel && (
                      <div className="w-7 h-7 bg-neutral-900 text-white flex items-center justify-center shrink-0 border border-neutral-800 text-[10px] font-sans font-bold rounded-lg">
                        AB
                      </div>
                    )}
                    <div className="max-w-[80%] flex flex-col">
                      <div
                        className={`p-3 text-sm leading-relaxed rounded-2xl ${
                          isModel
                            ? "bg-white border border-neutral-200/80 text-neutral-800 rounded-tl-sm"
                            : "bg-neutral-900 text-white rounded-tr-sm"
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.text}</p>
                      </div>
                      <span className={`text-[9px] font-mono mt-1 text-neutral-400 ${!isModel && "self-end"}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                    {!isModel && (
                      <div className="w-7 h-7 bg-neutral-200 text-neutral-700 flex items-center justify-center shrink-0 text-xs font-sans font-bold rounded-lg">
                        S
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-7 h-7 bg-neutral-900 text-white flex items-center justify-center shrink-0 border border-neutral-800 text-[10px] font-sans font-bold rounded-lg animate-pulse">
                    AB
                  </div>
                  <div className="bg-white border border-neutral-200/80 p-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5 shrink-0">
                    <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Helper */}
            {messages.length === 1 && (
              <div className="px-4 py-3 bg-white border-t border-neutral-100">
                <p className="text-[10px] font-sans text-neutral-400 uppercase tracking-wider mb-2 font-bold">Hızlı Başlangıç Soruları</p>
                <div className="space-y-1.5">
                  {QUICK_PROMPTS.map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(prompt)}
                      className="w-full text-left p-2 px-3 text-xs text-neutral-600 hover:bg-neutral-50 border border-neutral-200 hover:border-neutral-300 flex items-center justify-between group transition-all duration-200 rounded-xl"
                    >
                      <span className="line-clamp-1">{prompt}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-teal-600 shrink-0 ml-1 group-hover:translate-x-0.5 transition-all duration-200" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Dual Message Input Footer inside Expanded Chat */}
            <div className="p-3.5 bg-white border-t border-neutral-150 flex flex-col gap-3">
              {/* 1. Chatbot Soru Sor (Upper) */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!chatInput.trim()) return;
                  handleSend(chatInput);
                }}
                className="space-y-1"
              >
                <label className="text-[9px] font-sans font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1 select-none">
                  <MessageSquare className="w-3 h-3 text-teal-600" />
                  SOHBET DANIŞMANI (SORU SORUN)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Mevzuat veya hukuki bir soru sorun..."
                    className="flex-1 text-xs bg-neutral-50/50 px-3.5 py-2 border border-neutral-200 focus:outline-hidden focus:border-teal-600 focus:bg-white transition-all rounded-xl"
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim() || isLoading}
                    className="p-2 bg-emerald-900 hover:bg-emerald-800 disabled:bg-neutral-50 text-white disabled:text-neutral-400 transition-all rounded-xl border border-neutral-200/10 shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* 2. Mevzuat Bülteni Derle (Lower) */}
              <form
                onSubmit={handleBulletinSubmit}
                className="space-y-1"
              >
                <label className="text-[9px] font-sans font-bold text-teal-600 uppercase tracking-wider flex items-center gap-1 select-none">
                  <Sparkles className="w-3 h-3 text-teal-600 animate-pulse" />
                  YENİ MEVZUAT BÜLTENİ DERLE (ÖZEL)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bultenInput}
                    onChange={(e) => setBultenInput(e.target.value)}
                    placeholder="Örn: Yeni vergi limitleri veya imar yönetmeliği..."
                    className="flex-1 text-xs bg-neutral-50/50 px-3.5 py-2 border border-neutral-200 focus:outline-hidden focus:border-teal-600 focus:bg-white transition-all rounded-xl"
                    disabled={isGeneratingBulletin}
                  />
                  <button
                    type="submit"
                    disabled={!bultenInput.trim() || isGeneratingBulletin}
                    className="p-2 bg-teal-600 hover:bg-teal-700 disabled:bg-neutral-50 text-white disabled:text-neutral-400 transition-all border border-neutral-200/10 rounded-xl shrink-0 flex items-center justify-center"
                  >
                    {isGeneratingBulletin ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
