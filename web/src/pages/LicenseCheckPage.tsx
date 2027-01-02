import { useState, type FormEvent } from 'react';
import { ShieldCheck, Search, Info, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export function LicenseCheckPage() {
  const [licenseKey, setLicenseKey] = useState('');
  const [submittedKey, setSubmittedKey] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = licenseKey.trim().toUpperCase();
    if (!cleaned) return;
    setSubmittedKey(cleaned);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
        <ShieldCheck className="h-4 w-4" />
        <span>Read-Only Public Lookup</span>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-950 dark:text-stone-50">
        라이센스 상태 조회
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
        교회·부서·매장·기관에 발급된 라이센스 키로 현재 플랜, 활성 상태, 만료일을 안전하게
        조회할 수 있습니다. 외부 페이지에서는 오직 조회만 가능하며 발급·수정은 내부 전용 관리
        환경에서만 수행됩니다.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900"
      >
        <label
          htmlFor="license-key"
          className="block text-sm font-bold text-stone-900 dark:text-stone-100"
        >
          라이센스 키 입력
        </label>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          예시 형식: <code>DSC-2027-XXXXXX</code>
        </p>

        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
          <input
            id="license-key"
            type="text"
            value={licenseKey}
            onChange={(e) => setLicenseKey(e.target.value)}
            placeholder="발급받은 라이센스 키를 입력하세요"
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:bg-white dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-stone-300"
          />
          <button
            type="submit"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
          >
            <Search className="h-4 w-4" />
            상태 조회
          </button>
        </div>

        {submittedKey && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200"
          >
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <div>
                <p className="font-bold">조회 키: {submittedKey}</p>
                <p className="mt-1 text-xs leading-relaxed text-amber-900 dark:text-amber-200/90">
                  현재 통합 라이센스 2단계(Cloudflare Read-Only Edge 스냅샷 연동)가 준비 중입니다.
                  연동 완료 시 이 화면에서 실시간 플랜·만료일·유예기간이 즉시 표시됩니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </form>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-stone-700 dark:text-stone-300" />
          <div className="text-sm text-stone-600 dark:text-stone-400">
            <p className="font-bold text-stone-900 dark:text-stone-100">보안 설계 원칙</p>
            <p className="mt-1 leading-relaxed">
              Dreamik Studio 외부 웹은 100% 읽기 전용으로 운영됩니다. 라이센스 서명(Ed25519)과
              승인·연장은 외부에 열리지 않은 내부 마스터 환경에서만 처리됩니다.
            </p>
            <Link
              to="/apps#guides"
              className="mt-3 inline-block text-xs font-semibold text-stone-900 underline dark:text-stone-100"
            >
              서비스별 라이센스 및 미자립교회 영구 지원 정책 자세히 보기 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
