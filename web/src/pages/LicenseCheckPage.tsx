import { useState, type FormEvent } from 'react';
import {
  ShieldCheck,
  Search,
  Info,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Clock,
  KeyRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface PublicLicenseInfo {
  licenseKey: string;
  product: string;
  scopeType: string;
  tenantLabel: string;
  planType: string;
  status: 'ACTIVE' | 'TRIAL' | 'GRACE_PERIOD' | 'EXPIRED' | 'SUSPENDED' | string;
  expiresAt: string | null;
  graceDays: number;
  version: number;
  kid?: string;
}

interface LookupResult {
  state: 'found' | 'not_found' | 'not_ready' | 'error';
  message?: string;
  snapshotUpdatedAt?: string;
  verifiedByEd25519?: boolean;
  license?: PublicLicenseInfo;
}

const PRODUCT_LABEL: Record<string, string> = {
  COUPLE_HUB: 'Couple Hub',
  GRIM_ILGI: '그림일기 (Grim-Ilgi)',
  DISCIPLE: 'Disciple',
  CAWOON: 'Cawoon (카운)',
  LATERITE: 'Laterite v1',
};

const PLAN_LABEL: Record<string, string> = {
  FREE_FOREVER: '완전 무료',
  LIFETIME_STORE: '스토어 앱 구매 영구 라이센스',
  TRIAL_60D: '60일 무료 체험',
  MONTHLY: '월간 라이센스',
  YEARLY: '연간 라이센스',
  PERPETUAL_GRANT: '미자립교회 · 직접 영구 지원',
};

const STATUS_STYLE: Record<string, { label: string; cls: string }> = {
  ACTIVE: {
    label: '정상 활성 (ACTIVE)',
    cls: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  TRIAL: {
    label: '무료 체험 중 (TRIAL)',
    cls: 'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  },
  GRACE_PERIOD: {
    label: '연장 유예 기간 (GRACE)',
    cls: 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-300',
  },
  EXPIRED: {
    label: '기간 만료 (EXPIRED)',
    cls: 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  },
  SUSPENDED: {
    label: '일시 정지 (SUSPENDED)',
    cls: 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  },
};

export function LicenseCheckPage() {
  const [licenseKey, setLicenseKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LookupResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = licenseKey.trim().toUpperCase();
    if (!cleaned) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(
        `/api/v1/public/lookup?licenseKey=${encodeURIComponent(cleaned)}`,
        { headers: { Accept: 'application/json' } }
      );
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setResult({
          state: 'not_ready',
          message:
            '로컬 미리보기 환경이거나 Cloudflare R2 스냅샷이 아직 바인딩되지 않았습니다. Cloudflare Pages에 LICENSE_BUCKET(R2)을 연결하고 로컬 마스터에서 첫 발행을 누르면 실시간 조회가 활성화됩니다.',
        });
        return;
      }

      const data = await res.json();
      if (res.ok && data.found && data.license) {
        setResult({
          state: 'found',
          license: data.license,
          snapshotUpdatedAt: data.snapshotUpdatedAt,
          verifiedByEd25519: Boolean(data.verifiedByEd25519),
        });
      } else if (res.status === 404) {
        setResult({
          state: 'not_found',
          message: data.detail || '입력하신 라이센스 키를 찾을 수 없습니다.',
          snapshotUpdatedAt: data.snapshotUpdatedAt,
        });
      } else if (res.status === 503) {
        setResult({
          state: 'not_ready',
          message:
            data.detail ||
            'Cloudflare R2 스냅샷 발행 대기 중입니다. 로컬 마스터에서 첫 발행을 실행해 주세요.',
        });
      } else {
        setResult({
          state: 'error',
          message: data.detail || '라이센스 상태를 조회하지 못했습니다. 잠시 후 다시 시도해 주세요.',
        });
      }
    } catch {
      setResult({
        state: 'error',
        message: '네트워크 오류로 조회하지 못했습니다. 잠시 후 다시 시도해 주세요.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
        <ShieldCheck className="h-4 w-4" />
        <span>Read-Only Public Lookup · Ed25519 Verified</span>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-950 dark:text-stone-50">
        라이센스 상태 조회
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
        교회·부서·매장·기관에 발급된 라이센스 키로 현재 플랜, 활성 상태, 만료일을 24시간 안전하게
        조회할 수 있습니다. 외부 페이지에서는 오직 조회만 가능하며 발급·연장은 내 PC 전용 마스터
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
          예시 형식: <code>DSC-2027-XXXXXX</code> (Disciple) · <code>CWN-2027-XXXXXX</code>{' '}
          (Cawoon) · <code>LTR-2027-XXXXXX</code> (Laterite) · <code>CPH/GRM-2027-XXXXXX</code>{' '}
          (영구)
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
            disabled={loading}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-stone-200"
          >
            <Search className="h-4 w-4" />
            {loading ? '조회 중...' : '상태 조회'}
          </button>
        </div>

        {result?.state === 'found' && result.license && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/20"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <span className="font-mono text-sm font-extrabold text-stone-950 dark:text-stone-50">
                  {result.license.licenseKey}
                </span>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  STATUS_STYLE[result.license.status]?.cls ||
                  'bg-stone-100 text-stone-800 dark:bg-stone-800 dark:text-stone-200'
                }`}
              >
                {STATUS_STYLE[result.license.status]?.label || result.license.status}
              </span>
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-xl bg-white/90 p-3 dark:bg-stone-900/80">
                <dt className="text-xs font-medium text-stone-500 dark:text-stone-400">제품 · 조직</dt>
                <dd className="mt-1 font-bold text-stone-950 dark:text-stone-50">
                  {PRODUCT_LABEL[result.license.product] || result.license.product} ·{' '}
                  {result.license.tenantLabel}
                </dd>
              </div>
              <div className="rounded-xl bg-white/90 p-3 dark:bg-stone-900/80">
                <dt className="text-xs font-medium text-stone-500 dark:text-stone-400">플랜 유형</dt>
                <dd className="mt-1 font-bold text-stone-950 dark:text-stone-50">
                  {PLAN_LABEL[result.license.planType] || result.license.planType}
                </dd>
              </div>
              <div className="rounded-xl bg-white/90 p-3 dark:bg-stone-900/80">
                <dt className="text-xs font-medium text-stone-500 dark:text-stone-400">만료 예정일</dt>
                <dd className="mt-1 flex items-center gap-1.5 font-bold text-stone-950 dark:text-stone-50">
                  <Clock className="h-4 w-4 text-stone-400" />
                  {result.license.expiresAt
                    ? result.license.expiresAt.slice(0, 10)
                    : '영구 라이센스 (만료 없음)'}
                </dd>
              </div>
              <div className="rounded-xl bg-white/90 p-3 dark:bg-stone-900/80">
                <dt className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  유예 기간 · 서명
                </dt>
                <dd className="mt-1 flex items-center gap-1.5 font-bold text-stone-950 dark:text-stone-50">
                  <KeyRound className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  만료 후 {result.license.graceDays}일 유예 ·{' '}
                  {result.verifiedByEd25519 ? 'Ed25519 서명 검증됨' : '서명 확인'}
                </dd>
              </div>
            </dl>

            {result.snapshotUpdatedAt && (
              <p className="mt-3 text-[11px] text-stone-500 dark:text-stone-400">
                마지막 스냅샷 반영 시각: {result.snapshotUpdatedAt.replace('T', ' ').slice(0, 19)} UTC
              </p>
            )}
          </div>
        )}

        {result && result.state !== 'found' && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-5 rounded-xl border p-4 text-sm ${
              result.state === 'not_ready'
                ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
                : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {result.state === 'not_ready' ? (
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400" />
              )}
              <div>
                <p className="font-bold">
                  {result.state === 'not_ready'
                    ? '스냅샷 발행 대기 중'
                    : result.state === 'not_found'
                      ? '일치하는 라이센스 없음'
                      : '조회 오류'}
                </p>
                <p className="mt-1 text-xs leading-relaxed opacity-90">{result.message}</p>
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
              Dreamik Studio 외부 웹과 조회 API는 100% 읽기 전용(GET Only)으로 운영됩니다. 라이센스
              발급·연장·Ed25519 개인키 서명은 외부 포트가 없는 로컬 마스터 환경에서만 수행되며,
              Cloudflare R2에 서명된 스냅샷만 단방향 발행됩니다.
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
