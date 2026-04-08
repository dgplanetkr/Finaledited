"use client";

import { SECTIONS } from "@/lib/sections";
import { SectionResult } from "@/lib/types";
import { CheckCircle, Lock } from "lucide-react";

interface BuilderSidebarProps {
  currentIndex: number;
  completedSections: Partial<Record<string, SectionResult>>;
  onSectionClick: (index: number) => void;
}

export default function BuilderSidebar({
  currentIndex,
  completedSections,
  onSectionClick,
}: BuilderSidebarProps) {
  const completedCount = Object.keys(completedSections).length;
  const progress = Math.round((completedCount / SECTIONS.length) * 100);

  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-gray-200">
        <h1 className="text-black font-bold text-sm tracking-tight leading-tight">
          사업계획서 빌더
        </h1>
        <p className="text-gray-400 text-xs mt-1">디지플래닛 PSMT 방식</p>

        {/* Progress */}
        <div className="mt-5">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-500 text-xs">전체 진행률</span>
            <span className="text-black text-xs font-bold">{progress}%</span>
          </div>
          <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-black rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-400 text-xs mt-1.5">
            {completedCount}/{SECTIONS.length} 섹션 완료
          </p>
        </div>
      </div>

      {/* Section list */}
      <div className="flex-1 overflow-y-auto py-1">
        {SECTIONS.map((section, index) => {
          const isCompleted = !!completedSections[section.key];
          const isCurrent = index === currentIndex;
          const isAccessible = index <= completedCount || isCompleted;

          return (
            <button
              key={section.key}
              onClick={() => isAccessible && onSectionClick(index)}
              disabled={!isAccessible}
              className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-all
                ${isCurrent ? "bg-gray-50 border-r-2 border-black" : "hover:bg-gray-50/50"}
                ${!isAccessible ? "opacity-30 cursor-not-allowed" : "cursor-pointer"}
              `}
            >
              {/* Number + Status */}
              <div className="mt-0.5 shrink-0 w-5 h-5 flex items-center justify-center">
                {isCompleted ? (
                  <CheckCircle size={16} className="text-black" />
                ) : isCurrent ? (
                  <div className="w-4 h-4 rounded-full border-2 border-black bg-black/5" />
                ) : (
                  <Lock size={13} className="text-gray-300" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-xs font-medium truncate ${
                      isCurrent ? "text-black" : isCompleted ? "text-gray-700" : "text-gray-400"
                    }`}
                  >
                    {section.title}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 truncate pl-0.5">
                  {section.description.slice(0, 30)}...
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom */}
      <div className="p-4 border-t border-gray-200">
        {completedCount === SECTIONS.length && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-center">
            <p className="text-black text-xs font-bold">🎉 모든 섹션 완료!</p>
            <p className="text-gray-400 text-xs mt-0.5">사업계획서를 생성하세요</p>
          </div>
        )}
      </div>
    </aside>
  );
}
