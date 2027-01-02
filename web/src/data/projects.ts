export type ProjectStatus = 'live' | 'developing' | 'planned';

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  aspect?: 'mobile' | 'desktop';
}

export interface ProjectGuideSection {
  heading: string;
  bullets: string[];
}

export interface LiveProject {
  slug: string;
  name: string;
  subtitle: string;
  status: 'live';
  category: string;
  summary: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  liveUrl: string;
  notionGuideUrl?: string;
  platforms: string[];
  pricingLabel: string;
  pricingDetail: string;
  oauthSummary: string;
  highlights: string[];
  guideSections: ProjectGuideSection[];
  stack: {
    backend: string[];
    frontend: string[];
    mobile: string[];
    infra: string[];
  };
  accessSteps: {
    web: string;
    android?: string;
    ios?: string;
    demoAccount?: string;
  };
  screenshots: ProjectScreenshot[];
}

export interface SimpleRoadmapProject {
  id: string;
  name: string;
  status: 'developing' | 'planned';
}

export interface UpcomingFeaturedProject {
  id: string;
  name: string;
  subtitle: string;
  statusLabel: string;
  category: string;
  pricingLabel: string;
  summary: string;
  platforms: string[];
  highlights: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Single Source of Truth — 운영 중 4종 상세 데이터 + 사용 가이드 통합
 */
export const LIVE_PROJECTS: LiveProject[] = [
  {
    slug: 'couple-hub',
    name: 'Couple Hub',
    subtitle: '우리 둘만의 할 일 · 일정 · 앨범 · 가계부',
    status: 'live',
    category: '라이프스타일 · 커플 유틸리티',
    summary:
      '연인·부부가 D-Day, 공동 할 일, 연간 12 버킷리스트, 카카오 장소 검색 캘린더, 하루 한 장 사진 앨범, 수입·지출 6개월 통계를 하나의 공간에서 나누는 웹(PWA) & Android 앱입니다.',
    accentColor: '#f43f5e',
    badgeBg: 'bg-rose-50 dark:bg-rose-950/60',
    badgeText: 'text-rose-700 dark:text-rose-300',
    liveUrl: 'https://couple.dreamik.dev',
    notionGuideUrl: 'https://app.notion.com/p/4433c260931881deb556d9071fff07cd',
    platforms: ['Web (PWA)', 'Android (API 36)'],
    pricingLabel: '웹 무료 · 앱 구매 영구',
    pricingDetail: '웹(PWA) 무료 이용 · 스토어 유료 앱 구매 시 커플 2인 영구 라이센스 자동 연동',
    oauthSummary: 'Google · 카카오 · 네이버 소셜 로그인(이메일·프로필 식별 정보만 사용)',
    highlights: [
      'Dreamik DIG v1.0 디자인 시스템 · Google/카카오/네이버 멀티 소셜 로그인 & 6자리 초대 코드',
      '공동 할 일(빠른 미루기 모달), 연간 12 버킷리스트, 커플 기념일 자동 캘린더·카카오 장소 검색',
      'Cloudflare R2 하루 1장 앨범 & 복수 항목 자동 합산 가계부·내역 수정·6개월 추이 차트',
      '개인별 맞춤 테마(7종 + HEX), 홈 위젯 투명도, 손글씨·고딕 글씨체 & Android v2.0+ 네이티브',
    ],
    guideSections: [
      {
        heading: '시작 및 커플 연결 방법',
        bullets: [
          'Google · 카카오 · 네이버 계정 중 원하는 방식으로 로그인합니다.',
          '한 사람이 커플을 생성하면 발급되는 6자리 초대 코드를 상대방이 입력해 즉시 연결합니다.',
          '초대 코드는 기본 숨김 처리되어 있으며, 필요 시 커플 설정에서 복사·공유·재발급할 수 있습니다.',
        ],
      },
      {
        heading: '핵심 메뉴 활용 가이드',
        bullets: [
          '홈 대시보드: D-Day, 다가오는 일정, 남은 할 일, 버킷리스트 달성률을 한눈에 보고 항목 클릭으로 바로 이동합니다.',
          '할 일 & 연간 12 버킷리스트: 담당자 지정, 마감일 빠른 미루기 모달, 연간 목표 달성을 함께 체크합니다.',
          '커플 캘린더: 기념일 자동 등록·하이라이트, 카카오 장소 검색·지도 선택기, 기간 일정(시작~종료일), 지역별 데이트 추천을 지원합니다.',
          '하루 한 장 앨범 & 가계부: 대표 사진 자동 리사이징 보관과 복수 항목 자동 합산 입력·내역 수정·고정비 일괄 반영·6개월 추이/카테고리 차트를 제공합니다.',
          '설정(일반 · 스타일 · 커플): 내 화면·위젯에만 적용되는 테마·투명도·글씨체 설정과 2단계 확인 회원 탈퇴를 지원합니다.',
        ],
      },
    ],
    stack: {
      backend: ['Kotlin 1.9', 'Spring Boot 3.3', 'Spring Data JPA', 'Spring Security OAuth2 · JWT'],
      frontend: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'Recharts', 'PWA'],
      mobile: ['Android Kotlin (API 36)', 'Chrome Custom Tabs', 'Edge-to-Edge', 'Home Widget'],
      infra: ['Google Cloud Run (도쿄)', 'TiDB Cloud Serverless', 'Cloudflare R2'],
    },
    accessSteps: {
      web: '브라우저에서 바로 접속 후 Google·카카오·네이버 계정으로 로그인합니다.',
      android: '안드로이드 전용 앱(APK/Play Store 예정) 또는 Chrome 메뉴 → 앱 설치(PWA)로 이용합니다.',
      ios: 'Safari에서 접속 → 하단 공유 버튼 → "홈 화면에 추가"로 앱처럼 실행합니다.',
    },
    screenshots: [
      {
        src: '/screenshots/couple-hub/login.png',
        title: '소셜 로그인',
        caption: 'Google · 카카오 · 네이버 로그인으로 간편 시작',
        aspect: 'mobile',
      },
      {
        src: '/screenshots/couple-hub/budget-chart.png',
        title: '가계부 카테고리 통계',
        caption: '월간 지출 분포를 도넛·막대 차트와 결제자별 요약으로 확인',
        aspect: 'mobile',
      },
      {
        src: '/screenshots/couple-hub/style-theme.png',
        title: '개인별 앱 테마 설정',
        caption: '로즈 핑크·피치 코랄 등 7종 프리셋과 커스텀 HEX 색상 지원',
        aspect: 'mobile',
      },
      {
        src: '/screenshots/couple-hub/style-widget-font.png',
        title: '위젯 투명도 & 글씨체',
        caption: '홈 위젯 배경 불투명도와 만세체·프리텐다드 등 개인별 글꼴 적용',
        aspect: 'mobile',
      },
    ],
  },
  {
    slug: 'disciple',
    name: 'Disciple',
    subtitle: '다중 교회 · 부서 · 소그룹 통합 신앙 플랫폼',
    status: 'live',
    category: '커뮤니티 · 교회 사역 플랫폼',
    summary:
      '여러 교회의 부서와 소그룹(목장·셀·교구·장 명칭 자유 설정)이 예배 공지, 주간 예배 출석·통계, 교회 교적부, 설교노트, 일일묵상, 기도제목, 모임 일정을 안전하게 나누는 웹(PWA) & Android 앱입니다.',
    accentColor: '#18181b',
    badgeBg: 'bg-zinc-100 dark:bg-zinc-800',
    badgeText: 'text-zinc-800 dark:text-zinc-200',
    liveUrl: 'https://disciple.dreamik.dev',
    notionGuideUrl: 'https://app.notion.com/p/4433c260931881c7be64c34a08bb7874',
    platforms: ['Web (PWA)', 'iPad · Desktop', 'Android (API 36)'],
    pricingLabel: '60일 무료 체험 · 미자립교회 영구 지원',
    pricingDetail: '신규 60일 무료 후 교회/부서 단위 월·년 연장 (미자립교회 영구 라이센스 지원 예정)',
    oauthSummary: 'Google 단일 로그인(이메일·프로필 식별 정보 사용, 부서 승인제 운영)',
    highlights: [
      'Dreamik DIG v1.0 라이트·다크 모드 & 교회→부서→소그룹 3단계 멀티테넌트 격리(호칭 자유 설정)',
      '카카오 채널 주보·공지 자동 가져오기, 스마트 장소 입력(최근 칩 · 네이버/카카오 링크 파싱)',
      '소그룹·부서 전체 일정 색상 구분(바이올렛/앰버), 주간 예배 출석·통계, 교회 교적부 & 리더만 기도제목 격리',
      '모바일 원핸드 UX + iPad/PC 좌측 사이드바 워크스페이스 + Android v3.0.0 네이티브 동기화',
    ],
    guideSections: [
      {
        heading: '가입 · 교회 참여 · 새 교회 개설',
        bullets: [
          'Google 계정으로 로그인한 뒤 기존 교회/부서를 선택하거나 부서 전용 초대 링크로 참여합니다.',
          '임원 승인 및 소그룹 배정이 완료되면 즉시 홈 대시보드와 모든 나눔 메뉴가 열립니다.',
          '외부 교회 관리자도 온보딩에서 "새 교회 개설 신청"을 통해 교회·부서·소그룹 명칭을 자유롭게 설정해 시작할 수 있습니다.',
        ],
      },
      {
        heading: '핵심 신앙·사역 기능 활용',
        bullets: [
          '예배 공지 & 출석·통계: 수요·금요·주일·특별예배 출석 일괄 체크 및 4주·월간 통계(카톡 보고·CSV)를 지원합니다.',
          '교회 교적부 (iPad·웹 대화면): 좌측 사이드바 워크스페이스에서 성도별 4주 출석, 이달의 생일자, 심방 기록을 관리합니다.',
          '설교 노트 & 일일 묵상: 개역개정/새번역 선택, 주차별 설교 노트, 월간 묵상 스탬프 달력을 제공합니다.',
          '기도제목 절대 격리: "리더만(SHEPHERD_ONLY)" 글은 작성자 본인과 작성 시점 담당 리더 외 임원·최고관리자까지 열람이 원천 차단됩니다.',
        ],
      },
    ],
    stack: {
      backend: ['Kotlin 1.9', 'Spring Boot 3.3', 'JPA + Flyway', 'Spring Security OAuth2 · JWT'],
      frontend: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'PWA'],
      mobile: ['Android Kotlin (API 36)', 'Chrome Custom Tabs', 'Edge-to-Edge'],
      infra: ['Google Cloud Run (도쿄)', 'TiDB Cloud Serverless', 'Cloud Scheduler'],
    },
    accessSteps: {
      web: '웹 주소로 접속하거나 부서 전용 초대 링크로 들어가 Google 로그인 후 소속 교회·부서를 선택합니다.',
      android: 'Disciple Android 앱(v3.0.0 · 다크모드/DIG 동기화) 설치 또는 Chrome 앱 설치(PWA)로 이용합니다.',
      ios: 'iPad/iPhone Safari에서 "홈 화면에 추가" 시 대화면 사역 워크스페이스로 쾌적하게 동작합니다.',
    },
    screenshots: [
      {
        src: '/screenshots/disciple/login.png',
        title: 'Disciple 시작 화면',
        caption: 'Google 단일 로그인 및 기존 교회 참여 / 새 교회 개설 신청',
        aspect: 'mobile',
      },
      {
        src: '/screenshots/disciple/home.png',
        title: '홈 대시보드 (v2.3.2)',
        caption: '올해의 표어·말씀 배너, 이번 주 예배, 오늘의 묵상, 주간 출석률 한눈에 보기',
        aspect: 'mobile',
      },
      {
        src: '/screenshots/disciple/worship-notice.png',
        title: '주간 예배 공지',
        caption: '주일 예배 본문·설교자·광고 요약 및 첨부 주보 이미지 확대 뷰어',
        aspect: 'mobile',
      },
      {
        src: '/screenshots/disciple/admin-dept.png',
        title: '부서 설정 & 표어 관리',
        caption: '부서 초대 링크, 소그룹 호칭 프리셋, 올해의 표어·말씀, 카카오채널 연동',
        aspect: 'desktop',
      },
    ],
  },
  {
    slug: 'grim-ilgi',
    name: '그림일기 (Grim-Ilgi)',
    subtitle: '내 Google Drive에 기록하는 감성 그림일기 화첩',
    status: 'live',
    category: '기록 · 감성 다이어리 PWA',
    summary:
      '개발자 서버에 데이터를 남기지 않고 본인 Google Drive에 안전하게 저장하는 무비용 감성 그림일기 웹·앱입니다. 주제별 멀티 사진첩 탭, 1:1 정사각형 달력, 365칸 연간 화첩, 연도·월 빠른 이동, 사진첩별 A4 PDF 출력, 커스텀 배경색·8개 언어를 지원합니다.',
    accentColor: '#7c3aed',
    badgeBg: 'bg-violet-50 dark:bg-violet-950/60',
    badgeText: 'text-violet-700 dark:text-violet-300',
    liveUrl: 'https://diary.dreamik.dev',
    notionGuideUrl: 'https://app.notion.com/p/4453c26093188135b91fddd8df9aa16c',
    platforms: ['Web (PWA)', 'Android Compose · iOS SwiftUI'],
    pricingLabel: '웹 무료 · 앱 구매 영구',
    pricingDetail: '웹(PWA) 무료 이용(본인 Google Drive 저장) · 스토어 유료 앱 구매 시 영구 라이센스 연동',
    oauthSummary: 'Google Identity Services + Google Drive 앱 전용 공간(drive.appdata)만 접근',
    highlights: [
      'Dreamik DIG v1.0 적용 · Google Drive(appDataFolder v2) + IndexedDB 주제별 멀티 사진첩 탭',
      '주간 7일 펼침 · 월간 1:1 정사각형 달력/그림 앨범 · 연간 365칸 화첩 & 헤더 연도·월 빠른 이동',
      '일간 즉석 폴라로이드 비율 · 주간/월간 A4 PDF · 연간 초고해상도 A2 포스터(2960×4186) 출력',
      '무료 한글 폰트 8종, 7종 테마·전체 배경색 연동·커스텀 배경색 HEX 피커, 8개 국어(RTL 포함)',
    ],
    guideSections: [
      {
        heading: '개인 Google Drive 안전 저장 & 멀티 사진첩',
        bullets: [
          '별도 회원가입 없이 Google 로그인만으로 시작하며, 모든 그림·일기는 개발자 서버가 아닌 본인 Google Drive 앱 전용 공간(appDataFolder)에만 저장됩니다.',
          '상단 "+ 사진첩 추가"로 주제별 사진첩(예: 그림일기, 말씀카드, 여행 기록)을 여러 개 만들고 탭으로 즉시 전환할 수 있으며, 같은 날짜에도 사진첩마다 독립 저장됩니다.',
          '같은 Google 계정으로 스마트폰·태블릿·PC 어디서든 접속하면 모든 사진첩·일기와 스타일 설정이 자동 동기화됩니다.',
        ],
      },
      {
        heading: '보기 전환 · A4 PDF 저장 · 스타일 설정',
        bullets: [
          '달력 날짜 클릭 또는 "+ 일기 쓰기"로 그림(투명 PNG/WebP 보존 자동 압축)과 줄노트 일기(실시간 글자 수 체크)를 기록합니다.',
          '주간(7일 펼침) · 월간(1:1 정사각형 달력 / 그림 앨범 전환) · 연간(365칸 썸네일 화첩) 보기와 헤더 연도·월 드롭다운으로 원하는 시점으로 바로 이동합니다.',
          '상단 PDF 버튼에서 주간·월간·연간 전용 A4 양식을 미리보고, 선택한 글꼴·테마 색상·현재 사진첩 이름이 반영된 PDF 파일로 저장합니다.',
          '스타일 설정에서 8개 언어, 무료 한글 폰트 8종, 7종 테마 프리셋과 페이지 전체 배경색 연동·커스텀 배경색 HEX 피커를 자유롭게 지정할 수 있습니다.',
        ],
      },
    ],
    stack: {
      backend: ['Serverless (No Backend)', 'Google Identity Services', 'Google Drive API'],
      frontend: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'html2canvas-pro · jsPDF'],
      mobile: ['vite-plugin-pwa', 'IndexedDB Cache', 'iOS/Android/PC 설치형 PWA'],
      infra: ['Firebase Hosting (정적 배포)', 'Cloudflare DNS (diary.dreamik.dev)'],
    },
    accessSteps: {
      web: 'https://diary.dreamik.dev 접속 → Google 계정 로그인만으로 즉시 기록을 시작합니다.',
      android: 'Chrome 상단 "앱 설치" 버튼으로 원클릭 설치합니다.',
      ios: 'Safari 공유 버튼 → "홈 화면에 추가"로 앱처럼 실행합니다.',
    },
    screenshots: [
      {
        src: '/screenshots/grim-ilgi/login.png',
        title: '시작 화면 & 8개 언어',
        caption: '초록우산 만세체 기본 적용 및 8개 국어 즉시 전환',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/grim-ilgi/month-calendar.png',
        title: '월간 1:1 정사각형 달력',
        caption: '한국 공휴일 자동 표시와 깔끔한 정사각형 그림 달력',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/grim-ilgi/month-album.png',
        title: '월간 그림 앨범 모드',
        caption: '일기 텍스트 없이 그 달의 그림만 화첩처럼 감상',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/grim-ilgi/week-view.png',
        title: '주간 7일 펼침 화첩',
        caption: '일~토 7일간의 그림과 일기 본문을 한눈에 확인',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/grim-ilgi/year-view.png',
        title: '연간 365칸 썸네일 화첩',
        caption: '1월 1일부터 12월 31일까지 한 해의 기록을 한 장에 모음',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/grim-ilgi/pdf-preview.png',
        title: 'A4 PDF 양식 미리보기',
        caption: '주간·월간·연간 전용 A4 인쇄 양식 선택 및 즉시 저장',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/grim-ilgi/settings.png',
        title: '스타일 · 폰트 · 언어 설정',
        caption: '8개 언어, 무료 폰트 8종, 7종 테마 및 커스텀 HEX 지원',
        aspect: 'desktop',
      },
    ],
  },
  {
    slug: 'zenclub-v1',
    name: 'ZENCLUB v1',
    subtitle: '패션 이커머스 스토어프론트 & 관리자 콘솔',
    status: 'live',
    category: '이커머스 · 풀스택 현대화',
    summary:
      '레거시 Spring MVC 쇼핑몰을 Java 21 · Spring Boot 3.4 · React 19로 전면 현대화한 패션 스토어입니다. 100% 오리지널 AI 스튜디오 화보, 쿠폰 주문, Chart.js 관리자 통계를 원클릭 데모로 바로 체험할 수 있습니다.',
    accentColor: '#0f172a',
    badgeBg: 'bg-slate-100 dark:bg-slate-800',
    badgeText: 'text-slate-800 dark:text-slate-200',
    liveUrl: 'https://zenclub.dreamik.dev',
    notionGuideUrl: 'https://app.notion.com/p/4463c260931881a29ed4ee72eab25bd1',
    platforms: ['Web (Responsive)', 'Admin Console'],
    pricingLabel: '포트폴리오 데모 공개',
    pricingDetail: '일반 회원 · 관리자 원클릭 체험 로그인 및 쿠폰 테스트 지원',
    oauthSummary: '이메일/JWT 로그인 + 원클릭 데모 체험(OAuth2 환경변수 확장 지원)',
    highlights: [
      'Dreamik DIG v1.0 디자인 시스템 · 라이트/다크 모드 · WCAG AA 접근성 및 XSS 보안 새니타이저 적용',
      '히어로 배너 · NEW/BEST · 카테고리 서브필터 · DB 연동 에디토리얼 룩북',
      '옵션 선택 · 장바구니 · 할인 쿠폰(ZEN10 / ZEN5000) · 원자적 재고 차감 주문',
      '관리자 콘솔: KPI 대시보드, 상품·주문·룩북 관리, Chart.js 4종 통계 & JSON/CSV/PDF 내보내기',
    ],
    guideSections: [
      {
        heading: '고객 스토어프론트 원클릭 체험',
        bullets: [
          '로그인 페이지에서 "일반 회원 체험" 버튼을 누르면 별도 가입 없이 즉시 쇼핑몰 기능을 체험할 수 있습니다.',
          '카테고리(OUTER·TOP·BOTTOM·SHOES·ACC)와 상품 상세에서 옵션을 고른 뒤 장바구니 → 주문서로 이동합니다.',
          '주문서 쿠폰 입력란에 ZEN10(10% 할인) 또는 ZEN5000(5,000원 할인)을 입력해 즉시 할인을 테스트해 보세요.',
        ],
      },
      {
        heading: '관리자 콘솔 체험 가이드',
        bullets: [
          '로그인 페이지에서 "관리자 체험"으로 로그인 후 상단 "관리자" 메뉴로 진입합니다.',
          'KPI 대시보드, 상품 등록·재고 수정, 주문 검색·상태 변경 및 JSON/CSV/PDF/인쇄 내보내기를 확인할 수 있습니다.',
          '통계 대시보드(Chart.js 4종 차트)와 시즌 룩북 등록/삭제가 고객 화면에 실시간 반영되는 흐름을 볼 수 있습니다.',
        ],
      },
    ],
    stack: {
      backend: ['Java 21 LTS', 'Spring Boot 3.4', 'Spring Security 6 (JWT)', 'JPA + Flyway', 'OpenAPI'],
      frontend: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'TanStack Query', 'Chart.js'],
      mobile: ['Responsive Mobile Storefront'],
      infra: ['Vercel (Frontend)', 'Render Docker (Backend)', 'Neon PostgreSQL 16'],
    },
    accessSteps: {
      web: 'https://zenclub.dreamik.dev 접속 후 로그인 화면에서 원클릭 체험 버튼을 누르세요.',
      demoAccount: '일반 회원(user@zenclub.demo) · 관리자(admin@zenclub.demo) 원클릭 지원 / 쿠폰: ZEN10, ZEN5000',
    },
    screenshots: [
      {
        src: '/screenshots/zenclub/home.png',
        title: '스토어프론트 홈',
        caption: '오리지널 AI 스튜디오 시즌 화보 배너 및 상단 내비게이션',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/zenclub/home-products.png',
        title: 'NEW & BEST 상품 그리드',
        caption: '에디토리얼 피처와 신규·베스트 패션 상품 큐레이션',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/zenclub/category.png',
        title: '카테고리 & 서브필터',
        caption: 'OUTER·TOP·BOTTOM·SHOES·ACC 세부 필터 및 정렬',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/zenclub/product-detail.png',
        title: '상품 상세 & 옵션',
        caption: '컬러·사이즈·수량 선택, 장바구니·바로 주문 및 리뷰',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/zenclub/checkout.png',
        title: '주문서 & 쿠폰 적용',
        caption: '배송 정보 입력 및 ZEN10 / ZEN5000 쿠폰 즉시 할인 계산',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/zenclub/admin-home.png',
        title: '관리자 콘솔 홈',
        caption: '매출·주문·회원·상품 KPI 카드 및 3×3 빠른 관리 허브',
        aspect: 'desktop',
      },
      {
        src: '/screenshots/zenclub/admin-analytics.png',
        title: '관리자 통계 대시보드',
        caption: 'Chart.js 기반 등록 제품·주문 상태·월별 추이 4종 차트',
        aspect: 'desktop',
      },
    ],
  },
];

