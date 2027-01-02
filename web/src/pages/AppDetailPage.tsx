import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Maximize2,
  Smartphone,
  Globe,
  Shield,
  FileText,
} from 'lucide-react';
import { LIVE_PROJECTS } from '../data/projects';
import { ImageLightbox } from '../components/ImageLightbox';

export function AppDetailPage() {
  const { slug } = useParams();
  const project = LIVE_PROJECTS.find((p) => p.slug === slug);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-50">
          서비스를 찾을 수 없습니다
        </h1>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
          운영 중인 앱 목록에서 원하시는 서비스를 다시 선택해 주세요.
        </p>
        <Link
          to="/apps"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white dark:bg-stone-100 dark:text-stone-950"
        >
          <ArrowLeft className="h-4 w-4" />
          앱 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        to="/apps"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100"
      >
        <ArrowLeft className="h-4 w-4" />
        전체 앱 목록으로
      </Link>

      {/* Header Card */}
      <section className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            운영 중 (Live)
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${project.badgeBg} ${project.badgeText}`}
          >
            {project.pricingLabel}
          </span>
          <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {project.category}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl dark:text-stone-50">
          {project.name}
        </h1>
        <p className="mt-1.5 text-base font-semibold text-stone-700 dark:text-stone-300">
          {project.subtitle}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
          >
            <Globe className="h-4 w-4" />
            라이브 서비스 열기
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          {project.notionGuideUrl && (
            <a
              href={project.notionGuideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <BookOpen className="h-4 w-4" />
              노션 전체 사용설명서
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <Link
            to="/access"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-200 bg-stone-100 px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-200/70 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
          >
            <Smartphone className="h-4 w-4" />
            설치 · 접근 방법
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-100 pt-4 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
          <span>요금 정책: {project.pricingDetail}</span>
          <span className="hidden text-stone-300 sm:inline dark:text-stone-700">|</span>
          <Link
            to={`/apps/${project.slug}/privacy`}
            className="inline-flex items-center gap-1 font-semibold text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
          >
            <Shield className="h-3.5 w-3.5" />
            개인정보처리방침
          </Link>
          <Link
            to={`/apps/${project.slug}/terms`}
            className="inline-flex items-center gap-1 font-semibold text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            서비스 이용약관
          </Link>
        </div>
      </section>

      {/* Screenshots Gallery */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
          실제 화면 스크린샷 ({project.screenshots.length}장)
        </h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          이미지를 클릭하면 큰 화면으로 자세히 볼 수 있습니다.
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-600"
            >
              <div className="relative flex h-60 w-full items-center justify-center bg-stone-100/80 p-3 dark:bg-stone-950/60">
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  className="h-full w-auto max-w-full rounded-lg border border-stone-200/80 object-contain shadow-2xs dark:border-stone-700"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-stone-900/80 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  확대
                </span>
              </div>
              <div className="p-4">
                <p className="text-sm font-bold text-stone-900 dark:text-stone-100">{shot.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {shot.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Merged Usage Guide + Highlights & Stack */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-7 dark:border-stone-800 dark:bg-stone-900">
          <h2 className="text-lg font-bold text-stone-950 dark:text-stone-50">
            {project.name} 사용 가이드
          </h2>
          <div className="mt-4 space-y-6">
            {project.guideSections.map((sec) => (
              <div key={sec.heading}>
                <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  {sec.heading}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {sec.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mt-8 border-t border-stone-100 pt-6 text-base font-bold text-stone-950 dark:border-stone-800 dark:text-stone-50">
            접근 · 설치 안내
          </h3>
          <dl className="mt-3 space-y-2.5 text-sm">
            <div className="rounded-xl bg-stone-50 p-3.5 dark:bg-stone-950/60">
              <dt className="font-semibold text-stone-900 dark:text-stone-100">웹 브라우저</dt>
              <dd className="mt-0.5 text-stone-600 dark:text-stone-400">{project.accessSteps.web}</dd>
            </div>
            {project.accessSteps.android && (
              <div className="rounded-xl bg-stone-50 p-3.5 dark:bg-stone-950/60">
                <dt className="font-semibold text-stone-900 dark:text-stone-100">Android</dt>
                <dd className="mt-0.5 text-stone-600 dark:text-stone-400">
                  {project.accessSteps.android}
                </dd>
              </div>
            )}
            {project.accessSteps.ios && (
              <div className="rounded-xl bg-stone-50 p-3.5 dark:bg-stone-950/60">
                <dt className="font-semibold text-stone-900 dark:text-stone-100">iOS / iPad (PWA)</dt>
                <dd className="mt-0.5 text-stone-600 dark:text-stone-400">
                  {project.accessSteps.ios}
                </dd>
              </div>
            )}
            {project.accessSteps.demoAccount && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
                <dt className="font-semibold text-amber-950 dark:text-amber-300">체험 계정 / 쿠폰</dt>
                <dd className="mt-0.5 text-amber-900 dark:text-amber-200">
                  {project.accessSteps.demoAccount}
                </dd>
              </div>
            )}
          </dl>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6 lg:col-span-5 dark:border-stone-800 dark:bg-stone-900">
          <h2 className="text-lg font-bold text-stone-950 dark:text-stone-50">사용된 기술 스택</h2>
          <div className="mt-4 space-y-4">
            {(
              [
                ['Backend', project.stack.backend],
                ['Frontend', project.stack.frontend],
                ['Mobile / Client', project.stack.mobile],
                ['Infra / Deploy', project.stack.infra],
              ] as const
            ).map(([label, items]) => (
              <div key={label}>
                <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                  {label}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950/60">
            <p className="text-xs font-bold text-stone-900 dark:text-stone-100">
              인증 · 데이터 처리 요약
            </p>
            <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {project.oauthSummary}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                to={`/apps/${project.slug}/privacy`}
                className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                개인정보처리방침
              </Link>
              <Link
                to={`/apps/${project.slug}/terms`}
                className="rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
              >
                서비스 이용약관
              </Link>
            </div>
          </div>
        </section>
      </div>

      <ImageLightbox
        screenshots={project.screenshots}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
