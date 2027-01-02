import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  Code2,
  Server,
  Smartphone,
  Sparkles,
  ArrowRight,
  Mail,
  Copy,
  Check,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { LIVE_PROJECTS, DEVELOPING_PROJECTS, PLANNED_PROJECTS } from '../data/projects';

const FOCUS_AREAS = [
  {
    icon: Server,
    title: 'Backend & Domain Design',
    desc: 'Kotlin / Java 21 + Spring Boot 3 기반의 명확한 도메인 설계, 멀티 테넌트 권한 격리, Flyway 스키마 관리',
  },
  {
    icon: Code2,
    title: 'Frontend & Responsive Web',
    desc: 'React 19 + TypeScript + Tailwind CSS v4로 모바일과 데스크톱을 동시에 만족하는 직관적 UI 구현',
  },
  {
    icon: Smartphone,
    title: 'Android WebView & PWA',
    desc: 'Android API 36 Edge-to-Edge, Chrome Custom Tabs OAuth, 홈 위젯과 설치형 PWA로 빠른 배포 주기 유지',
  },
  {
    icon: Sparkles,
    title: 'Solo-Scale Cost Engineering',
    desc: 'Google Cloud Run · Cloudflare · TiDB Serverless 조합으로 다수의 실서비스를 최소 비용으로 안정 운영',
  },
];

export function ProfilePage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Creator Hero Card */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-stone-900 text-2xl font-extrabold text-white dark:bg-stone-100 dark:text-stone-950">
              d.
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                Creator Profile
              </p>
              <h1 className="mt-0.5 text-3xl font-extrabold tracking-tight text-stone-950 dark:text-stone-50">
                {siteConfig.creatorHandle}
              </h1>
              <p className="mt-1 text-sm font-medium text-stone-600 dark:text-stone-400">
                Full-Stack Developer & Indie Builder · {siteConfig.brandName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
            >
              GitHub 방문
              <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              to="/stack"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              기술 스택 상세
            </Link>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-stone-700 dark:text-stone-300">
          실생활과 공동체에서 반복되는 불편을 직접 설계하고 끝까지 배포해 실사용으로 검증하는
          풀스택 개발자 <strong className="text-stone-950 dark:text-stone-50">{siteConfig.creatorHandle}</strong>입니다. 백엔드 안정성과
          보안을 기본으로, 비전공 사용자도 설명 없이 바로 쓸 수 있는 친절한 모바일·웹 경험을
          지향합니다.
        </p>

        {/* Contact Email Box */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3.5 dark:border-stone-800 dark:bg-stone-950/60">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-stone-700 dark:text-stone-300" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                Contact & Support Email
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="block truncate text-sm font-bold text-stone-900 hover:underline dark:text-stone-100"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-100 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  복사됨
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  이메일 복사
                </>
              )}
            </button>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
            >
              메일 보내기
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-stone-100 pt-6 sm:gap-4 dark:border-stone-800">
          <div>
            <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">실운영 서비스</p>
            <p className="mt-1 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
              {LIVE_PROJECTS.length}개
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">개발 중</p>
            <p className="mt-1 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
              {DEVELOPING_PROJECTS.length}개
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">기획 로드맵</p>
            <p className="mt-1 text-2xl font-extrabold text-stone-950 dark:text-stone-50">
              {PLANNED_PROJECTS.length}개
            </p>
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">핵심 개발 영역</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {FOCUS_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900"
              >
                <Icon className="h-5 w-5 text-stone-900 dark:text-stone-100" />
                <h3 className="mt-3 text-base font-bold text-stone-950 dark:text-stone-50">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {area.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Services Summary */}
      <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">대표 운영 프로젝트</h2>
          <Link
            to="/apps"
            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
          >
            전체 보기
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-4 divide-y divide-stone-100 dark:divide-stone-800">
          {LIVE_PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <Link
                  to={`/apps/${project.slug}`}
                  className="text-base font-bold text-stone-950 hover:underline dark:text-stone-50"
                >
                  {project.name}
                </Link>
                <p className="text-sm text-stone-600 dark:text-stone-400">{project.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  운영 중
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 active:scale-[0.98] dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                >
                  열기
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