/**
 * 출시 임박 프리뷰 상세 공개 대상 (정식 오픈 전 핵심 기능 및 라이센스 정책 안내)
 */
export const UPCOMING_FEATURED_PROJECTS: UpcomingFeaturedProject[] = [
  {
    id: 'cawoon',
    name: 'Cawoon - 카운',
    subtitle: '멀티매장 소규모 개인 카페 통합 운영 플랫폼',
    statusLabel: '출시 임박 · Pre-Release',
    category: 'F&B · 매장 POS · 본사 운영',
    pricingLabel: '매장별 월 · 년 라이센스',
    summary:
      '주문·제조(레시피/KDS)·재고 자동 차감·테이블 QR 주문·고객 4단계 리텐션·본사 직무별 2단계 전자결재까지 하나로 연결하는 멀티매장 카페 운영 시스템입니다.',
    platforms: ['Web · Kiosk · KDS · DID', 'Windows (Tauri v2)', 'Android (API 36)', 'Wear OS'],
    highlights: [
      '매장 키오스크 · 테이블 QR · KDS/DID · 직원 모바일 · 본사 통합 콘솔 실시간 STOMP WebSocket 동기화',
      '퇴사 직원 즉시 권한 차단 및 활성 WebSocket·리프레시 토큰 강제 무효화 보안 구조',
      '내부망(LAN) 미니PC 오프라인 단독 운영 및 클라우드(Cloud Run + Redis Pub/Sub) 하이브리드 배포',
      'Ed25519 서명 오프라인 라이센스 지원 · 매장별 월/년 구독 관리 (Dreamik License Hub 연동)',
    ],
  },
];

