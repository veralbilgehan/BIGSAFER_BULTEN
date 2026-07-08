import React, { useState, useEffect } from "react";
import { CalendarDays, Award, Clock } from "lucide-react";

interface CalendarProps {
  className?: string;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  bulletinDates: string[];
  onGenerateForDate: (date: string) => void;
  isGenerating?: boolean;
}

export default function Calendar({ 
  className = "", 
  selectedDate, 
  onSelectDate, 
  bulletinDates, 
  onGenerateForDate,
  isGenerating = false
}: CalendarProps) {
  // Store checked days (read days) for the current month
  const [checkedDays, setCheckedDays] = useState<number[]>([]);
  const currentYear = 2026;
  const currentMonthName = "Temmuz"; // July

  // Total days in July 2026
  const totalDays = 31;
  // July 1, 2026 is a Wednesday (offset 2 if Monday is 0: Pzt=0, Sal=1, Çar=2, Per=3, Cum=4, Cmt=5, Paz=6)
  const startDayOffset = 2; // Wednesday

  // Update read days from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("ai_bulten_checked_days");
    if (saved) {
      try {
        setCheckedDays(JSON.parse(saved));
      } catch (e) {
        setCheckedDays([2, 3, 4]);
      }
    } else {
      const initial = [2, 3, 4];
      setCheckedDays(initial);
      localStorage.setItem("ai_bulten_checked_days", JSON.stringify(initial));
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("ai_bulten_checked_days");
      if (updated) {
        try {
          setCheckedDays(JSON.parse(updated));
        } catch (e) {}
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const toggleDayChecked = (e: React.MouseEvent, day: number) => {
    e.stopPropagation(); // Don't trigger day selection when toggling read status
    let newChecked;
    if (checkedDays.includes(day)) {
      newChecked = checkedDays.filter((d) => d !== day);
    } else {
      newChecked = [...checkedDays, day].sort((a, b) => a - b);
    }
    setCheckedDays(newChecked);
    localStorage.setItem("ai_bulten_checked_days", JSON.stringify(newChecked));

    // Also update readDates in App.tsx by updating localStorage and dispatching custom event
    const dateStr = `${String(day).padStart(2, "0")}.07.2026`;
    const savedReadDates = localStorage.getItem("ai_bulten_read_dates");
    if (savedReadDates) {
      try {
        const readDates: string[] = JSON.parse(savedReadDates);
        let newReadDates;
        if (newChecked.includes(day)) {
          newReadDates = readDates.includes(dateStr) ? readDates : [...readDates, dateStr];
        } else {
          newReadDates = readDates.filter(d => d !== dateStr);
        }
        localStorage.setItem("ai_bulten_read_dates", JSON.stringify(newReadDates));
        window.dispatchEvent(new Event("storage_read_dates"));
      } catch (e) {}
    }
  };

  const streakCount = () => {
    if (checkedDays.length === 0) return 0;
    let maxStreak = 0;
    let currentStreak = 0;
    const sorted = [...checkedDays].sort((a, b) => a - b);
    
    for (let i = 0; i < sorted.length; i++) {
      if (i === 0 || sorted[i] === sorted[i - 1] + 1) {
        currentStreak++;
      } else if (sorted[i] !== sorted[i - 1]) {
        maxStreak = Math.max(maxStreak, currentStreak);
        currentStreak = 1;
      }
    }
    return Math.max(maxStreak, currentStreak);
  };

  const handleDayClick = (dayNumber: number) => {
    const dateStr = `${String(dayNumber).padStart(2, "0")}.07.2026`;
    const exists = bulletinDates.includes(dateStr);
    
    if (exists) {
      onSelectDate(dateStr);
    } else {
      // Prompt user to generate bulletin for that day
      if (window.confirm(`${dateStr} tarihi için bülten henüz derlenmemiş. Bu güne ait Resmî Gazete özet bültenini yapay zeka ile şimdi oluşturmak ister misiniz?`)) {
        onGenerateForDate(dateStr);
      }
    }
  };

  return (
    <div className={`p-5 bg-white border border-neutral-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] rounded-2xl ${className}`}>
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-100">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-4 h-4 text-teal-600" />
          <h3 className="font-serif text-xs font-bold tracking-wider text-neutral-800 uppercase">
            Okuma Takvimi
          </h3>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-sans tracking-wide font-semibold rounded-full border border-emerald-100">
          <Award className="w-3.5 h-3.5 text-emerald-600" />
          <span>Seri: {streakCount()} Gün</span>
        </div>
      </div>

      <div className="text-center mb-3">
        <span className="font-serif text-xs font-bold text-neutral-800 tracking-wide uppercase">
          {currentMonthName} {currentYear}
        </span>
      </div>

      {/* Weekdays header */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map((day) => (
          <span key={day} className="text-[10px] font-mono text-neutral-400 font-bold uppercase">
            {day}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {/* Fill offset empty spaces */}
        {Array.from({ length: startDayOffset }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}

        {/* Calendar days */}
        {Array.from({ length: totalDays }).map((_, index) => {
          const dayNumber = index + 1;
          const dateStr = `${String(dayNumber).padStart(2, "0")}.07.2026`;
          const isChecked = checkedDays.includes(dayNumber);
          const hasBulletin = bulletinDates.includes(dateStr);
          const isSelected = selectedDate === dateStr;
          
          // Determine simulated "today"
          const sysToday = new Date();
          const isToday = dayNumber === sysToday.getDate() && sysToday.getMonth() === 6 && sysToday.getFullYear() === 2026;

          return (
            <div
              key={dayNumber}
              onClick={() => handleDayClick(dayNumber)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleDayClick(dayNumber);
                }
              }}
              role="button"
              tabIndex={0}
              className={`relative aspect-square flex flex-col items-center justify-center text-xs transition-all duration-200 rounded-xl focus:outline-hidden group border cursor-pointer select-none ${
                isSelected
                  ? "bg-emerald-900 text-white font-black border-emerald-900 shadow-md z-10 scale-105"
                  : hasBulletin
                  ? isChecked
                    ? "bg-neutral-100 text-neutral-950 font-bold border-neutral-200/60 hover:bg-neutral-200"
                    : "bg-emerald-50 text-emerald-950 font-bold border-emerald-200 hover:bg-emerald-100/80"
                  : isToday
                  ? "border border-dashed border-neutral-900 text-neutral-900 font-extrabold"
                  : "text-neutral-400 border-transparent hover:bg-neutral-50 hover:border-neutral-200"
              }`}
              title={`${dayNumber} Temmuz 2026 - ${
                hasBulletin 
                  ? isChecked 
                    ? "Bülten Derlendi & Okundu" 
                    : "Bülten Derlendi (Okunmadı)" 
                  : "Bülten Derlenmedi"
              }`}
            >
              <span className="relative z-1">
                {dayNumber}
              </span>
              
              {/* Has bulletin and not read dot */}
              {hasBulletin && !isChecked && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-emerald-600 rounded-full" />
              )}
              
              {/* Checked/Read indicator */}
              {isChecked && (
                <button
                  type="button"
                  onClick={(e) => toggleDayChecked(e, dayNumber)}
                  className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-neutral-950 text-white rounded-full flex items-center justify-center border border-white hover:bg-red-600 transition-colors z-10"
                  title="Okunmadı olarak işaretle"
                >
                  <span className="text-[7px] font-bold leading-none">✓</span>
                </button>
              )}

              {/* Not read and has bulletin, allow clicking tiny spot to mark read */}
              {hasBulletin && !isChecked && (
                <button
                  type="button"
                  onClick={(e) => toggleDayChecked(e, dayNumber)}
                  className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-white text-neutral-400 rounded-full flex items-center justify-center border border-neutral-300 opacity-0 group-hover:opacity-100 transition-opacity hover:border-black hover:text-black z-10"
                  title="Okundu olarak işaretle"
                >
                  <span className="text-[7px] font-bold leading-none">○</span>
                </button>
              )}

              {/* Day empty but is today indicator */}
              {isToday && !hasBulletin && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-black rounded-full animate-pulse" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-neutral-150 flex flex-col gap-2 text-[9px] text-neutral-400 font-mono">
        <div className="flex justify-between items-center">
          <span>Derlenen Günler:</span>
          <span className="font-bold text-neutral-700">{bulletinDates.filter(d => d.includes(".07.2026")).length} Gün</span>
        </div>
        <div className="flex justify-between items-center">
          <span>Okuma Durumunuz:</span>
          <span className="font-bold text-neutral-700">{checkedDays.length} / {totalDays} GÜN</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2 text-[8px]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-50 border border-emerald-200 block rounded-sm"></span> Derlenmiş</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-neutral-100 border border-neutral-200 block rounded-sm"></span> Okunmuş</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 border border-dashed border-neutral-900 block rounded-sm"></span> Bugün</span>
        </div>
      </div>
    </div>
  );
}
