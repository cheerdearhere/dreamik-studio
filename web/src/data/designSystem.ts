export interface DesignPrinciple {
  number: string;
  title: string;
  english: string;
  sources: string[];
  summary: string;
  enforcement: string;
}

export interface TokenSwatch {
  name: string;
  cssVar: string;
  lightHex: string;
  darkHex: string;
  usage: string;
}

export interface TypographySample {
  role: string;
  spec: string;
  className: string;
  sample: string;
}

export interface BreakpointRule {
  tier: string;
  range: string;
  columns: string;
  navigation: string;
  notes: string;
}

export const DESIGN_REFERENCES = [
  {
    name: 'Apple Human Interface Guidelines',
    short: 'Apple HIG',
    focus: '명확성 · 콘텐츠 우선 · 계층 · 44pt 터치 · Safe Area · 동작 배려',
    url: 'https://developer.apple.com/design/human-interface-guidelines',
  },
  {
    name: 'Google Material Design 3',
    short: 'Material 3',
    focus: '시맨틱 토큰 · Tonal Surface · Adaptive 레이아웃 · State Layer · 48dp 터치',
    url: 'https://m3.material.io/',
  },
  {
    name: 'Microsoft UI Design Guidelines',
    short: 'Microsoft UI',
    focus: '시각적 위계 · 키보드 우선 탐색 · 예측 가능한 피드백 · 파괴적 작업 보호',
    url: 'https://learn.microsoft.com/en-us/windows/win32/uxguide/guidelines',
  },
] as const;

export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  {
    number: '01',
    title: '명확성과 콘텐츠 우선',
    english: 'Clarity & Deference',
    sources: ['Apple HIG', 'Microsoft UI'],
    summary:
      '장식보다 사용자가 지금 해야 할 핵심 작업(기록·일정·예배·주문·조회)을 최우선에 둡니다. 모든 화면은 3초 안에 주요 행동(Primary CTA) 1개가 분명하게 드러나야 합니다.',
    enforcement: '영역당 Primary CTA 최대 1개 제한 · 불필요한 장식 배제 · 한글 word-break: keep-all 유지',
  },
  {
    number: '02',
    title: '토큰 기반 표면 계층',
    english: 'Tonal Depth & Semantic Tokens',
    sources: ['Material 3', 'Apple HIG'],
    summary:
      '그림자를 과도하게 쌓는 대신 Canvas → Card → Subtle → Elevated의 명도와 테두리 차이로 계층을 표현하고, 원시 색상 대신 시맨틱 토큰을 사용합니다.',
    enforcement: 'CSS 변수(--surface-*, --ink-*, --border-*) 표준화 · 기본 Light + Dark 모드 대비 자동 보장',
  },
  {
    number: '03',
    title: '적응형 레이아웃 & 안전 영역',
    english: 'Adaptive & Safe Area',
    sources: ['Material 3', 'Apple HIG'],
    summary:
      '스마트폰(Compact), 태블릿·iPad(Medium), 데스크톱(Expanded)을 하나의 설계로 자연스럽게 확장하며 모바일 시스템 바·노치 안전 영역을 침범하지 않습니다.',
    enforcement: 'Portal 모달 분리 · Android API 36 Edge-to-Edge 대응 · min-h-full 기반 레이아웃',
  },
  {
    number: '04',
    title: '포용적 접근성과 키보드 우선',
    english: 'Accessibility & Keyboard-First',
    sources: ['Microsoft UI', 'Material 3', 'Apple HIG'],
    summary:
      '마우스·터치뿐 아니라 키보드(Tab, Enter, Esc, 화살표)와 스크린리더 사용자도 막힘 없이 탐색할 수 있어야 하며, OS의 동작 줄이기 설정을 존중합니다.',
    enforcement: '최소 44×44px 터치 타겟 · WCAG AA 명암비 · 전역 :focus-visible 링 · Skip Link · Reduced Motion',
  },
  {
    number: '05',
    title: '예측 가능한 피드백과 실수 방지',
    english: 'Predictability & Safety',
    sources: ['Microsoft UI', 'Apple HIG'],
    summary:
      '모든 상호작용에 즉각적인 시각·촉감 피드백(Hover · Active · Loading)을 제공하고, 삭제·탈퇴·차단 같은 파괴적 작업은 2단계 확인으로 실수를 막습니다.',
    enforcement: 'active:scale-[0.98] 촉감 피드백 · 모달 포커스 진입/복원 · 파괴적 작업 2단계 확인 원칙',
  },
];