/**
 * 요청 정책: 출시 임박 외 개발 중 / 기획 중 프로젝트는 외부에 이름만 깔끔하게 표시
 */
export const DEVELOPING_PROJECTS: SimpleRoadmapProject[] = [
  { id: 'cawoon', name: 'Cawoon - 카운', status: 'developing' },
  { id: 'laterite-v1', name: 'Laterite v1 (WeWorkTogether)', status: 'developing' },
  { id: 'k-work-copilot', name: '국취 코파일럿 (K-Work Counselor Copilot)', status: 'developing' },
];

export const PLANNED_PROJECTS: SimpleRoadmapProject[] = [
  { id: 'alt-school', name: '미인가 대안학교 학적 시스템', status: 'planned' },
  { id: 'gyochelin', name: '교슐랭 가이드', status: 'planned' },
  { id: 'christian-archive', name: 'christianArchive', status: 'planned' },
];

export const COMMON_FAQS: FaqItem[] = [
  {
    question: '처음 접속할 때 몇 초 정도 로딩이 걸리는 경우가 있나요?',
    answer:
      'Couple Hub · Disciple · ZENCLUB 백엔드는 비용 효율을 위해 미사용 시 서버가 절전 상태로 전환됩니다. 첫 요청 시 5~20초가량 깨어난 뒤에는 0.1~0.4초 이내로 빠르게 동작합니다.',
  },
  {
    question: '회원 탈퇴 시 내 데이터는 어떻게 처리되나요?',
    answer:
      'Couple Hub와 Disciple은 앱 내 설정 화면에서 2단계 확인 후 즉시 회원 탈퇴 및 연관 토큰 정리를 지원합니다. 그림일기는 사용자 본인 Google Drive에만 저장되므로 직접 관리·삭제할 수 있습니다.',
  },
  {
    question: 'Couple Hub와 그림일기의 앱 구매 영구 라이센스는 어떻게 연동되나요?',
    answer:
      'Google Play 또는 App Store에서 유료 앱(또는 일회성 인앱 결제)을 구매하면 구매 영수증을 통해 영구 라이센스(LIFETIME)가 연동됩니다. 특히 Couple Hub는 커플 중 1명만 구매해도 두 사람 모두 영구 혜택이 적용되도록 설계하고 있습니다.',
  },
  {
    question: 'Disciple 라이센스 및 미자립교회 영구 지원은 어떻게 운영되나요?',
    answer:
      '신규 교회·부서는 60일 무료 체험 후 교회 또는 부서 단위로 월·년 연장하는 구조를 준비 중이며, 재정적으로 어려운 미자립교회는 별도 확인을 거쳐 영구 무료 라이센스를 지원할 예정입니다.',
  },
  {
    question: '개발 중·기획 중 프로젝트는 언제 상세 내용이 공개되나요?',
    answer:
      '현재 내부 완성도와 보안 검증을 진행 중이며, 실서버 배포와 테스트가 끝나는 순서대로 Apps 메뉴에 상세 소개와 스크린샷이 공개됩니다.',
  },
];
