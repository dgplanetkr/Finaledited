"use client";

import { useState } from "react";
import { Section } from "@/lib/sections";
import { SectionAnswers } from "@/lib/types";
import { Sparkles, ChevronRight, BookOpen, ChevronDown, ChevronUp } from "lucide-react";

interface SectionFormProps {
  section: Section;
  initialAnswers?: SectionAnswers;
  onSubmit: (answers: SectionAnswers) => void;
  isGenerating: boolean;
}

export default function SectionForm({
  section,
  initialAnswers = {},
  onSubmit,
  isGenerating,
}: SectionFormProps) {
  const [answers, setAnswers] = useState<SectionAnswers>(initialAnswers);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showGuide, setShowGuide] = useState(true);

  const handleChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};
    section.questions.forEach((q) => {
      if (!answers[q.id] || answers[q.id].trim() === "") {
        newErrors[q.id] = "이 항목을 입력해주세요";
      }
    });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(answers);
  };

  const allFilled = section.questions.every(
    (q) => answers[q.id] && answers[q.id].trim()
  );

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50">
      <div className="max-w-2xl mx-auto px-8 py-10 anim-slide-in">
        {/* Section header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">{section.icon}</span>
            <div>
              <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded mb-1 inline-block">
                {section.tag === "P" ? "Problem · 문제 정의" : section.tag === "S" ? "Solution · 솔루션" : section.tag === "M" ? "Market · 시장/마케팅" : "Team · 팀"}
              </span>
              <h2 className="text-2xl font-black text-black tracking-tight">{section.title}</h2>
            </div>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed ml-12">
            {section.description}
          </p>
        </div>

        {/* Writing guide - collapsible */}
        <div className="mb-8 bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="w-full flex items-center gap-3 p-5 text-left hover:bg-gray-50/50 transition-colors"
          >
            <div className="w-8 h-8 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center shrink-0">
              <BookOpen size={15} className="text-gray-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-black">작성 가이드</p>
              <p className="text-xs text-gray-400">디지플래닛 방식의 상세 작성 팁을 확인하세요</p>
            </div>
            {showGuide ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
          </button>

          {showGuide && (
            <div className="px-5 pb-5 border-t border-gray-100">
              <div className="mt-4 text-sm text-gray-600 leading-relaxed space-y-3">
                {section.writingGuide ? (
                  section.writingGuide.map((tip, i) => (
                    <div key={i} className="flex gap-2.5">
                      <span className="text-gray-300 font-bold text-xs mt-0.5 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p>{tip}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400">구체적인 수치와 근거를 포함할수록 높은 평가를 받습니다.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {section.questions.map((question, idx) => (
            <div key={question.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <label className="block mb-3">
                <span className="text-gray-800 text-sm font-semibold flex items-center gap-2">
                  <span className="text-xs text-gray-300 font-bold">{idx + 1}.</span>
                  {question.label}
                </span>
                {question.hint && (
                  <span className="block text-xs text-gray-400 mt-1 ml-4">
                    💡 {question.hint}
                  </span>
                )}
              </label>

              {question.type === "textarea" ? (
                <textarea
                  value={answers[question.id] || ""}
                  onChange={(e) => handleChange(question.id, e.target.value)}
                  placeholder={question.placeholder}
                  rows={4}
                  className={`w-full bg-gray-50 border rounded-xl px-4 py-3 text-gray-800 text-sm
                    placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400
                    transition-all resize-none leading-relaxed
                    ${errors[question.id] ? "border-red-300 bg-red-50/30" : "border-gray-200"}`}
                />
              ) : (
                <input
                  type={question.type}
                  value={answers[question.id] || ""}
                  onChange={(e) => handleChange(question.id, e.target.value)}
                  placeholder={question.placeholder}
                  className={`w-full bg-gray-50 border rounded-xl px-4 py-3 text-gray-800 text-sm
                    placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400
                    transition-all
                    ${errors[question.id] ? "border-red-300 bg-red-50/30" : "border-gray-200"}`}
                />
              )}

              {errors[question.id] && (
                <p className="text-red-500 text-xs mt-1.5 ml-1">
                  ⚠ {errors[question.id]}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Submit */}
        <div className="mt-10">
          <button
            onClick={handleSubmit}
            disabled={isGenerating}
            className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-full font-bold
              text-sm transition-all duration-300
              ${
                isGenerating
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : allFilled
                  ? "bg-black hover:bg-gray-800 text-white shadow-lg shadow-black/10 hover:-translate-y-0.5"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-500 rounded-full animate-spin" />
                AI가 내용을 생성하고 있습니다...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                AI로 사업계획서 내용 생성하기
                <ChevronRight size={16} />
              </>
            )}
          </button>
          {!allFilled && !isGenerating && (
            <p className="text-center text-gray-400 text-xs mt-3">
              모든 항목을 입력하면 AI 생성이 활성화됩니다
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