export const SURFACE_TOKENS: TokenSwatch[] = [
  {
    name: 'Surface Canvas',
    cssVar: '--surface-canvas',
    lightHex: '#faf9f7',
    darkHex: '#0c0a09',
    usage: '페이지 최하단 기본 바탕',
  },
  {
    name: 'Surface Card',
    cssVar: '--surface-card',
    lightHex: '#ffffff',
    darkHex: '#1c1917',
    usage: '카드 · 패널 · 푸터 컨테이너',
  },
  {
    name: 'Surface Subtle',
    cssVar: '--surface-subtle',
    lightHex: '#f5f5f4',
    darkHex: '#292524',
    usage: '칩 · 태그 · 이미지 프리뷰 배경',
  },
  {
    name: 'Ink Primary',
    cssVar: '--ink-primary',
    lightHex: '#0c0a09',
    darkHex: '#fafaf9',
    usage: '제목 · 핵심 수치 · 본문 강조',
  },
  {
    name: 'Primary Action',
    cssVar: '--action-primary-bg',
    lightHex: '#1c1917',
    darkHex: '#f5f5f4',
    usage: '주요 CTA 버튼 · 활성 메뉴',
  },
  {
    name: 'Focus Ring',
    cssVar: '--focus-ring',
    lightHex: '#2563eb',
    darkHex: '#60a5fa',
    usage: '키보드 :focus-visible 고대비 외곽선',
  },
];

export const TYPOGRAPHY_SAMPLES: TypographySample[] = [
  {
    role: 'Display (Hero H1)',
    spec: '30px → 48px · ExtraBold(800) · Leading 1.15',
    className: 'text-2xl font-extrabold tracking-tight sm:text-3xl',
    sample: '실제로 쓰이고 자라는 웹·앱 서비스 허브',
  },
  {
    role: 'Title L (Section H2)',
    spec: '24px → 30px · ExtraBold(800) · Leading 1.25',
    className: 'text-xl font-extrabold tracking-tight sm:text-2xl',
    sample: '지금 바로 사용할 수 있는 4개 서비스',
  },
  {
    role: 'Title M (Card H3)',
    spec: '18px → 20px · Bold(700) · Leading 1.35',
    className: 'text-lg font-bold',
    sample: '다중 교회 · 부서 · 소그룹 통합 신앙 플랫폼',
  },
  {
    role: 'Body M (Default)',
    spec: '14px · Regular(400) · Leading 1.65 · max-w-3xl',
    className: 'max-w-3xl text-sm leading-relaxed text-stone-600 dark:text-stone-300',
    sample:
      'Pretendard Variable과 word-break: keep-all 규칙을 기본 적용해 한글 단어가 어색하게 중간에서 끊어지지 않도록 보호합니다.',
  },
  {
    role: 'Caption / Meta',
    spec: '12px · Medium~SemiBold · Contrast ≥ 4.5:1',
    className: 'text-xs font-semibold text-stone-500 dark:text-stone-400',
    sample: '운영 중 (Live) · Google Cloud Run 도쿄 · 완전 무료',
  },
];

export const BREAKPOINT_RULES: BreakpointRule[] = [
  {
    tier: 'Compact (스마트폰)',
    range: '< 640px',
    columns: '1컬럼 수직 스택',
    navigation: '상단 헤더 + 풀폭 드로어 (Esc / 백드롭 닫기)',
    notes: '엄지 도달 범위 우선 · 모든 클릭 컨트롤 최소 44×44px 보장',
  },
  {
    tier: 'Medium (태블릿 · iPad)',
    range: '640px ~ 1023px',
    columns: '2컬럼 카드 그리드',
    navigation: '여유 패딩(px-6) + 드로어/사이드바 전환',
    notes: 'Disciple 교적부 등 대화면 마스터-디테일 탐색 최적화',
  },
  {
    tier: 'Expanded (데스크톱)',
    range: '≥ 1024px',
    columns: '2~3컬럼 · max-w-6xl (1152px)',
    navigation: '상단 글로벌 내비게이션 + 유틸리티 액션',
    notes: '키보드 Tab 순서 · Hover 상태 레이어 · 긴 문단 max-w-3xl 제한',
  },
];

export const A11Y_CHECKLIST = [
  '페이지 최상단 키보드 전용 "본문으로 건너뛰기(Skip to Content)" 제공',
  '모든 인터랙티브 요소에 2px 고대비 :focus-visible 링 일괄 적용',
  '버튼·아이콘 토글·모바일 메뉴 항목 최소 44×44px 터치 타겟 확보',
  '라이트(기본) · 다크 모드 양쪽에서 WCAG AA 명암비(4.5:1 / 3:1) 준수',
  '모달·라이트박스 열림 시 포커스 진입, Esc/화살표 제어, 닫힘 시 포커스 복원 및 배경 스크롤 잠금',
  'OS "동작 줄이기(prefers-reduced-motion: reduce)" 활성화 시 모든 모션 자동 비활성화',
  'Android WebView API 36 Portal 모달 분리 규칙 및 외부 링크 rel="noopener noreferrer" 준수',
] as const;
