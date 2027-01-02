import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Palette,
  Type,
  LayoutGrid,
  Accessibility,
  MousePointerClick,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import {
  A11Y_CHECKLIST,
  BREAKPOINT_RULES,
  DESIGN_PRINCIPLES,
  DESIGN_REFERENCES,
  SURFACE_TOKENS,
  TYPOGRAPHY_SAMPLES,
} from '../data/designSystem';

export function DesignSystemPage() {
  const [demoClicks, setDemoClicks] = useState(0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
          Design Interface Guidelines · DIG v1.0
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl dark:text-stone-50">
          Dreamik Studio 디자인 인터페이스 가이드라인
        </h1>
        <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-stone-300">
          Apple HIG, Google Material Design 3, Microsoft UI 가이드라인의 검증된 원칙을 결합하여{' '}
          <strong className="text-stone-900 dark:text-stone-100">
            Dreamik Studio 통합 포털과 모든 웹·PWA·Android 앱이 공유하는 일관된 인터페이스 표준
          </strong>
          을 정의하고 이 사이트에 직접 적용했습니다.
        </p>
      </div>

      {/* Reference Sources */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {DESIGN_REFERENCES.map((ref) => (
          <a
            key={ref.short}
            href={ref.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition hover:border-stone-400 active:scale-[0.99] dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-600"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-bold text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                  {ref.short}
                </span>
                <ExternalLink
                  className="h-4 w-4 text-stone-400 transition group-hover:text-stone-700 dark:group-hover:text-stone-200"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mt-3 text-sm font-bold text-stone-950 dark:text-stone-50">
                {ref.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {ref.focus}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* 1. Five Core Principles */}
      <section className="mt-14">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-stone-900 dark:text-stone-100" />
          <h2 className="text-2xl font-extrabold tracking-tight text-stone-950 dark:text-stone-50">
            5대 통합 인터페이스 원칙
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DESIGN_PRINCIPLES.map((p) => (
            <article
              key={p.number}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold text-stone-400 dark:text-stone-500">
                    PRINCIPLE {p.number}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {p.sources.map((src) => (
                      <span
                        key={src}
                        className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="mt-3 text-lg font-bold text-stone-950 dark:text-stone-50">
                  {p.title}
                </h3>
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {p.english}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {p.summary}
                </p>
              </div>
              <p className="mt-4 rounded-xl bg-stone-50 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-stone-700 dark:bg-stone-950/70 dark:text-stone-300">
                <strong className="text-stone-900 dark:text-stone-100">코드 적용:</strong>{' '}
                {p.enforcement}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Live Semantic Tokens & Status Colors */}
      <section className="mt-14 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-stone-900 dark:text-stone-100" />
            <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
              시맨틱 컬러 · 표면 계층 토큰 (실시간 테마 연동)
            </h2>
          </div>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            우측 상단 다크모드 토글을 누르면 아래 토큰이 즉시 전환됩니다.
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SURFACE_TOKENS.map((token) => (
            <div
              key={token.cssVar}
              className="flex items-center gap-4 rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-950/50"
            >
              <div
                className="h-12 w-12 shrink-0 rounded-xl border border-stone-300/80 shadow-2xs dark:border-stone-700"
                style={{ backgroundColor: `var(${token.cssVar})` }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-stone-950 dark:text-stone-50">{token.name}</p>
                <p className="truncate font-mono text-[11px] text-stone-500 dark:text-stone-400">
                  {token.cssVar}
                </p>
                <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                  L {token.lightHex} · D {token.darkHex}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-stone-100 pt-5 dark:border-stone-800">
          <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
            Semantic Status Badges (Light / Dark 양쪽 대비 검증)
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              Success · 운영 중 (Live)
            </span>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-950/50 dark:text-amber-300">
              Warning · 개발 중 / 주의
            </span>
            <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
              Danger · 삭제 / 차단
            </span>
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
              Info · 안내 / 업데이트
            </span>
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
              Accent · BYOS 완전 무료
            </span>
          </div>
        </div>
      </section>

      {/* 3. Typography & Interactive Controls */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center gap-2.5">
            <Type className="h-5 w-5 text-stone-900 dark:text-stone-100" />
            <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
              타이포그래피 & 한글 가독성 스케일
            </h2>
          </div>
          <div className="mt-5 space-y-5 divide-y divide-stone-100 dark:divide-stone-800">
            {TYPOGRAPHY_SAMPLES.map((item) => (
              <div key={item.role} className="pt-4 first:pt-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-stone-800 dark:text-stone-200">
                    {item.role}
                  </span>
                  <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                    {item.spec}
                  </span>
                </div>
                <p className={`mt-2 text-stone-950 dark:text-stone-50 ${item.className}`}>
                  {item.sample}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-stone-800 dark:bg-stone-900">
          <div>
            <div className="flex items-center gap-2.5">
              <MousePointerClick className="h-5 w-5 text-stone-900 dark:text-stone-100" />
              <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
                컨트롤 위계 & 44px 터치 규격
              </h2>
            </div>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              키보드 <kbd className="rounded border border-stone-300 px-1.5 py-0.5 font-mono text-xs dark:border-stone-700">Tab</kbd>으로 포커스 링을, 클릭으로 눌림 피드백과 최소 44px 터치 영역을 직접 확인해 보세요.
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setDemoClicks((c) => c + 1)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
              >
                Primary CTA (핵심 행동 · 1개)
                {demoClicks > 0 && (
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs dark:bg-stone-900/20">
                    {demoClicks}회 클릭
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setDemoClicks(0)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:border-stone-400 hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
              >
                Secondary Button (보조 행동 · 카운트 초기화)
              </button>
              <button
                type="button"
                disabled
                className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-xl bg-stone-100 px-5 py-2.5 text-sm font-semibold text-stone-500 opacity-60 dark:bg-stone-800 dark:text-stone-400"
              >
                Disabled State (비활성 · 중복 클릭 차단)
              </button>
            </div>
          </div>

          <p className="mt-6 rounded-xl bg-stone-50 p-3.5 text-xs leading-relaxed text-stone-600 dark:bg-stone-950/70 dark:text-stone-400">
            <strong className="text-stone-900 dark:text-stone-100">모션 배려:</strong> OS 설정에서
            &quot;동작 줄이기&quot;를 켜면 모든 이동·확대·전환 애니메이션이 자동으로 꺼집니다.
          </p>
        </section>
      </div>

      {/* 4. Adaptive Breakpoints */}
      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-center gap-2.5">
          <LayoutGrid className="h-5 w-5 text-stone-900 dark:text-stone-100" />
          <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
            적응형 브레이크포인트 & 모바일 WebView 규칙
          </h2>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-xs text-stone-500 uppercase dark:border-stone-800 dark:text-stone-400">
                <th className="py-3 pr-4 font-semibold">구간 (M3 Window Class)</th>
                <th className="py-3 pr-4 font-semibold">화면 폭</th>
                <th className="py-3 pr-4 font-semibold">그리드</th>
                <th className="py-3 pr-4 font-semibold">내비게이션</th>
                <th className="py-3 font-semibold">핵심 기준</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {BREAKPOINT_RULES.map((bp) => (
                <tr key={bp.tier}>
                  <td className="py-3.5 pr-4 font-bold text-stone-900 dark:text-stone-100">
                    {bp.tier}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-stone-600 dark:text-stone-300">
                    {bp.range}
                  </td>
                  <td className="py-3.5 pr-4 text-stone-700 dark:text-stone-300">{bp.columns}</td>
                  <td className="py-3.5 pr-4 text-stone-600 dark:text-stone-400">
                    {bp.navigation}
                  </td>
                  <td className="py-3.5 text-xs text-stone-600 dark:text-stone-400">{bp.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Accessibility Checklist */}
      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Accessibility className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
              접근성 · 안전성 적용 현황 (dreamik.dev 실반영)
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            전 운영 서비스 5종 (포털 + 4개 앱) 적용 완료
          </span>
        </div>

        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {A11Y_CHECKLIST.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-stone-100 bg-stone-50/70 p-3.5 text-sm text-stone-700 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-5 dark:border-stone-800">
          <Link
            to="/apps"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
          >
            적용된 운영 앱 둘러보기
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/stack"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            기술 스택 상세 보기
          </Link>
        </div>
      </section>
    </div>
  );
}
