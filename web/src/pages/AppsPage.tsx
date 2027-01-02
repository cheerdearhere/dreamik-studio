import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Hammer,
  Lightbulb,
  BookOpen,
  Shield,
  FileText,
  HelpCircle,
} from 'lucide-react';
import {
  COMMON_FAQS,
  DEVELOPING_PROJECTS,
  LIVE_PROJECTS,
  PLANNED_PROJECTS,
  UPCOMING_FEATURED_PROJECTS,
} from '../data/projects';

export function AppsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            Apps & Documentation
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl dark:text-stone-50">
            운영 중인 앱 · 사용 가이드
          </h1>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-300">
            실서버에서 운영 중인 4개 서비스의 상세 소개, 스크린샷, 사용 설명서, 라이센스 정책 및
            FAQ를 한곳에서 확인할 수 있습니다.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/privacy"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            <Shield className="h-3.5 w-3.5" />
            개인정보처리방침
          </Link>
          <Link
            to="/terms"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            <FileText className="h-3.5 w-3.5" />
            서비스 이용약관
          </Link>
        </div>
      </div>

      {/* Live 4 Apps */}
      <div className="mt-10 space-y-6">
        {LIVE_PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs transition hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700"
          >
            <div className="grid md:grid-cols-12">
              <Link
                to={`/apps/${project.slug}`}
                className="flex items-center justify-center border-b border-stone-100 bg-stone-100/70 p-6 md:col-span-5 md:border-r md:border-b-0 dark:border-stone-800 dark:bg-stone-950/60"
              >
                <img
                  src={project.screenshots[0]?.src}
                  alt={`${project.name} 대표 화면`}
                  loading="lazy"
                  className="max-h-72 w-auto max-w-full rounded-xl border border-stone-200 object-contain shadow-sm dark:border-stone-700"
                />
              </Link>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      운영 중
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${project.badgeBg} ${project.badgeText}`}
                    >
                      {project.pricingLabel}
                    </span>
                    <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                      {project.category}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-stone-700 dark:text-stone-300">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                    {project.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400 dark:bg-stone-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-100 pt-5 dark:border-stone-800">
                  <Link
                    to={`/apps/${project.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] sm:text-sm dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
                  >
                    상세 · 사용 가이드 ({project.screenshots.length}장)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-50 sm:text-sm dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    웹 바로 열기
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  {project.notionGuideUrl && (
                    <a
                      href={project.notionGuideUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      노션 매뉴얼
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Merged Docs Section: License Policy + FAQ + Legal */}
      <section
        id="guides"
        className="mt-14 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-5 dark:border-stone-800">
          <div>
            <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
              Policy · License · FAQ
            </p>
            <h2 className="mt-1 text-xl font-bold text-stone-950 dark:text-stone-50">
              이용 요금 · 라이센스 정책 & 자주 묻는 질문
            </h2>
          </div>
          <Link
            to="/license-check"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
          >
            라이센스 상태 조회
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* License Summary Grid */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-5 dark:border-stone-800 dark:bg-stone-950/60">
            <h3 className="text-sm font-bold text-stone-950 dark:text-stone-50">
              완전 무료 · 공개 데모 서비스
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
              <li>
                <strong>Couple Hub</strong>: 완전 무료 (모든 기능 제한 없음)
              </li>
              <li>
                <strong>그림일기 (Grim-Ilgi)</strong>: 완전 무료 (사용자 본인 Google Drive 저장)
              </li>
              <li>
                <strong>ZENCLUB v1</strong>: 공개 포트폴리오 데모 (일반 회원·관리자 원클릭 체험)
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-5 dark:border-stone-800 dark:bg-stone-950/60">
            <h3 className="text-sm font-bold text-stone-950 dark:text-stone-50">
              조직 · 공동체용 라이센스 (준비 중)
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
              <li>
                <strong>Disciple</strong>: 신규 60일 무료 체험 후 교회 또는 부서 단위 월·년 연장
              </li>
              <li>
                <strong>미자립교회 영구 지원</strong>: 심사 후 영구 무료 라이센스 발급 지원
              </li>
              <li>
                <strong>데이터 보호 유예</strong>: 만료 시에도 기존 기록을 열람·백업할 수 있는 읽기
                전용 유예 제공
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div id="faq" className="mt-8">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-stone-900 dark:text-stone-100" />
            <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
              자주 묻는 질문 (FAQ)
            </h3>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {COMMON_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-stone-200/90 bg-white p-4 dark:border-stone-800 dark:bg-stone-950/50"
              >
                <p className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Q. {faq.question}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-stone-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Links Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950/70">
          <p className="text-xs font-medium text-stone-600 sm:text-sm dark:text-stone-300">
            Google OAuth · 스토어 심사 기준의 공개 개인정보처리방침과 서비스 이용약관을 확인하실 수
            있습니다.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/privacy"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 ring-1 ring-stone-300 hover:bg-stone-100 dark:bg-stone-900 dark:text-stone-100 dark:ring-stone-700 dark:hover:bg-stone-800"
            >
              <Shield className="h-3.5 w-3.5" />
              개인정보처리방침 보기
            </Link>
            <Link
              to="/terms"
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
            >
              <FileText className="h-3.5 w-3.5" />
              서비스 이용약관 보기
            </Link>
          </div>
        </div>
      </section>

      {/* Pre-Release Featured Showcase */}
      <section className="mt-10 rounded-2xl border border-amber-200/80 bg-white p-6 sm:p-8 dark:border-amber-900/60 dark:bg-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-amber-400">
              Pre-Release Showcase
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
              출시 임박 프로젝트 프리뷰
            </h2>
          </div>
          <Link
            to="/license-check"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            라이센스 상태 조회
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 space-y-4">
          {UPCOMING_FEATURED_PROJECTS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-amber-200/70 bg-amber-50/40 p-5 sm:p-6 dark:border-amber-900/50 dark:bg-amber-950/20"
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
      </section>

      {/* Developing & Planned — Name Only */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-amber-200/80 bg-white p-6 dark:border-amber-900/50 dark:bg-stone-900">
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-lg font-bold text-stone-950 dark:text-stone-50">
              개발 중 ({DEVELOPING_PROJECTS.length})
            </h2>
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            정식 출시 전 내부 개발 및 검증이 진행 중인 프로젝트입니다.
          </p>
          <ul className="mt-4 space-y-2">
            {DEVELOPING_PROJECTS.filter(
              (p) => !UPCOMING_FEATURED_PROJECTS.some((u) => u.id === p.id)
            ).map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm font-semibold text-stone-800 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-200"
              >
                <span>{item.name}</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  개발 중
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-stone-500 dark:text-stone-400" />
            <h2 className="text-lg font-bold text-stone-950 dark:text-stone-50">
              기획 중 ({PLANNED_PROJECTS.length})
            </h2>
          </div>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            차기 출시를 위해 아이디어를 구체화하고 있는 프로젝트입니다.
          </p>
          <ul className="mt-4 space-y-2">
            {PLANNED_PROJECTS.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-300"
              >
                <span>{item.name}</span>
                <span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                  기획 중
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
