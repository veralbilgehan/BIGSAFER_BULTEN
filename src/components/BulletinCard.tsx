import React, { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, BookOpen, ExternalLink, Calendar, Scale, Lightbulb, Download, FileText, Award, Bell, Gavel, Building, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Bulletin, NewsItem } from "../types";

interface BulletinCardProps {
  bulletin: Bulletin;
  onMarkRead?: () => void;
  isRead?: boolean;
}

export default function BulletinCard({ bulletin, onMarkRead, isRead = false }: BulletinCardProps) {
  // Store expanded news item IDs
  const [expandedNews, setExpandedNews] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const toggleExpand = (id: string) => {
    setExpandedNews((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleDownload = () => {
    const formattedNews = bulletin.news.map((item, idx) => {
      return `[${idx + 1}] ${item.title.toUpperCase()}\n\nÖzet: ${item.summary}\n\nDetaylar:\n${item.content}\n`;
    }).join("\n" + "-".repeat(80) + "\n\n");

    const details = bulletin.gazetteDetails || {
      kanun: {
        status: "published",
        title: bulletin.gazetteTitle || "Mevzuat Analizi",
        summary: bulletin.gazetteSummary || "Yapay zeka ile ilgili yeni bir mevzuat ve düzenleme bulunmamaktadır."
      },
      kararname: {
        status: "empty",
        title: "Cumhurbaşkanlığı Kararnamesi Yayımlanmamıştır",
        summary: "Bugün yeni bir Cumhurbaşkanlığı Kararnamesi yayıma alınmamıştır."
      },
      yonetmelikTuzuk: {
        status: "empty",
        title: "Yönetmelik / Tüzük Yayımlanmamıştır",
        summary: "Bugün yeni bir Yönetmelik veya Tüzük yayımlanmamıştır."
      },
      tebligKarar: {
        status: "empty",
        title: "Tebliğ veya Karar Yayımlanmamıştır",
        summary: "Bugün yeni bir Tebliğ ya da Cumhurbaşkanı Kararı yayımlanmamıştır."
      },
      yargitay: {
        status: "empty",
        title: "Yargıtay Emsal Kararı Yayımlanmamıştır",
        summary: "Bugün yeni bir Yargıtay emsal kararı yayımlanmamıştır."
      },
      kvkk: {
        status: "empty",
        title: "KVKK Duyurusu Bulunmamaktadır",
        summary: "Bugün yeni bir KVKK duyurusu yayımlanmamıştır."
      },
      rekabet: {
        status: "empty",
        title: "Rekabet Kurumu Kararı Bulunmamaktadır",
        summary: "Bugün yeni bir Rekabet Kurumu kararı yayımlanmamıştır."
      }
    };

    const fileContent = `================================================================================
                           AI BÜLTEN - MEVZUAT BÜLTENİ
================================================================================
Yayıncı     : bigchat.online - Kişisel Yapay Zeka Resmi Gazete Özetleyicisi
Tarih       : ${bulletin.date}
Sayı        : ${bulletin.date.replace(/\./g, "")}
Sürüm       : Günlük Resmi Özet Edisyonu
================================================================================

[1] RESMÎ GAZETE VE KAMU KURUMLARI MEVZUAT TAKİBİ
--------------------------------------------------------------------------------
Genel Başlık : ${bulletin.gazetteTitle}
Genel Özet   : ${bulletin.gazetteSummary}

DETAYLI TAKİP DETAYLARI (SABAH 07:00 TARAMALARI):

[A] KANUNLAR:
Durum  : ${details.kanun.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
Başlık : ${details.kanun.title}
Özet   : ${details.kanun.summary}

[B] CUMHURBAŞKANLIĞI KARARNAMELERİ:
Durum  : ${details.kararname.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
Başlık : ${details.kararname.title}
Özet   : ${details.kararname.summary}

[C] YÖNETMELİKLER & TÜZÜKLER:
Durum  : ${details.yonetmelikTuzuk.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
Başlık : ${details.yonetmelikTuzuk.title}
Özet   : ${details.yonetmelikTuzuk.summary}

[D] TEBLİĞLER & CUMHURBAŞKANI KARARLARI:
Durum  : ${details.tebligKarar.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
Başlık : ${details.tebligKarar.title}
Özet   : ${details.tebligKarar.summary}

[E] YARGITAY EMSAL KARARLARI:
Durum  : ${details.yargitay.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
Başlık : ${details.yargitay.title}
Özet   : ${details.yargitay.summary}

[F] KVKK DUYURULARI:
Durum  : ${details.kvkk.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
Başlık : ${details.kvkk.title}
Özet   : ${details.kvkk.summary}

[G] REKABET KURUMU KARARLARI:
Durum  : ${details.rekabet.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
Başlık : ${details.rekabet.title}
Özet   : ${details.rekabet.summary}

================================================================================
[2] BUGÜNÜN ÖNEMLİ GELİŞMELERİ VE HABERLERİ
================================================================================
${formattedNews}
================================================================================
[3] BUGÜNÜN YAPAY ZEKA ARACI
================================================================================
Araç Adı  : ${bulletin.tool.name}
Kategori  : ${bulletin.tool.category}
Açıklama  : ${bulletin.tool.description}
Bağlantı  : ${bulletin.tool.url}

================================================================================
bigchat.online AI BÜLTEN © 2026 - Tüm Hakları Saklıdır.
================================================================================`;

    const blob = new Blob([fileContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `AI_Bulten_${bulletin.date.replace(/\./g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const details = bulletin.gazetteDetails || {
    kanun: {
      status: "published",
      title: bulletin.gazetteTitle || "Mevzuat Analizi",
      summary: bulletin.gazetteSummary || "Yapay zeka ile ilgili yeni bir mevzuat ve düzenleme bulunmamaktadır."
    },
    kararname: {
      status: "empty",
      title: "Cumhurbaşkanlığı Kararnamesi Yayımlanmamıştır",
      summary: "Bugün yeni bir Cumhurbaşkanlığı Kararnamesi yayıma alınmamıştır."
    },
    yonetmelikTuzuk: {
      status: "empty",
      title: "Yönetmelik / Tüzük Yayımlanmamıştır",
      summary: "Bugün yeni bir Yönetmelik veya Tüzük yayımlanmamıştır."
    },
    tebligKarar: {
      status: "empty",
      title: "Tebliğ veya Karar Yayımlanmamıştır",
      summary: "Bugün yeni bir Tebliğ ya da Cumhurbaşkanı Kararı yayımlanmamıştır."
    },
    yargitay: {
      status: "empty",
      title: "Yargıtay Emsal Kararı Yayımlanmamıştır",
      summary: "Bugün yeni bir Yargıtay emsal kararı yayımlanmamıştır."
    },
    kvkk: {
      status: "empty",
      title: "KVKK Duyurusu Bulunmamaktadır",
      summary: "Bugün yeni bir KVKK duyurusu yayımlanmamıştır."
    },
    rekabet: {
      status: "empty",
      title: "Rekabet Kurumu Kararı Bulunmamaktadır",
      summary: "Bugün yeni bir Rekabet Kurumu kararı yayımlanmamıştır."
    }
  };

  return (
    <div className="space-y-12">
      {/* Editorial Masthead Details */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b-2 border-black gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-400 font-bold">
            SAYI: {bulletin.date.replace(/\./g, "")} / MEVZUAT BÜLTENİ
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-black text-neutral-900 tracking-tight mt-1 uppercase italic">
            Mevzuat Bülteni
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleDownload}
            className="px-4 py-2 text-xs font-sans font-semibold border border-neutral-200/80 bg-white hover:bg-neutral-50 text-neutral-800 transition-all rounded-xl shadow-xs flex items-center gap-1.5 focus:outline-hidden"
            title="Bülteni Dosya Olarak İndir"
          >
            <Download className="w-3.5 h-3.5 text-neutral-500" />
            <span>İNDİR</span>
          </button>
          <div className="flex items-center gap-1.5 px-3.5 py-2 bg-neutral-100/50 border border-neutral-200/60 text-neutral-700 text-xs font-mono rounded-xl">
            <Calendar className="w-3.5 h-3.5 text-neutral-500" />
            <span>{bulletin.date}</span>
          </div>
          {onMarkRead && (
            <button
              onClick={onMarkRead}
              className={`px-4 py-2 text-xs font-sans font-semibold border transition-all duration-200 rounded-xl focus:outline-hidden shadow-xs ${
                isRead
                  ? "bg-emerald-50 border-emerald-100 text-emerald-800"
                  : "bg-emerald-900 border-emerald-900 text-white hover:bg-emerald-800"
              }`}
            >
              {isRead ? "✓ OKUNDU" : "OKUNDU İŞARETLE"}
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Toolbar with Vintage Editorial Style */}
      <div className="bg-neutral-50/50 p-5 border border-neutral-200/80 rounded-2xl space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-dashed border-neutral-200 pb-2.5 gap-2">
          <span className="text-[11px] font-sans font-bold tracking-wide text-neutral-600 uppercase flex items-center gap-2">
            <Scale className="w-4 h-4 text-teal-600" />
            Bülten İçerik Filtresi
          </span>
          <span className="text-[9px] font-sans text-neutral-400 font-medium uppercase tracking-wider">Kategori ve Kurum Bazlı Ayrım</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {[
            { id: "all", label: "TÜM İÇERİK", icon: BookOpen, count: 7 + (bulletin.news?.length || 0) + 1 },
            { id: "resmi_gazete", label: "RESMÎ GAZETE", icon: Scale, count: 5 },
            { id: "yargitay", label: "YARGITAY", icon: Gavel, count: 1 },
            { id: "kvkk", label: "KVKK", icon: ShieldCheck, count: 1 },
            { id: "rekabet", label: "REKABET", icon: Building, count: 1 },
            { id: "haberler", label: "MEVZUAT HABERLERİ", icon: FileText, count: bulletin.news?.length || 0 },
            { id: "arac", label: "GÜNÜN TAVSİYESİ", icon: Lightbulb, count: 1 },
          ].map((cat) => {
            const isCatActive = activeFilter === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-sans font-semibold transition-all duration-200 rounded-full border flex items-center gap-2 focus:outline-hidden cursor-pointer ${
                  isCatActive
                    ? "bg-emerald-900 border-emerald-900 text-white shadow-sm"
                    : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-800"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isCatActive ? "text-white" : "text-neutral-500"}`} />
                <span>{cat.label}</span>
                <span className={`text-[9px] font-sans font-bold px-2 py-0.2 rounded-full ${isCatActive ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-500"}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Resmi Gazete ve Kamu Kurumları Takip Masası (07:00 AM) */}
      {["all", "resmi_gazete", "yargitay", "kvkk", "rekabet"].includes(activeFilter) && (
        <div className="space-y-6">
          {["all", "resmi_gazete"].includes(activeFilter) && (
            <div className="p-8 bg-neutral-50/50 border border-neutral-200/80 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none">
                <Scale className="w-24 h-24 text-neutral-900" />
              </div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-teal-50 text-teal-800 border border-teal-100 text-[10px] px-2.5 py-0.5 font-bold uppercase rounded-md">
                  Yapay Zeka & Hukuk Analizi
                </span>
                <span className="text-[10px] font-sans uppercase tracking-wider text-neutral-400 font-semibold">| Günün Genel Bakışı</span>
              </div>
              <h3 className="font-serif text-2xl font-bold tracking-tight text-neutral-800 mb-3.5">
                {bulletin.gazetteTitle}
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed font-sans first-letter:text-5xl first-letter:font-serif first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-teal-600">
                {bulletin.gazetteSummary}
              </p>
            </div>
          )}

          {/* 07:00 AM Takip Masası Detaylı Izgarası */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                07:00 Resmî Gazete ve Kurumlar Takip Masası
              </h4>
              <span className="text-[10px] font-sans bg-teal-50 text-teal-800 border border-teal-100 px-2.5 py-0.5 uppercase font-bold rounded-md animate-pulse">
                Canlı Tarama Sistemi
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* KANUNLAR */}
              {["all", "resmi_gazete"].includes(activeFilter) && (
                <div className={`p-5 border flex flex-col justify-between transition-all rounded-2xl ${
                  details.kanun.status === "published" 
                    ? "border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)]" 
                    : "border-neutral-100 bg-neutral-50/50 text-neutral-400"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-3 pb-2 border-b border-dashed border-neutral-100">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-[8px] font-extrabold text-[#16a34a] tracking-wider uppercase">
                          RESMÎ GAZETE
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <FileText className={`w-4 h-4 ${details.kanun.status === "published" ? "text-neutral-800" : "text-neutral-400"}`} />
                          <span className="font-sans text-xs font-bold tracking-tight text-neutral-800">KANUNLAR</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-sans font-semibold px-2 py-0.5 uppercase tracking-wide rounded-full shrink-0 ${
                        details.kanun.status === "published" 
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {details.kanun.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
                      </span>
                    </div>
                    <h5 className={`font-serif text-sm font-bold tracking-tight mb-2 ${
                      details.kanun.status === "published" ? "text-neutral-900" : "text-neutral-400 italic"
                    }`}>
                      {details.kanun.title}
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-neutral-600">
                      {details.kanun.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* CUMHURBAŞKANLIĞI KARARNAMELERİ */}
              {["all", "resmi_gazete"].includes(activeFilter) && (
                <div className={`p-5 border flex flex-col justify-between transition-all rounded-2xl ${
                  details.kararname.status === "published" 
                    ? "border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)]" 
                    : "border-neutral-100 bg-neutral-50/50 text-neutral-400"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-3 pb-2 border-b border-dashed border-neutral-100">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-[8px] font-extrabold text-[#16a34a] tracking-wider uppercase">
                          RESMÎ GAZETE
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Award className={`w-4 h-4 ${details.kararname.status === "published" ? "text-neutral-800" : "text-neutral-400"}`} />
                          <span className="font-sans text-xs font-bold tracking-tight text-neutral-800">CB KARARNAMELERİ</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-sans font-semibold px-2 py-0.5 uppercase tracking-wide rounded-full shrink-0 ${
                        details.kararname.status === "published" 
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {details.kararname.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
                      </span>
                    </div>
                    <h5 className={`font-serif text-sm font-bold tracking-tight mb-2 ${
                      details.kararname.status === "published" ? "text-neutral-900" : "text-neutral-400 italic"
                    }`}>
                      {details.kararname.title}
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-neutral-600">
                      {details.kararname.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* YÖNETMELİKLER & TÜZÜKLER */}
              {["all", "resmi_gazete"].includes(activeFilter) && (
                <div className={`p-5 border flex flex-col justify-between transition-all rounded-2xl ${
                  details.yonetmelikTuzuk.status === "published" 
                    ? "border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)]" 
                    : "border-neutral-100 bg-neutral-50/50 text-neutral-400"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-3 pb-2 border-b border-dashed border-neutral-100">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-[8px] font-extrabold text-[#16a34a] tracking-wider uppercase">
                          RESMÎ GAZETE
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <BookOpen className={`w-4 h-4 ${details.yonetmelikTuzuk.status === "published" ? "text-neutral-800" : "text-neutral-400"}`} />
                          <span className="font-sans text-xs font-bold tracking-tight text-neutral-800">YÖNETMELİK & TÜZÜK</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-sans font-semibold px-2 py-0.5 uppercase tracking-wide rounded-full shrink-0 ${
                        details.yonetmelikTuzuk.status === "published" 
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {details.yonetmelikTuzuk.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
                      </span>
                    </div>
                    <h5 className={`font-serif text-sm font-bold tracking-tight mb-2 ${
                      details.yonetmelikTuzuk.status === "published" ? "text-neutral-900" : "text-neutral-400 italic"
                    }`}>
                      {details.yonetmelikTuzuk.title}
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-neutral-600">
                      {details.yonetmelikTuzuk.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* TEBLİĞLER & CB KARARLARI */}
              {["all", "resmi_gazete"].includes(activeFilter) && (
                <div className={`p-5 border flex flex-col justify-between transition-all rounded-2xl ${
                  details.tebligKarar.status === "published" 
                    ? "border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)]" 
                    : "border-neutral-100 bg-neutral-50/50 text-neutral-400"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-3 pb-2 border-b border-dashed border-neutral-100">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-[8px] font-extrabold text-[#16a34a] tracking-wider uppercase">
                          RESMÎ GAZETE
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Bell className={`w-4 h-4 ${details.tebligKarar.status === "published" ? "text-neutral-800" : "text-neutral-400"}`} />
                          <span className="font-sans text-xs font-bold tracking-tight text-neutral-800">TEBLİĞ & CB KARARLARI</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-sans font-semibold px-2 py-0.5 uppercase tracking-wide rounded-full shrink-0 ${
                        details.tebligKarar.status === "published" 
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {details.tebligKarar.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
                      </span>
                    </div>
                    <h5 className={`font-serif text-sm font-bold tracking-tight mb-2 ${
                      details.tebligKarar.status === "published" ? "text-neutral-900" : "text-neutral-400 italic"
                    }`}>
                      {details.tebligKarar.title}
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-neutral-600">
                      {details.tebligKarar.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* YARGITAY KARARLARI */}
              {["all", "yargitay", "resmi_gazete"].includes(activeFilter) && (
                <div className={`p-5 border flex flex-col justify-between transition-all rounded-2xl ${
                  details.yargitay.status === "published" 
                    ? "border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)]" 
                    : "border-neutral-100 bg-neutral-50/50 text-neutral-400"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-3 pb-2 border-b border-dashed border-neutral-100">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-sans text-[8px] font-extrabold text-[#16a34a] tracking-wider uppercase">
                            RESMÎ GAZETE
                          </span>
                          <span className="text-neutral-300 text-[8px] font-bold">|</span>
                          <span className="font-sans text-[8px] font-extrabold text-blue-600 tracking-wider uppercase">
                            YARGITAY
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Gavel className={`w-4 h-4 ${details.yargitay.status === "published" ? "text-neutral-800" : "text-neutral-400"}`} />
                          <span className="font-sans text-xs font-bold tracking-tight text-neutral-800">YARGITAY KARARLARI</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-sans font-semibold px-2 py-0.5 uppercase tracking-wide rounded-full shrink-0 ${
                        details.yargitay.status === "published" 
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {details.yargitay.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
                      </span>
                    </div>
                    <h5 className={`font-serif text-sm font-bold tracking-tight mb-2 ${
                      details.yargitay.status === "published" ? "text-neutral-900" : "text-neutral-400 italic"
                    }`}>
                      {details.yargitay.title}
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-neutral-600">
                      {details.yargitay.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* KVKK DUYURULARI */}
              {["all", "kvkk"].includes(activeFilter) && (
                <div className={`p-5 border flex flex-col justify-between transition-all rounded-2xl ${
                  details.kvkk.status === "published" 
                    ? "border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)]" 
                    : "border-neutral-100 bg-neutral-50/50 text-neutral-400"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-3 pb-2 border-b border-dashed border-neutral-100">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-[8px] font-extrabold text-purple-600 tracking-wider uppercase">
                          KVKK
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <ShieldCheck className={`w-4 h-4 ${details.kvkk.status === "published" ? "text-neutral-800" : "text-neutral-400"}`} />
                          <span className="font-sans text-xs font-bold tracking-tight text-neutral-800">KVKK DUYURULARI</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-sans font-semibold px-2 py-0.5 uppercase tracking-wide rounded-full shrink-0 ${
                        details.kvkk.status === "published" 
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {details.kvkk.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
                      </span>
                    </div>
                    <h5 className={`font-serif text-sm font-bold tracking-tight mb-2 ${
                      details.kvkk.status === "published" ? "text-neutral-900" : "text-neutral-400 italic"
                    }`}>
                      {details.kvkk.title}
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-neutral-600">
                      {details.kvkk.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* REKABET KURUMU KARARLARI */}
              {["all", "rekabet"].includes(activeFilter) && (
                <div className={`p-5 border flex flex-col justify-between transition-all rounded-2xl ${
                  details.rekabet.status === "published" 
                    ? "border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)]" 
                    : "border-neutral-100 bg-neutral-50/50 text-neutral-400"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-3 pb-2 border-b border-dashed border-neutral-100">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-[8px] font-extrabold text-amber-600 tracking-wider uppercase">
                          REKABET KURUMU
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Building className={`w-4 h-4 ${details.rekabet.status === "published" ? "text-neutral-800" : "text-neutral-400"}`} />
                          <span className="font-sans text-xs font-bold tracking-tight text-neutral-800">REKABET KURUMU KARARLARI</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-sans font-semibold px-2 py-0.5 uppercase tracking-wide rounded-full shrink-0 ${
                        details.rekabet.status === "published" 
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                          : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {details.rekabet.status === "published" ? "✓ Yayımlandı" : "● Yayımlanmadı"}
                      </span>
                    </div>
                    <h5 className={`font-serif text-sm font-bold tracking-tight mb-2 ${
                      details.rekabet.status === "published" ? "text-neutral-900" : "text-neutral-400 italic"
                    }`}>
                      {details.rekabet.title}
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-neutral-600">
                      {details.rekabet.summary}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Günün En Önemli Üç AI Haberi */}
      {["all", "haberler"].includes(activeFilter) && (
        <div>
          <div className="flex items-center gap-2 mb-8 border-b border-neutral-100 pb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Bugünün Önemli Kararları ve Haberleri
            </h3>
          </div>

          <div className="space-y-12">
            {bulletin.news.map((item, index) => {
              const isExpanded = !!expandedNews[item.id];
              return (
                <article key={item.id} className="group border-l-4 border-teal-600 pl-4 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 space-y-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-sans text-[8px] font-extrabold text-neutral-400 tracking-wider uppercase border border-neutral-200 px-2 py-0.5 bg-neutral-50 rounded-md select-none">
                          MEVZUAT & GELİŞME
                        </span>
                      </div>
                      <h3 className="text-xl font-serif font-bold text-neutral-800 tracking-tight leading-tight group-hover:text-teal-800 transition-colors">
                        {item.title}
                      </h3>
                      
                      {/* Two-sentence Summary */}
                      <p className="text-neutral-600 text-sm leading-relaxed font-sans">
                        {item.summary}
                      </p>

                      {/* Expandable "Daha Fazla" Content */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                           <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t border-dashed border-neutral-200 text-neutral-600 text-sm leading-relaxed space-y-3 font-sans pr-4">
                              {item.content.split("\n\n").map((para, pIdx) => (
                                <p key={pIdx}>{para}</p>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Expand Trigger Button */}
                      <div className="pt-2">
                        <button
                          onClick={() => toggleExpand(item.id)}
                          className="text-sm font-bold uppercase tracking-tight border-b border-neutral-800 pb-0.5 hover:text-teal-600 hover:border-teal-600 transition-all inline-flex items-center gap-1 focus:outline-hidden"
                        >
                          <span>{isExpanded ? "Daha Az Göster" : "Daha Fazla"}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Bugünün Tavsiyesi / Kılavuzu Bölümü */}
      {["all", "arac"].includes(activeFilter) && (
        <div className="bg-neutral-950 text-white p-8 rounded-2xl relative overflow-hidden shadow-lg border border-neutral-800">
          {/* Subtle decorative grid/watermark */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-neutral-900 border-b border-l border-neutral-800/60 flex items-center justify-center rounded-bl-2xl opacity-60">
            <Lightbulb className="w-8 h-8 text-neutral-600" />
          </div>
          
          <h2 className="text-[10px] font-sans font-bold uppercase tracking-wider mb-6 text-neutral-400">
            Bugünün Tavsiyesi & Kılavuzu
          </h2>

          <div className="mb-6 max-w-[calc(100%-3rem)]">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-white text-neutral-900 text-[10px] px-2.5 py-1 font-bold uppercase rounded-md inline-block">
                Editörün Seçimi
              </span>
              <span className="border border-neutral-800 text-neutral-400 text-[10px] px-2.5 py-1 font-sans uppercase font-bold rounded-md inline-block select-none">
                BİLGİ & TAVSİYE
              </span>
            </div>
            
            <h4 className="text-3xl font-serif font-bold mb-4 italic tracking-tight text-neutral-100">
              {bulletin.tool.name}
            </h4>
            
            <div className="inline-block text-[10px] font-sans font-medium px-2.5 py-1 bg-neutral-900 border border-neutral-800 text-neutral-400 rounded-md mb-4">
              Kategori: {bulletin.tool.category}
            </div>
            
            <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-sans">
              {bulletin.tool.description}
            </p>
          </div>

          <a
            href={bulletin.tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white text-neutral-950 text-xs font-sans font-bold hover:bg-neutral-200 transition-colors rounded-xl shadow-sm"
          >
            <span>İncele / Kaynağa Git</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}
