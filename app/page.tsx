"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText, ChevronRight, Star, CheckCircle, ArrowRight,
  Sparkles, Target, TrendingUp, Clock, Users, Zap, Quote,
} from "lucide-react";

const reviews = [
  { name: "김민수", role: "예비창업자 · 건강기능식품", rating: 5, text: "처음 사업계획서를 써보는데 어디서부터 시작해야 할지 막막했어요. 섹션별로 질문에 답만 하면 되니까 정말 편했습니다. 예비창업패키지 합격했어요!" },
  { name: "이지은", role: "초기창업자 · 펫케어 서비스", rating: 5, text: "심사위원 관점에서 어떻게 써야 하는지 가이드가 상세해서 좋았어요. 특히 시장규모 추산 방법이 큰 도움이 됐습니다." },
  { name: "박준혁", role: "예비창업자 · EdTech", rating: 5, text: "PSMT 구조로 논리적으로 정리되니까 PT발표 때도 자신감이 생겼어요. 청년창업사관학교 최종 합격!" },
  { name: "최유진", role: "초기창업자 · 화장품", rating: 4, text: "기존에 쓴 계획서가 정성적이었는데, 이 도구로 수치 기반으로 다시 쓰니까 확실히 설득력이 달라졌어요." },
  { name: "정승호", role: "예비창업자 · SaaS", rating: 5, text: "비즈니스 모델 도식화랑 차별성 비교표가 자동으로 만들어지는 게 신세계였습니다. 시간을 엄청 아꼈어요." },
  { name: "한소영", role: "초기창업자 · F&B", rating: 5, text: "로컬크리에이터 지원사업 준비했는데 마케팅 전략 섹션에서 전환율 계산까지 해주니까 완성도가 높아졌어요." },
  { name: "오태민", role: "예비창업자 · 물류 플랫폼", rating: 4, text: "개발배경 쓸 때 문제 정의를 어떻게 해야 하는지 예시가 명확해서 방향을 잡기 쉬웠습니다." },
  { name: "서지영", role: "초기창업자 · 패션", rating: 5, text: "3일 걸리던 사업계획서를 반나절 만에 초안 완성했어요. AI가 초안 만들어주고 내가 수정하는 방식이 효율적이에요." },
  { name: "강동현", role: "예비창업자 · 헬스케어", rating: 5, text: "팀 구성 섹션에서 마케팅·영업 역량도 보여줘야 한다는 걸 처음 알았어요. 이런 노하우가 계획서 곳곳에 녹아있습니다." },
  { name: "윤하나", role: "초기창업자 · 콘텐츠", rating: 5, text: "사업화 준비정도를 %로 보여주는 방식이 심사위원한테 확실히 임팩트 있었대요. 창업중심대학 선정됐습니다!" },
];

const steps = [
  { num: "01", title: "섹션별 질문에 답변", desc: "11개 섹션의 핵심 질문에 답변하세요. 각 질문마다 디지플래닛 방식의 상세한 작성 가이드를 제공합니다.", icon: FileText },
  { num: "02", title: "AI가 초안 생성", desc: "답변을 기반으로 AI가 심사위원 관점에 최적화된 사업계획서 초안을 자동 작성합니다.", icon: Sparkles },
  { num: "03", title: "검토 및 수정", desc: "생성된 초안을 확인하고 수정하세요. 마음에 들지 않으면 다시 생성할 수 있습니다.", icon: Target },
  { num: "04", title: "최종 사업계획서 통합", desc: "모든 섹션 완료 후 PSMT 구조로 통합된 완성 사업계획서를 다운로드하세요.", icon: TrendingUp },
];

