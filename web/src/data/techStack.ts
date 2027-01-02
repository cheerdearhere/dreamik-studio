export interface StackItemDetail {
  name: string;
  versionOrSpec: string;
  role: string;
  whyChosen: string;
  usedIn: string[];
}

export interface StackGroup {
  id: string;
  title: string;
  badge: string;
  summary: string;
  items: StackItemDetail[];
}

export interface ArchitecturePattern {
  id: string;
  name: string;
  apps: string[];
  costProfile: string;
  howItWorks: string;
  bestFor: string;
}

export interface EngineeringHighlight {
  category: string;
  problem: string;
  solution: string;
}

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'backend',
    title: 'Backend · Security · Data',
    badge: 'JVM Core',
    summary:
      'Null 안전성과 명확한 도메인 격리를 최우선으로 설계한 Kotlin/Java 21 + Spring Boot 3.x 백엔드 표준입니다.',
    items: [
      {
        name: 'Kotlin 1.9 & Java 21 LTS',
        versionOrSpec: 'JDK 21 (Temurin) · Gradle Kotlin DSL',
        role: '주력 서버 언어 및 도메인 비즈니스 로직 구현',
        whyChosen:
          'Kotlin의 간결한 데이터 클래스·Null 안전성으로 보일러플레이트를 줄이고, 엔터프라이즈 레거시 현대화에는 Java 21 LTS를 적용해 유지보수성을 높였습니다.',
        usedIn: ['Couple Hub', 'Disciple', 'ZENCLUB v1'],
      },
      {
        name: 'Spring Boot 3.3 ~ 3.4 & Spring Security 6',
        versionOrSpec: 'OAuth2 Client · Stateless JWT Bearer · Native Forwarded Headers',
        role: '인증·인가, REST API, SPA 정적 리소스 단일 서빙',
        whyChosen:
          'Google·카카오·네이버 멀티 OAuth2를 표준 필터 체인으로 통합하고, 로그인 직후 임시 세션을 즉시 무효화해 JWT와의 401 충돌을 구조적으로 차단했습니다.',
        usedIn: ['Couple Hub', 'Disciple', 'ZENCLUB v1'],
      },
      {
        name: 'Spring Data JPA · Flyway · 이중 테스트 검증',
        versionOrSpec: 'open-in-view: false · Flyway V0~Vn · H2 + Docker MySQL/PG',
        role: '데이터 모델링, 스키마 버전 관리, 자동 회귀 테스트',
        whyChosen:
          '트랜잭션 경계 밖 지연 로딩을 차단하고, 평상시 빠른 H2 MockMvc 통합 테스트와 스키마 변경 시 Docker 실DB 교차 검증을 병행합니다.',
        usedIn: ['Couple Hub', 'Disciple', 'ZENCLUB v1'],
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend · Visualization · PWA',
    badge: 'React 19',
    summary:
      '하나의 React 19 + TypeScript 코드베이스로 모바일 WebView, iPad 대화면, 데스크톱 브라우저를 동시에 대응합니다.',
    items: [
      {
        name: 'React 19 · TypeScript 5 · Vite 6~8',
        versionOrSpec: 'Strict TS · ESM · Vitest + Testing Library',
        role: 'SPA/PWA 화면 구성 및 초고속 개발·프로덕션 번들링',
        whyChosen:
          '컴파일 타임 타입 검증으로 API 계약 불일치를 사전에 잡고, 빠른 빌드 파이프라인으로 소규모 수정을 수 분 내 실서버에 반영합니다.',
        usedIn: ['Couple Hub', 'Disciple', '그림일기', 'ZENCLUB v1'],
      },
      {
        name: 'Tailwind CSS v4 · 한글 타이포그래피 표준',
        versionOrSpec: 'word-break: keep-all · Portal Modal · Mobile-First + Sidebar',
        role: '일관된 디자인 시스템, 다크/커스텀 테마, 모바일·PC 반응형 레이아웃',
        whyChosen:
          '모바일에서 한글 단어가 어색하게 쪼개지지 않도록 전역 keep-all을 표준화하고, createPortal 모달 규격으로 안드로이드 WebView 찌그러짐을 원천 방지했습니다.',
        usedIn: ['Couple Hub', 'Disciple', '그림일기', 'ZENCLUB v1'],
      },
      {
        name: 'TanStack Query · Zustand · 차트 · 클라이언트 PNG/PDF',
        versionOrSpec: 'Recharts · Chart.js · html2canvas-pro · jsPDF · 8개국어 i18n(RTL)',
        role: '서버 상태 캐싱, 가계부/매출 통계 시각화, 브라우저 직접 폴라로이드·A4·A2 포스터 PNG/PDF 생성',
        whyChosen:
          '서버 부하 없이 브라우저에서 6개월 가계부 통계·관리자 KPI 차트·그림일기 고화질 PNG(일간 폴라로이드·A2 연간 포스터) 및 PDF를 즉시 생성해 서버 비용을 0원 수준으로 낮췄습니다.',
        usedIn: ['Couple Hub', '그림일기', 'ZENCLUB v1'],
      },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile · Hybrid Native · PWA',
    badge: 'Android API 36',
    summary:
      '웹 수정만으로 앱 업데이트가 즉시 반영되는 고효율 하이브리드 네이티브 + 설치형 PWA 전략을 사용합니다.',
    items: [
      {
        name: 'Android Native Wrapper (Kotlin, API 36)',
        versionOrSpec: 'compileSdk/targetSdk 36 (Android 16) · Edge-to-Edge · R8 AAB',
        role: 'Play Store 정책 준수 네이티브 셸, 시스템 바/키보드 인셋 대응',
        whyChosen:
          '기능 개선 시마다 스토어 재심사를 기다릴 필요 없이 서버 배포만으로 화면이 즉시 최신화되며, 네이티브 코드 변경 시에만 AAB를 재빌드합니다.',
        usedIn: ['Couple Hub', 'Disciple'],
      },
      {
        name: 'Chrome Custom Tabs OAuth & Native Bridge',
        versionOrSpec: 'Custom Tabs → Deep Link · onShowFileChooser · Home Widget',
        role: '안전한 소셜 로그인, 갤러리 사진 선택, 3단 공유, 홈 화면 D-Day 위젯',
        whyChosen:
          '구글의 WebView 내 OAuth 차단(403 disallowed_useragent)을 Chrome Custom Tabs + 딥링크 복귀로 해결하고, 네이티브 공유·위젯 UX를 결합했습니다.',
        usedIn: ['Couple Hub', 'Disciple'],
      },
      {
        name: 'Progressive Web App (Network-First SW)',
        versionOrSpec: 'manifest.webmanifest · vite-plugin-pwa · IndexedDB 캐시',
        role: 'iOS Safari / iPad / PC 별도 스토어 없는 즉시 앱 설치 및 오프라인 복구',
        whyChosen:
          '인증·API 경로(/api, /oauth2)는 절대 캐시하지 않는 Network-First 전략으로 최신 화면을 보장하면서도 iPhone·iPad 설치 경험을 제공합니다.',
        usedIn: ['Couple Hub', 'Disciple', '그림일기'],
      },
    ],
  },
  {
    id: 'infra',
    title: 'Cloud · Database · Cost Engineering',
    badge: 'Serverless $0-First',
    summary:
      '1인 개발자가 여러 실서비스를 요금 폭탄 걱정 없이 운영할 수 있도록 서버리스·엣지·자동 정리 정책을 표준화했습니다.',
    items: [
      {
        name: 'Google Cloud Run (도쿄) & 단일 Docker 빌드',
        versionOrSpec: 'asia-northeast1 · 커스텀 도메인 매핑 · min=0 / max=2 · Startup CPU Boost',
        role: '프론트+백엔드 단일 컨테이너 무중단 배포 및 GitHub 정기 배치 배포',
        whyChosen:
          'React dist를 Spring Boot JAR에 통합해 단일 HTTPS 주소(CORS 0)로 서빙하고, Artifact Registry 최신 1개 유지·취약점 스캔 OFF·예산 알림으로 고정비를 0원대로 방어합니다.',
        usedIn: ['Couple Hub', 'Disciple'],
      },
      {
        name: 'TiDB Cloud Serverless · Neon PostgreSQL · Cloudflare R2',
        versionOrSpec: 'MySQL 8 호환(도쿄) · PostgreSQL 16(싱가포르) · R2 Egress $0',
        role: '서버리스 관계형 DB 및 트래픽 무료 사진/오브젝트 스토리지',
        whyChosen:
          '무료 티어 내에서 충분한 여유(현재 RU 1~2%, R2 0.02% 사용)를 확보하고, Presigned URL 직접 로딩으로 백엔드 트래픽 부담을 제거했습니다.',
        usedIn: ['Couple Hub', 'Disciple', 'ZENCLUB v1'],
      },
      {
        name: 'Cloudflare Pages · Firebase Hosting · Vercel / Render',
        versionOrSpec: 'BYOS (Google Drive appDataFolder) · 정적 엣지 CDN · 분리 배포',
        role: '트래픽 무제한 정적 포털, 무서버 개인 저장 앱, 포트폴리오 분리 배포',
        whyChosen:
          '서비스 성격에 맞춰 가장 비용 효율적인 호스팅을 조합해, 4개 실운영 서비스 전체 월 실청구액을 0원으로 유지하고 있습니다.',
        usedIn: ['Dreamik Studio', '그림일기', 'ZENCLUB v1'],
      },
    ],
  },
];

export const ARCHITECTURE_PATTERNS: ArchitecturePattern[] = [
  {
    id: 'single-container',
    name: '패턴 1 · 단일 Docker 서버리스 통합',
    apps: ['Couple Hub', 'Disciple'],
    costProfile: '월 0원 (Cloud Run 무료 티어 + TiDB Starter + R2)',
    howItWorks:
      'React 빌드 산출물을 Spring Boot 3 컨테이너 1개에 통합 서빙합니다. 단일 HTTPS 도메인으로 CORS와 쿠키 이슈를 없애고, GitHub dev→main 배치 배포로 웹·안드로이드 앱을 동시에 갱신합니다.',
    bestFor: '소셜 로그인·멀티 테넌트 DB·안드로이드 WebView 앱을 1인이 빠르게 유지보수해야 하는 서비스',
  },
  {
    id: 'zero-backend-byos',
    name: '패턴 2 · 무서버 BYOS (Bring Your Own Storage)',
    apps: ['그림일기 (Grim-Ilgi)'],
    costProfile: '월 0원 영구 (정적 호스팅 + 사용자 본인 Google Drive)',
    howItWorks:
      '백엔드 서버와 중앙 DB를 아예 두지 않고, 브라우저가 Google Identity Services로 인증해 사용자 본인 Google Drive(appDataFolder)와 IndexedDB에 직접 읽고 씁니다.',
    bestFor: '개인 프라이버시가 중요하고 사용자가 늘어도 서버·스토리지 비용이 0원으로 고정되어야 하는 기록형 PWA',
  },
  {
    id: 'split-deploy',
    name: '패턴 3 · 프론트·백엔드 분리 배포 + 클라우드 DB',
    apps: ['ZENCLUB v1'],
    costProfile: '월 0원 (Vercel + Render Docker + Neon PostgreSQL 16)',
    howItWorks:
      '정적 프론트엔드는 Vercel CDN에서 0.1초로 서빙하고, API·관리자 로직은 Render Docker 컨테이너와 Neon PostgreSQL 16으로 분리해 독립 배포와 Swagger 문서화를 지원합니다.',
    bestFor: '프론트엔드 SEO/CDN 속도와 독립 API 서버(OpenAPI/Swagger) 확장이 필요한 이커머스·웹 서비스',
  },
];

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    category: 'Android WebView UX',
    problem: 'WebView에서 backdrop-blur 내부 90vh 모달이 한 줄로 찌그러지고, 스크롤 중 당겨서 새로고침이 오동작하는 문제',
    solution:
      '모든 모달을 createPortal(document.body)로 분리하고 흐림 배경과 스크롤 래퍼를 분리했으며, SwipeRefreshLayout을 webView.scrollY == 0일 때만 허용하도록 표준화했습니다.',
  },
  {
    category: 'OAuth2 & JWT 보안',
    problem: '안드로이드 WebView 내 Google 로그인 403 차단과, OAuth2 로그인 직후 잔여 세션으로 인한 /api/auth/me 401 만료 오류',
    solution:
      'Chrome Custom Tabs → 앱 전용 딥링크 복귀를 구현하고, OAuth2SuccessHandler에서 임시 세션을 즉시 invalidate하여 JWT 인증 필터와의 충돌을 완전히 제거했습니다.',
  },
  {
    category: '멀티 테넌트 프라이버시',
    problem: '다중 커플·다중 교회 환경에서 IDOR(타인 데이터 무단 열람) 및 민감 기도제목 노출 위험',
    solution:
      '모든 요청을 전용 ContextService로 중앙 검증하고, Disciple의 SHEPHERD_ONLY 기도제목은 작성 시점의 담당 리더 ID로 고정 격리해 상위 관리자까지 열람을 원천 차단했습니다.',
  },
  {
    category: '클라우드 비용 방어',
    problem: '컨테이너 이미지 누적과 취약점 스캔 기본 활성화로 발생하는 예상치 못한 클라우드 소액 과금',
    solution:
      'Artifact Registry 최신 1개 유지 정리 정책, 취약점 스캔 OFF, Cloud Run min=0/max=2, 예산 알림($1/$5)을 공통 체크리스트로 정착시켜 실운영 비용 0원을 검증했습니다.',
  },
  {
    category: '데이터 무결성 & 탈퇴',
    problem: '회원 탈퇴 시 외래키(FK) 참조 충돌이나 레거시 쇼핑몰 재고 차감 SQL 오타로 인한 데이터 불일치',
    solution:
      '탈퇴 시 참조 해제 → 디바이스 토큰 삭제 → 회원 삭제 → 빈 그룹 정리 순서를 트랜잭션으로 고정하고, 주문 재고 차감을 원자적 트랜잭션으로 재설계했습니다.',
  },
  {
    category: '통합웹 Read-Only 분리',
    problem: '1인 운영 통합 관리자 웹을 외부에 열었을 때의 공격 표면과 24시간 서버 유지 비용 문제',
    solution:
      '관리·라이센스 서명(Ed25519 개인키)은 외부 포트 0개인 로컬 환경에만 두고, 외부 포털은 Cloudflare Pages/Edge의 100% 읽기 전용 구조로 분리 설계했습니다.',
  },
];
