import { Link, useParams } from 'react-router-dom';
import { Shield, FileText, Mail, ArrowLeft } from 'lucide-react';
import { LIVE_PROJECTS } from '../data/projects';
import { siteConfig } from '../data/siteConfig';

function PolicyHeader({
  mode,
  slug,
}: {
  mode: 'privacy' | 'terms';
  slug?: string;
}) {
  const project = slug ? LIVE_PROJECTS.find((p) => p.slug === slug) : undefined;
  const privacyPath = project ? `/apps/${project.slug}/privacy` : '/privacy';
  const termsPath = project ? `/apps/${project.slug}/terms` : '/terms';

  return (
    <div>
      {project && (
        <Link
          to={`/apps/${project.slug}`}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {project.name} 소개로 돌아가기
        </Link>
      )}

      <p className="text-xs font-bold tracking-wider text-stone-500 uppercase dark:text-stone-400">
        Legal & Google OAuth Compliance
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-stone-950 dark:text-stone-50">
        {project ? `${project.name} ` : `${siteConfig.brandName} `}
        {mode === 'privacy' ? '개인정보처리방침' : '서비스 이용약관'}
      </h1>
      <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
        시행일: {siteConfig.updatedAt} · 운영자: {siteConfig.brandName} ({siteConfig.creatorHandle}
        ) · 지원 이메일:{' '}
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="font-semibold text-stone-700 underline dark:text-stone-200"
        >
          {siteConfig.contactEmail}
        </a>
      </p>

      {/* Switcher between Privacy Policy and Terms of Service */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link
          to={privacyPath}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] ${
            mode === 'privacy'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
          }`}
        >
          <Shield className="h-3.5 w-3.5" />
          개인정보처리방침
        </Link>
        <Link
          to={termsPath}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] ${
            mode === 'terms'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          서비스 이용약관
        </Link>
      </div>

      {/* App scope selector */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        <Link
          to={mode === 'privacy' ? '/privacy' : '/terms'}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
            !project
              ? 'bg-stone-200 text-stone-900 dark:bg-stone-700 dark:text-stone-50'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200/70 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800'
          }`}
        >
          전체 스튜디오 공통
        </Link>
        {LIVE_PROJECTS.map((item) => (
          <Link
            key={item.slug}
            to={`/apps/${item.slug}/${mode}`}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              project?.slug === item.slug
                ? 'bg-stone-200 text-stone-900 dark:bg-stone-700 dark:text-stone-50'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200/70 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  const { slug } = useParams();
  const project = slug ? LIVE_PROJECTS.find((p) => p.slug === slug) : undefined;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PolicyHeader mode="privacy" slug={slug} />

      <div className="mt-8 space-y-6 rounded-2xl border border-stone-200 bg-white p-6 text-sm leading-relaxed text-stone-700 sm:p-8 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
        {project && (
          <section className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950/60">
            <h2 className="text-sm font-bold text-stone-950 dark:text-stone-50">
              {project.name} 전용 데이터 · 인증 요약
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              {project.oauthSummary} · 공식 서비스 주소:{' '}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-stone-900 underline dark:text-stone-100"
              >
                {project.liveUrl}
              </a>
            </p>
          </section>
        )}

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
            1. 수집하는 개인정보 항목 및 목적
          </h2>
          <p className="mt-2">
            {siteConfig.brandName}는 서비스 제공에 꼭 필요한 최소한의 정보만을 수집·이용합니다.
            통합 소개웹 포털 자체는 별도의 회원가입 없이 열람 가능한 읽기 전용 사이트이며 개인정보를
            수집하지 않습니다.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-stone-900 dark:text-stone-100">Google / 소셜 OAuth 로그인</strong>: 계정 식별 및 로그인 유지를 위해 기본
              프로필(이메일 주소, 이름/닉네임)만 요청합니다.
            </li>
            <li>
              <strong className="text-stone-900 dark:text-stone-100">그림일기 (Grim-Ilgi)</strong>: 사용자의 그림·일기 데이터는 개발자 서버에
              저장되지 않으며, Google Drive API의 앱 전용 공간(<code>drive.appdata</code>)을 통해
              로그인한 사용자 본인 드라이브에만 보관됩니다.
            </li>
            <li>
              <strong className="text-stone-900 dark:text-stone-100">Couple Hub · Disciple</strong>: 사용자가 직접 작성한 일정·할 일·가계부·앨범
              사진·설교노트·묵상·기도제목과 서비스 알림용 토큰만 기능 제공 목적으로 보관합니다.
            </li>
            <li>
              <strong className="text-stone-900 dark:text-stone-100">ZENCLUB v1</strong>: 공개 포트폴리오 데모 환경으로 운영되며, 제공되는 체험
              계정으로 개인정보 입력 없이 이용할 수 있습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
            2. Google 사용자 데이터 보호 및 제3자 제공 금지
          </h2>
          <p className="mt-2">
            Google API를 통해 획득한 사용자 데이터는{' '}
            <strong className="text-stone-900 dark:text-stone-100">
              Google API Services User Data Policy(제한적 사용 요구사항 포함)
            </strong>
            를 준수하며, 광고 타겟팅·데이터 판매 등 서비스 제공 외 목적으로 제3자에게 공유하거나
            제공하지 않습니다. 모든 전송 구간은 HTTPS/TLS로 암호화됩니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
            3. 보유 기간 및 계정·데이터 삭제
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>회원 탈퇴 시 계정 정보, 소셜 연결 정보, 알림 토큰은 지체 없이 파기합니다.</li>
            <li>
              <strong className="text-stone-900 dark:text-stone-100">Couple Hub · Disciple</strong>은 앱 내 설정 화면에서 2단계 확인 후 즉시 회원
              탈퇴 및 데이터 삭제를 지원합니다.
            </li>
            <li>
              <strong className="text-stone-900 dark:text-stone-100">그림일기</strong>는 Google 계정 보안 설정에서 앱 연결을 해제하거나 본인
              Google Drive에서 앱 데이터를 직접 삭제할 수 있습니다.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950/60">
          <div className="flex items-center gap-2 font-bold text-stone-950 dark:text-stone-50">
            <Mail className="h-4 w-4" />
            <span>4. 개인정보 보호 책임자 및 지원 문의</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
            운영자: {siteConfig.brandName} ({siteConfig.creatorHandle}) · 이메일:{' '}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold text-stone-900 underline dark:text-stone-100"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { slug } = useParams();
  const project = slug ? LIVE_PROJECTS.find((p) => p.slug === slug) : undefined;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PolicyHeader mode="terms" slug={slug} />

      <div className="mt-8 space-y-6 rounded-2xl border border-stone-200 bg-white p-6 text-sm leading-relaxed text-stone-700 sm:p-8 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
        {project && (
          <section className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950/60">
            <h2 className="text-sm font-bold text-stone-950 dark:text-stone-50">
              {project.name} 적용 안내
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
              본 약관은 <strong className="text-stone-900 dark:text-stone-100">{project.name}</strong> ({project.liveUrl}) 및{' '}
              {siteConfig.brandName} 통합웹 서비스 이용에 적용됩니다. · 요금 정책:{' '}
              {project.pricingDetail}
            </p>
          </section>
        )}

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">제1조 (목적)</h2>
          <p className="mt-2">
            본 약관은 {siteConfig.brandName}(운영자: {siteConfig.creatorHandle}, 이하 &ldquo;스튜디오&rdquo;)가
            제공하는 공식 웹 포털 및 운영 중인 개별 웹·앱 서비스(Couple Hub, Disciple, 그림일기,
            ZENCLUB v1 등)의 이용 조건, 절차, 권리·의무 및 책임 사항을 규정함을 목적으로 합니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
            제2조 (서비스 제공 및 이용 조건)
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              스튜디오는 웹(PWA) 및 모바일 앱 형태로 서비스를 제공하며, 품질 개선과 보안을 위해
              기능을 수시로 업데이트할 수 있습니다.
            </li>
            <li>
              개인용 서비스(Couple Hub, 그림일기)는 웹(PWA) 기본 무료로 이용할 수 있으며, Google
              Play 또는 App Store에서 유료 앱(또는 일회성 인앱 결제)으로 구매하는 경우 해당 계정에
              영구 라이센스(LIFETIME)가 연동됩니다. 스토어 결제의 환불 및 청약철회는 각 앱스토어
              정책을 따릅니다.
            </li>
            <li>
              데모 서비스(ZENCLUB v1)는 별도 비용 없이 체험할 수 있으며, 조직·매장용 라이센스
              (Disciple 60일 무료 체험·월/년 연장·미자립교회 영구 지원, Cawoon 매장별 월/년 등)가
              적용되는 경우 사전에 요금과 체험·유예 기간을 명확히 고지합니다.
            </li>
            <li>
              서버 점검, 클라우드 인프라 장애 또는 불가항력적 사유로 서비스가 일시 중단될 수
              있습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
            제3조 (이용자의 의무 및 금지행위)
          </h2>
          <p className="mt-2">이용자는 다음 행위를 해서는 안 됩니다.</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>타인의 계정·소셜 인증 정보 또는 초대 코드를 무단으로 도용하는 행위</li>
            <li>자동화 도구를 이용한 과도한 요청, 취약점 공격, 서비스 정상 운영 방해 행위</li>
            <li>법령에 위반되거나 타인의 권리·저작권·명예를 침해하는 콘텐츠를 게시하는 행위</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
            제4조 (저작권 및 오픈소스 고지)
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              서비스 내 소프트웨어, UI 디자인, 공식 문서 및 오리지널 에셋의 저작권은 스튜디오에
              귀속됩니다.
            </li>
            <li>
              이용자가 서비스 내에 직접 작성한 일기·설교노트·기도제목·사진 등 사용자 콘텐츠의
              권리는 이용자 본인에게 귀속됩니다.
            </li>
            <li>
              서비스에 포함된 오픈소스 폰트(Pretendard, 초록우산 만세체, 교보 손글씨 2019, 카페24
              고운밤, 나눔손글씨 펜, 고운바탕, 마루 부리 등) 및 오픈소스 라이브러리는 각 원저작자의
              라이선스를 준수합니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
            제5조 (계정 해지 및 면책)
          </h2>
          <p className="mt-2">
            이용자는 언제든지 앱 내 회원 탈퇴 기능 또는 지원 이메일 요청을 통해 이용계약을 해지할
            수 있습니다. 스튜디오는 무료로 제공되는 서비스와 관련해 관련 법령에 특별한 규정이 없는
            한 불가항력 또는 이용자 귀책으로 발생한 손해에 대해 책임을 지지 않습니다.
          </p>
        </section>

        <section className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950/60">
          <div className="flex items-center gap-2 font-bold text-stone-950 dark:text-stone-50">
            <Mail className="h-4 w-4" />
            <span>제6조 (고객 지원 및 문의)</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
            서비스 이용약관 및 운영 관련 문의는{' '}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold text-stone-900 underline dark:text-stone-100"
            >
              {siteConfig.contactEmail}
            </a>
            으로 연락해 주시기 바랍니다.
          </p>
        </section>
      </div>
    </div>
  );
}