export default function LandingPage() {
  const [visibleReviews, setVisibleReviews] = useState(6);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-16 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="anim-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-500 mb-8">
              <Zap size={12} className="text-black" />
              디지플래닛 PSMT 방식 · AI 기반
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] mb-6 anim-fade-up-1">
            창업 지원사업<br />
            <span className="relative inline-block">
              사업계획서
              <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 300 10" fill="none">
                <path d="M2 7C60 2 240 2 298 7" stroke="#000" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            , AI로 완성하세요
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed anim-fade-up-2">
            심사위원이 5~7분 안에 읽는 사업계획서.<br className="hidden sm:block" />
            수치 기반 논리적 기승전결로 합격률을 높이세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 anim-fade-up-3">
            <Link
              href="/builder"
              className="group flex items-center gap-2 bg-black text-white font-bold text-base px-8 py-4 rounded-full
                hover:bg-gray-800 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              사업계획서 작성 시작
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#how-it-works" className="flex items-center gap-1 text-gray-500 hover:text-black text-sm font-medium transition-colors">
              사용 방법 보기 <ChevronRight size={16} />
            </a>
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400 anim-fade-up-4">
            <span className="flex items-center gap-2"><CheckCircle size={15} /> PSMT 구조 자동 적용</span>
            <span className="flex items-center gap-2"><CheckCircle size={15} /> 11개 섹션 완벽 커버</span>
            <span className="flex items-center gap-2"><CheckCircle size={15} /> 수치 기반 설득력</span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-gray-50/80">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">4단계로 완성하는 사업계획서</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {steps.map((s) => (
              <div key={s.num} className="bg-white border border-gray-200 rounded-2xl p-7 hover:border-gray-300 hover:shadow-lg transition-all group">
                <div className="flex items-start gap-5">
                  <span className="text-3xl font-black text-gray-200 group-hover:text-black transition-colors shrink-0">{s.num}</span>
                  <div>
                    <div className="w-10 h-10 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center mb-4 group-hover:bg-black group-hover:border-black transition-all">
                      <s.icon size={18} className="text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-base font-bold mb-2">{s.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">Why us</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">왜 이 도구를 써야 하나요?</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-10">
            {[
              { icon: Clock, title: "3일 → 반나절", desc: "질문에 답변하면 AI가 초안을 생성합니다. 수정만 하면 완성." },
              { icon: Target, title: "심사위원 관점 최적화", desc: "5~7분 안에 읽히는 구조. 소제목, 수치, 비교도표 자동 적용." },
              { icon: Users, title: "디지플래닛 노하우", desc: "수백 건의 심사·코칭 경험이 담긴 PSMT 작성법 기반." },
            ].map((f) => (
              <div key={f.title} className="text-center group">
                <div className="w-14 h-14 mx-auto bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-black group-hover:border-black transition-all duration-300">
                  <f.icon size={22} className="text-gray-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 px-6 bg-gray-50/80">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">Reviews</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">사용자 후기</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.slice(0, visibleReviews).map((r, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={13} className={j < r.rating ? "text-black fill-black" : "text-gray-200 fill-gray-200"} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">
                  <Quote size={12} className="inline text-gray-300 mr-1 -mt-0.5" />{r.text}
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-bold">{r.name}</p>
                  <p className="text-xs text-gray-400">{r.role}</p>
                </div>
              </div>
            ))}
          </div>
          {visibleReviews < reviews.length && (
            <div className="text-center mt-8">
              <button onClick={() => setVisibleReviews(reviews.length)} className="text-sm text-gray-500 hover:text-black font-medium transition-colors">
                후기 더보기 ({reviews.length - visibleReviews}개) →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">지금 바로 시작하세요</h2>
          <p className="text-gray-400 text-base mb-10 leading-relaxed">
            합격하는 사업계획서의 차이는 구조와 수치입니다.<br />
            디지플래닛 PSMT 방식으로 경쟁력을 만드세요.
          </p>
          <Link
            href="/builder"
            className="group inline-flex items-center gap-2 bg-white text-black font-bold text-base px-8 py-4 rounded-full hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            사업계획서 작성하기
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
