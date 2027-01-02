import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShieldCheck, ExternalLink, FileText, Moon, Sun } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useTheme } from '../hooks/useTheme';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/apps', label: 'Apps', end: false },
  { to: '/access', label: 'Access', end: false },
  { to: '/stack', label: 'Tech Stack', end: false },
  { to: '/design', label: 'Design', end: false },
  { to: '/profile', label: 'Profile', end: false },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  // DIG Accessibility: Escape closes mobile drawer & lock body scroll while open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-full flex-col bg-[#faf9f7] text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <a href="#main-content" className="skip-link">
        본문으로 건너뛰기
      </a>

      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#faf9f7]/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg pr-1"
          >
            <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg shadow-xs" />
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-stone-900 dark:text-stone-50">
                {siteConfig.brandName}
              </span>
              <span className="block text-[11px] font-medium text-stone-500 dark:text-stone-400">
                by {siteConfig.creatorHandle}
              </span>
            </div>
          </Link>

          <nav aria-label="주 메뉴" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex min-h-10 items-center rounded-lg px-3.5 py-2 text-sm font-medium transition active:scale-[0.98] ${
                    isActive
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
                      : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Top-right utility actions + Dark Mode Toggle (44x44px touch targets) */}
          <div className="flex items-center gap-2">
            <Link
              to="/terms"
              className="hidden min-h-10 items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-600 transition hover:bg-stone-200/60 hover:text-stone-900 active:scale-[0.98] lg:inline-flex dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-50"
            >
              <FileText className="h-3.5 w-3.5" />
              약관 · 정책
            </Link>
            <Link
              to="/license-check"
              className="hidden min-h-10 items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 transition hover:border-stone-400 hover:text-stone-900 active:scale-[0.98] lg:inline-flex dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-stone-500 dark:hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              라이센스 조회
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
              title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition hover:border-stone-400 hover:bg-stone-100 active:scale-[0.96] dark:border-stone-700 dark:bg-stone-900 dark:text-amber-300 dark:hover:border-stone-500 dark:hover:bg-stone-800"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition hover:border-stone-400 active:scale-[0.96] lg:hidden dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
              aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <>
            <div
              className="fixed inset-0 top-[69px] z-30 bg-stone-950/35 backdrop-blur-[1px] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div
              id="mobile-nav-drawer"
              className="relative z-40 border-t border-stone-200 bg-white px-4 py-3 shadow-lg lg:hidden dark:border-stone-800 dark:bg-stone-900"
            >
              <nav aria-label="모바일 메뉴" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition active:scale-[0.99] ${
                        isActive
                          ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
                          : 'text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-stone-100 pt-3 dark:border-stone-800">
                  <Link
                    to="/terms"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-700 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    약관 · 개인정보
                  </Link>
                  <Link
                    to="/license-check"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 active:scale-[0.98] dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    라이센스 조회
                  </Link>
                </div>
              </nav>
            </div>
          </>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>

      <footer className="mt-20 border-t border-stone-200/80 bg-white dark:border-stone-800 dark:bg-stone-900">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-md">
              <div className="flex items-center gap-2">
                <img src="/favicon.svg" alt="" className="h-6 w-6 rounded-md" />
                <span className="text-sm font-bold text-stone-900 dark:text-stone-50">
                  {siteConfig.brandName}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                {siteConfig.tagline}. 모든 서비스의 공식 소개, 사용 가이드, 접근 방법, 기술 스택과
                디자인·약관 기준을 투명하게 제공합니다.
              </p>
              <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                지원 문의:{' '}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="font-semibold text-stone-700 underline-offset-2 hover:underline dark:text-stone-200"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
              <div>
                <p className="font-semibold text-stone-900 dark:text-stone-100">서비스</p>
                <ul className="mt-2.5 space-y-2 text-stone-600 dark:text-stone-400">
                  <li>
                    <Link to="/apps" className="hover:text-stone-900 dark:hover:text-stone-100">
                      앱 소개 · 가이드
                    </Link>
                  </li>
                  <li>
                    <Link to="/access" className="hover:text-stone-900 dark:hover:text-stone-100">
                      접근 · 설치 방법
                    </Link>
                  </li>
                  <li>
                    <Link to="/stack" className="hover:text-stone-900 dark:hover:text-stone-100">
                      기술 스택 상세
                    </Link>
                  </li>
                  <li>
                    <Link to="/design" className="hover:text-stone-900 dark:hover:text-stone-100">
                      디자인 가이드라인
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-stone-900 dark:text-stone-100">지원</p>
                <ul className="mt-2.5 space-y-2 text-stone-600 dark:text-stone-400">
                  <li>
                    <Link to="/apps#faq" className="hover:text-stone-900 dark:hover:text-stone-100">
                      자주 묻는 질문 (FAQ)
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/license-check"
                      className="hover:text-stone-900 dark:hover:text-stone-100"
                    >
                      라이센스 조회
                    </Link>
                  </li>
                  <li>
                    <Link to="/profile" className="hover:text-stone-900 dark:hover:text-stone-100">
                      프로필 ({siteConfig.creatorHandle})
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-stone-900 dark:text-stone-100">약관 · 링크</p>
                <ul className="mt-2.5 space-y-2 text-stone-600 dark:text-stone-400">
                  <li>
                    <Link to="/privacy" className="hover:text-stone-900 dark:hover:text-stone-100">
                      개인정보처리방침
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="hover:text-stone-900 dark:hover:text-stone-100">
                      서비스 이용약관
                    </Link>
                  </li>
                  <li>
                    <a
                      href={siteConfig.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-stone-900 dark:hover:text-stone-100"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-stone-100 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center dark:border-stone-800 dark:text-stone-400">
            <p>© 2027 {siteConfig.brandName} ({siteConfig.creatorHandle}). All rights reserved.</p>
            <p>Read-Only Public Portal · Hosted on Cloudflare Pages</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
