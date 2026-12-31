import { Link } from 'react-router-dom';
import { Layers, Cpu, Wrench, ArrowRight, Boxes, CheckCircle2 } from 'lucide-react';
import { LIVE_PROJECTS } from '../data/projects';
import {
  ARCHITECTURE_PATTERNS,
  ENGINEERING_HIGHLIGHTS,
  STACK_GROUPS,
} from '../data/techStack';

export function TechStackPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
          Architecture & Tech Stack
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl dark:text-stone-50">
          사용된 기술 스택 상세 설명
        </h1>
        <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-stone-300">
          단순히 도구 이름을 나열하지 않고, 운영 중인 4개 서비스에서{' '}
          <strong className="text-stone-900 dark:text-stone-100">
            왜 이 기술을 선택했는지, 어떤 아키텍처 패턴으로 비용과 안정성을 잡았는지, 실전에서
            어떤 문제를 해결했는지
          </strong>
          까지 구체적으로 정리했습니다.
        </p>
      </div>

      {/* 1. 4-Layer Detailed Tech Stack */}
      <div className="mt-10 space-y-8">
        {STACK_GROUPS.map((group) => (
          <section
            key={group.id}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8 dark:border-stone-800 dark:bg-stone-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4 dark:border-stone-800">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-stone-900 dark:text-stone-100" />
                <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
                  {group.title}
                </h2>
              </div>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-700 dark:bg-stone-800 dark:text-stone-200">
                {group.badge}
              </span>
            </div>
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400">{group.summary}</p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-xl border border-stone-200/90 bg-stone-50/50 p-5 dark:border-stone-800 dark:bg-stone-950/60"
                >
                  <div>
                    <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
                      {item.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-medium text-stone-500 dark:text-stone-400">
                      {item.versionOrSpec}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-stone-800 dark:text-stone-200">
                      {item.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {item.whyChosen}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-stone-200/70 pt-3 dark:border-stone-800">
                    {item.usedIn.map((app) => (
                      <span
                        key={app}
                        className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-stone-700 ring-1 ring-stone-200 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* 2. 3 Deployment & Architecture Patterns */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Boxes className="h-5 w-5 text-stone-900 dark:text-stone-100" />
          <h2 className="text-2xl font-bold text-stone-950 dark:text-stone-50">
            서비스 성격별 3가지 운영 아키텍처 패턴
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
          모든 앱에 똑같은 서버를 쓰지 않고, 데이터 민감도와 트래픽 특성에 맞춰 3가지 구조를
          선택 적용했습니다.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {ARCHITECTURE_PATTERNS.map((pattern) => (
            <article
              key={pattern.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900"
            >
              <div>
                <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
                  {pattern.name}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {pattern.apps.map((app) => (
                    <span
                      key={app}
                      className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    >
                      {app}
                    </span>
                  ))}
                </div>
                <p className="mt-3 rounded-lg bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-800 dark:bg-stone-950/70 dark:text-stone-200">
                  비용 구조: {pattern.costProfile}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {pattern.howItWorks}
                </p>
              </div>
              <div className="mt-5 border-t border-stone-100 pt-4 text-xs text-stone-700 dark:border-stone-800 dark:text-stone-300">
                <span className="font-bold text-stone-900 dark:text-stone-100">적합한 경우: </span>
                {pattern.bestFor}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Project x Tech Stack Matrix */}
      <section className="mt-14 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-stone-900 dark:text-stone-100" />
              <h2 className="text-xl font-bold text-stone-950 dark:text-stone-50">
                운영 서비스 × 기술 스택 매트릭스
              </h2>
            </div>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
              각 서비스 이름을 누르면 실제 화면 스크린샷과 상세 사용 가이드로 이동합니다.
            </p>
          </div>
          <Link
            to="/apps"
            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
          >
            각 앱 상세 보기
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-xs font-bold tracking-wider text-stone-500 uppercase dark:border-stone-800 dark:text-stone-400">
                <th className="py-3 pr-4">서비스</th>
                <th className="px-4 py-3">Backend</th>
                <th className="px-4 py-3">Frontend</th>
                <th className="px-4 py-3">Mobile / Client</th>
                <th className="py-3 pl-4">Infra / DB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {LIVE_PROJECTS.map((project) => (
                <tr key={project.slug} className="align-top">
                  <td className="py-4 pr-4 font-bold text-stone-950 dark:text-stone-50">
                    <Link to={`/apps/${project.slug}`} className="hover:underline">
                      {project.name}
                    </Link>
                    <p className="mt-0.5 text-xs font-normal text-stone-500 dark:text-stone-400">
                      {project.pricingLabel}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.stack.backend.join(' · ')}
                  </td>
                  <td className="px-4 py-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.stack.frontend.join(' · ')}
                  </td>
                  <td className="px-4 py-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.stack.mobile.join(' · ')}
                  </td>
                  <td className="py-4 pl-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.stack.infra.join(' · ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Hard-Won Engineering & Troubleshooting Highlights */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Wrench className="h-5 w-5 text-stone-900 dark:text-stone-100" />
          <h2 className="text-2xl font-bold text-stone-950 dark:text-stone-50">
            실전 문제 해결 & 엔지니어링 표준
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
          실운영과 스토어 심사 준비 과정에서 직접 부딪혀 해결하고 공통 플레이북으로 표준화한 핵심
          사례입니다.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {ENGINEERING_HIGHLIGHTS.map((item) => (
            <div
              key={item.category}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900"
            >
              <span className="inline-block rounded-md bg-stone-900 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-stone-100 dark:text-stone-950">
                {item.category}
              </span>
              <p className="mt-3 text-sm font-bold text-stone-900 dark:text-stone-100">
                문제: {item.problem}
              </p>
              <div className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item.solution}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
