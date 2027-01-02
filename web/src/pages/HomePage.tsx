import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Layers,
  FileText,
  Compass,
  CheckCircle2,
  Hammer,
  Lightbulb,
} from 'lucide-react';
import {
  DEVELOPING_PROJECTS,
  LIVE_PROJECTS,
  PLANNED_PROJECTS,
  UPCOMING_FEATURED_PROJECTS,
} from '../data/projects';
import { siteConfig } from '../data/siteConfig';

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="studio-grid-bg border-b border-stone-200/80 dark:border-stone-800">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-300/90 bg-white px-3.5 py-1 text-xs font-semibold text-stone-700 shadow-2xs dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>운영 중 {LIVE_PROJECTS.length}개 서비스 · by {siteConfig.creatorHandle}</span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-5xl sm:leading-[1.15] dark:text-stone-50">
              {siteConfig.brandName}
              <span className="mt-2 block text-stone-600 dark:text-stone-400">
                실제로 쓰이고 자라는 웹·앱 서비스 허브
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
              {siteConfig.subTagline}
              <br />
              운영 중인 앱의 공식 소개와 사용 가이드, 설치·접근 방법, 기술 스택 및 약관을 한곳에서
              투명하게 확인하실 수 있습니다.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/apps"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
              >
                앱 소개 · 사용 가이드
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/access"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-400 hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
              >
                <Compass className="h-4 w-4" />
                웹 · 앱 접근 방법
              </Link>
              <Link
                to="/stack"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-200 bg-stone-100/80 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-200/70 active:scale-[0.98] dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                <Layers className="h-4 w-4" />
                기술 스택 상세
              </Link>
            </div>
          </div>

          {/* Key Metric Strip */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                운영 중 (Live)
              </p>
              <p className="mt-1 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
                {LIVE_PROJECTS.length}종
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">실서버 가동 · 즉시 이용</p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900">
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">개발 중</p>
              <p className="mt-1 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
                {DEVELOPING_PROJECTS.length}종
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">고도화 및 배포 준비</p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900">
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">기획 아이디어</p>
              <p className="mt-1 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
                {PLANNED_PROJECTS.length}종
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">차기 로드맵 대기</p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900">
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">핵심 스택</p>
              <p className="mt-1 text-lg font-extrabold text-stone-950 sm:text-xl dark:text-stone-50">
                Spring · React
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                Kotlin/Java 21 + PWA/Android
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Services Showcase */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
              Live Services
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
              지금 바로 사용할 수 있는 4개 서비스
            </h2>
          </div>
          <Link
            to="/apps"
            className="inline-flex items-center gap-1 text-sm font-semibold text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
          >
            전체 앱 · 가이드 보기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {LIVE_PROJECTS.map((project) => {
            const cover = project.screenshots[0];
            return (
              <article
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700"
              >
                <Link
                  to={`/apps/${project.slug}`}
                  className="relative flex h-56 items-center justify-center overflow-hidden border-b border-stone-100 bg-stone-100/80 p-4 dark:border-stone-800 dark:bg-stone-950/60"
                >
                  {cover && (
                    <img
                      src={cover.src}
                      alt={`${project.name} 미리보기`}
                      loading="lazy"
                      className="h-full w-auto max-w-full rounded-lg border border-stone-200/80 object-contain shadow-sm transition duration-300 group-hover:scale-[1.02] dark:border-stone-700"
                    />
                  )}
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-2xs dark:bg-stone-900/95 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    운영 중
                  </span>
                  <span
                    className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${project.badgeBg} ${project.badgeText}`}
                  >
                    {project.pricingLabel}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                    {project.category}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-stone-950 dark:text-stone-50">
                    {project.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-stone-700 dark:text-stone-300">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      to={`/apps/${project.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
                    >
                      상세 · 사용 가이드
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                    >
                      서비스 열기
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Developing & Planned Projects — Name Only Policy */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                Roadmap
              </p>
              <h2 className="mt-1 text-xl font-bold text-stone-950 dark:text-stone-50">
                개발 중 & 기획 프로젝트
              </h2>
            </div>
            <span className="text-xs text-stone-500 dark:text-stone-400">
              출시 임박 프로젝트는 핵심 프리뷰를, 그 외 진행 중 프로젝트는 이름만 안내합니다.
            </span>
          </div>

          {/* Pre-Release Featured Showcase (Cawoon) */}
          <div className="mt-6 space-y-4">
            {UPCOMING_FEATURED_PROJECTS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-5 sm:p-6 dark:border-amber-900/60 dark:bg-amber-950/20"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
                    <Hammer className="h-3.5 w-3.5" />
                    {item.statusLabel}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-stone-700 ring-1 ring-stone-200 dark:bg-stone-900 dark:text-stone-200 dark:ring-stone-700">
                    {item.pricingLabel}
                  </span>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-extrabold text-stone-950 dark:text-stone-50">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-stone-700 dark:text-stone-300">
                  {item.subtitle}
                </p>
                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {item.summary}
                </p>

                <ul className="mt-4 grid gap-2 text-xs text-stone-700 sm:grid-cols-2 sm:text-sm dark:text-stone-300">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 ring-1 ring-amber-200/80 dark:bg-stone-900 dark:text-stone-300 dark:ring-amber-900/50"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-amber-200/70 bg-amber-50/30 p-5 dark:border-amber-900/50 dark:bg-amber-950/15">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-300">
                <Hammer className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>개발 중 · 배포 준비 ({DEVELOPING_PROJECTS.length})</span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {DEVELOPING_PROJECTS.filter(
                  (p) => !UPCOMING_FEATURED_PROJECTS.some((u) => u.id === p.id)
                ).map((item) => (
                  <li
                    key={item.id}
                    className="rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-sm font-semibold text-stone-800 dark:border-amber-900/50 dark:bg-stone-900 dark:text-stone-100"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-5 dark:border-stone-800 dark:bg-stone-950/60">
              <div className="flex items-center gap-2 text-sm font-bold text-stone-800 dark:text-stone-200">
                <Lightbulb className="h-4 w-4 text-stone-500 dark:text-stone-400" />
                <span>기획 아이디어 ({PLANNED_PROJECTS.length})</span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {PLANNED_PROJECTS.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            to="/access"
            className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-stone-400 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-600"
          >
            <Compass className="h-5 w-5 text-stone-900 dark:text-stone-100" />
            <h3 className="mt-3 text-base font-bold text-stone-950 dark:text-stone-50">
              접근 · 설치 방법
            </h3>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
              웹 접속 URL, Android 앱, iOS Safari 홈 화면 추가 방법을 기기별로 정리했습니다.
            </p>
          </Link>
          <Link
            to="/stack"
            className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-stone-400 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-600"
          >
            <Layers className="h-5 w-5 text-stone-900 dark:text-stone-100" />
            <h3 className="mt-3 text-base font-bold text-stone-950 dark:text-stone-50">
              기술 스택 상세
            </h3>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
              선정 이유, 3가지 아키텍처 패턴, 실전 트러블슈팅 사례까지 구체적으로 정리했습니다.
            </p>
          </Link>
          <Link
            to="/terms"
            className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-stone-400 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-600"
          >
            <FileText className="h-5 w-5 text-stone-900 dark:text-stone-100" />
            <h3 className="mt-3 text-base font-bold text-stone-950 dark:text-stone-50">
              서비스 이용약관 · 개인정보
            </h3>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
              전체 스튜디오 및 각 앱별 개인정보처리방침과 서비스 이용약관을 투명하게 공개합니다.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
