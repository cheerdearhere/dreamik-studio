import { Link } from 'react-router-dom';
import {
  ExternalLink,
  Globe,
  Smartphone,
  Tablet,
  ShieldCheck,
  Copy,
  Check,
  BookOpen,
} from 'lucide-react';
import { useState } from 'react';
import { LIVE_PROJECTS } from '../data/projects';

export function AccessPage() {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopy = async (slug: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
          Quick Access
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl dark:text-stone-50">
          웹 · 앱 접근 및 설치 방법
        </h1>
        <p className="mt-3 text-base text-stone-600 dark:text-stone-300">
          운영 중인 4개 서비스의 공식 접속 주소와 Android · iPhone/iPad · PC 설치 방법을 한눈에
          정리했습니다.
        </p>
      </div>

      {/* Service Access Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {LIVE_PROJECTS.map((project) => (
          <section
            key={project.slug}
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
                  {project.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${project.badgeBg} ${project.badgeText}`}
                >
                  {project.pricingLabel}
                </span>
              </div>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{project.subtitle}</p>

              {/* Official URL bar */}
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-stone-800 dark:bg-stone-950/70">
                <Globe className="h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400" />
                <code className="min-w-0 flex-1 truncate text-xs text-stone-700 dark:text-stone-300">
                  {project.liveUrl}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(project.slug, project.liveUrl)}
                  aria-label={`${project.name} 주소 복사`}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100 active:scale-[0.96] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                >
                  {copiedSlug === project.slug ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      복사됨
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      복사
                    </>
                  )}
                </button>
              </div>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="font-semibold text-stone-900 dark:text-stone-100">웹 접속</dt>
                  <dd className="mt-0.5 text-stone-600 dark:text-stone-400">
                    {project.accessSteps.web}
                  </dd>
                </div>
                {project.accessSteps.android && (
                  <div>
                    <dt className="font-semibold text-stone-900 dark:text-stone-100">Android</dt>
                    <dd className="mt-0.5 text-stone-600 dark:text-stone-400">
                      {project.accessSteps.android}
                    </dd>
                  </div>
                )}
                {project.accessSteps.ios && (
                  <div>
                    <dt className="font-semibold text-stone-900 dark:text-stone-100">iOS / iPad</dt>
                    <dd className="mt-0.5 text-stone-600 dark:text-stone-400">
                      {project.accessSteps.ios}
                    </dd>
                  </div>
                )}
                {project.accessSteps.demoAccount && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                    <strong>체험 안내:</strong> {project.accessSteps.demoAccount}
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-100 pt-4 dark:border-stone-800">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
              >
                바로 접속
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                to={`/apps/${project.slug}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                화면 · 가이드
              </Link>
              {project.notionGuideUrl && (
                <a
                  href={project.notionGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  노션 매뉴얼
                </a>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Device Install Tips */}
      <section className="mt-12 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
        <h2 className="text-lg font-bold text-stone-950 dark:text-stone-50">
          기기별 PWA(웹 앱) 설치 30초 가이드
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-stone-50 p-4 dark:bg-stone-950/60">
            <div className="flex items-center gap-2 font-bold text-stone-900 dark:text-stone-100">
              <Smartphone className="h-4 w-4" />
              <span>Android (Chrome)</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              서비스 페이지 접속 → 우측 상단 <strong>⋮ 메뉴</strong> →{' '}
              <strong>홈 화면에 추가 / 앱 설치</strong> 선택 시 네이티브 앱처럼 전체 화면으로
              실행됩니다.
            </p>
          </div>
          <div className="rounded-xl bg-stone-50 p-4 dark:bg-stone-950/60">
            <div className="flex items-center gap-2 font-bold text-stone-900 dark:text-stone-100">
              <Tablet className="h-4 w-4" />
              <span>iPhone · iPad (Safari)</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Safari에서 접속 → 하단 <strong>공유 버튼(□↑)</strong> →{' '}
              <strong>홈 화면에 추가</strong>를 누르면 앱 아이콘이 생성됩니다.
            </p>
          </div>
          <div className="rounded-xl bg-stone-50 p-4 dark:bg-stone-950/60">
            <div className="flex items-center gap-2 font-bold text-stone-900 dark:text-stone-100">
              <Globe className="h-4 w-4" />
              <span>PC (Chrome · Edge)</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              주소창 오른쪽의 <strong>앱 설치 아이콘</strong>을 클릭하면 바탕화면 바로가기와
              독립 창으로 실행할 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Read-Only License Check CTA */}
      <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-900 p-6 text-white sm:flex-row sm:items-center sm:p-8 dark:border-stone-700 dark:bg-stone-900">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Read-Only License Lookup</span>
          </div>
          <h2 className="mt-1.5 text-lg font-bold">조직 · 매장 라이센스 상태 조회</h2>
          <p className="mt-1 text-sm text-stone-300">
            발급받은 라이센스 키로 플랜 상태와 만료일을 안전하게 조회할 수 있는 전용 화면을
            제공합니다.
          </p>
        </div>
        <Link
          to="/license-check"
          className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-stone-900 transition hover:bg-stone-200 active:scale-[0.98]"
        >
          라이센스 조회 열기
        </Link>
      </section>
    </div>
  );
}
