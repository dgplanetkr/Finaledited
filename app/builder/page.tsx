"use client";

import { useState, useCallback } from "react";
import { SECTIONS } from "@/lib/sections";
import { BizPlanState, SectionAnswers, SectionResult } from "@/lib/types";
import BuilderSidebar from "@/components/wizard/BuilderSidebar";
import SectionForm from "@/components/wizard/SectionForm";
import ResultPreview from "@/components/wizard/ResultPreview";
import FinalReport from "@/components/wizard/FinalReport";

type ViewState = "form" | "result" | "final";

export default function BuilderPage() {
  const [state, setState] = useState<BizPlanState>({
    currentSectionIndex: 0,
    sections: {},
    isGenerating: false,
    projectName: "",
  });
  const [viewState, setViewState] = useState<ViewState>("form");
  const [finalReport, setFinalReport] = useState<string>("");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [apiError, setApiError] = useState<string>("");

  const currentSection = SECTIONS[state.currentSectionIndex];
  const currentResult = state.sections[currentSection?.key as keyof typeof state.sections];

  const handleFormSubmit = useCallback(
    async (answers: SectionAnswers) => {
      setState((prev) => ({ ...prev, isGenerating: true }));
      setApiError("");
      try {
        const userContent = currentSection.questions
          .map((q) => `${q.label}:\n${answers[q.id]}`)
          .join("\n\n");
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemPrompt: currentSection.systemPrompt,
            userContent,
          }),
        });
        const data = await res.json();

        if (!res.ok) {
          setApiError(data.error || "오류가 발생했습니다.");
          setState((prev) => ({ ...prev, isGenerating: false }));
          return;
        }

        if (data.result) {
          const result: SectionResult = {
            sectionKey: currentSection.key,
            answers,
            generatedContent: data.result,
            isComplete: true,
          };
          setState((prev) => ({
            ...prev,
            isGenerating: false,
            sections: { ...prev.sections, [currentSection.key]: result },
          }));
          setViewState("result");
        }
      } catch (err) {
        console.error(err);
        setApiError("네트워크 오류가 발생했습니다. 다시 시도해주세요.");
        setState((prev) => ({ ...prev, isGenerating: false }));
      }
    },
    [currentSection]
  );

  const handleNextSection = useCallback(() => {
    const nextIndex = state.currentSectionIndex + 1;
    if (nextIndex >= SECTIONS.length) {
      setShowFinal(true);
      setViewState("final");
    } else {
      setState((prev) => ({ ...prev, currentSectionIndex: nextIndex }));
      setViewState("form");
    }
  }, [state.currentSectionIndex]);

  const handleSectionClick = useCallback(
    (index: number) => {
      setState((prev) => {
        const section = SECTIONS[index];
        const existingResult = prev.sections[section.key as keyof typeof prev.sections];
        setViewState(existingResult ? "result" : "form");
        setShowFinal(false);
        return { ...prev, currentSectionIndex: index };
      });
    },
    []
  );

  const handleGenerateFinalReport = async () => {
    setIsGeneratingReport(true);
    setApiError("");
    const sectionsData = Object.entries(state.sections).reduce(
      (acc, [key, value]) => {
        const section = SECTIONS.find((s) => s.key === key);
        return {
          ...acc,
          [key]: {
            sectionTitle: section?.title || key,
            generatedContent: (value as SectionResult).generatedContent,
          },
        };
      },
      {}
    );
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections: sectionsData, projectName: state.projectName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || "오류가 발생했습니다.");
      } else if (data.result) {
        setFinalReport(data.result);
      }
    } catch (err) {
      console.error(err);
      setApiError("네트워크 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handleRestart = () => {
    setState({ currentSectionIndex: 0, sections: {}, isGenerating: false, projectName: "" });
    setViewState("form");
    setFinalReport("");
    setShowFinal(false);
    setApiError("");
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <BuilderSidebar
        currentIndex={state.currentSectionIndex}
        completedSections={state.sections}
        onSectionClick={handleSectionClick}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="h-14 border-b border-gray-200 flex items-center px-8 gap-4 shrink-0 bg-white">
          {!showFinal ? (
            <>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>섹션</span>
                <span className="text-black font-bold">{state.currentSectionIndex + 1}</span>
                <span>/</span>
                <span>{SECTIONS.length}</span>
              </div>
              <div className="h-4 w-px bg-gray-200" />
              <h2 className="text-gray-700 text-sm font-medium">{currentSection?.title}</h2>
              <div className="ml-auto">
                <input
                  type="text"
                  value={state.projectName || ""}
                  onChange={(e) => setState((prev) => ({ ...prev, projectName: e.target.value }))}
                  placeholder="프로젝트명 (선택)"
                  className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700
                    text-xs placeholder:text-gray-400 focus:outline-none focus:border-gray-400"
                />
              </div>
            </>
          ) : (
            <div className="flex items-center w-full">
              <span className="text-black font-bold text-sm">📄 최종 사업계획서</span>
            </div>
          )}
        </div>

        {/* Error */}
        {apiError && (
          <div className="mx-8 mt-4 flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
            <span className="text-red-600 text-sm flex-1">{apiError}</span>
            <button onClick={() => setApiError("")} className="text-red-300 hover:text-red-500 text-xs">✕</button>
          </div>
        )}

        {showFinal ? (
          <FinalReport
            reportContent={finalReport}
            projectName={state.projectName || "사업계획서"}
            isGenerating={isGeneratingReport}
            onGenerate={handleGenerateFinalReport}
            onRestart={handleRestart}
          />
        ) : viewState === "result" && currentResult ? (
          <ResultPreview
            sectionTitle={currentSection.title}
            generatedContent={(currentResult as SectionResult).generatedContent}
            onEdit={() => setViewState("form")}
            onNext={handleNextSection}
            isLastSection={state.currentSectionIndex === SECTIONS.length - 1}
          />
        ) : (
          <SectionForm
            key={currentSection?.key}
            section={currentSection}
            initialAnswers={(currentResult as SectionResult)?.answers}
            onSubmit={handleFormSubmit}
            isGenerating={state.isGenerating}
          />
        )}
      </main>
    </div>
  );
}
