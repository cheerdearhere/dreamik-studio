# Dreamik Studio Design Interface Guidelines (DIG v1.0)

> **참고 기준**: Apple Human Interface Guidelines (HIG) · Google Material Design 3 (M3) · Microsoft UI Design Guidelines (Win32 / Fluent)  
> **적용 대상**: `dreamik.dev` (Dreamik Studio 통합 포털) 및 전 제품군 (`Couple Hub`, `Disciple`, `그림일기`, `ZENCLUB v1`, 향후 `Cawoon` · `Laterite v1`)  
> **버전**: v1.0 (2027-01-02)

---

## 1. 핵심 설계 철학 (3대 가이드라인 통합 5대 원칙)

Apple HIG·Google M3·Microsoft UI 가이드라인의 공통 핵심을 **1인 풀스택 웹·PWA·Android WebView 환경**에 맞게 5가지 원칙으로 정리합니다.

| # | 원칙 | 출처 기반 | Dreamik 제품군 적용 기준 |
|---|---|---|---|
| **1** | **명확성과 콘텐츠 우선 (Clarity & Deference)** | Apple HIG · MS UI | 장식보다 사용자가 해야 할 일(기록·일정·예배·주문·조회)을 최우선에 둡니다. 모든 화면은 3초 안에 핵심 행동(Primary CTA) 1개가 눈에 들어와야 합니다. |
| **2** | **토큰 기반 표면 계층 (Tonal Depth & Tokens)** | Material 3 · HIG | 그림자 남발 대신 **배경(Canvas) → 카드(Surface) → 강조/모달(Elevated)**의 명도·테두리 차이로 계층을 표현하고, 원시 색상 대신 시맨틱 CSS 변수 토큰만 사용합니다. |
| **3** | **적응형 레이아웃과 안전 영역 (Adaptive & Safe Area)** | Material 3 · HIG | 모바일 원핸드(Compact) → 태블릿(Medium) → 데스크톱(Expanded)을 하나의 설계로 대응하고, Android API 36 Edge-to-Edge 및 iOS 노치 Safe Area를 항상 보호합니다. |
| **4** | **포용적 접근성과 키보드 우선 (Accessibility & Keyboard-First)** | MS UI · M3 · HIG | 명암비 WCAG AA(본문 4.5:1 / UI 3:1), 터치 영역 **최소 44×44px(모바일 권장 48px)**, `:focus-visible` 고대비 링, `Tab`/`Esc`/화살표 키 완전 탐색, `prefers-reduced-motion`을 기본 준수합니다. |
| **5** | **예측 가능한 피드백과 실수 방지 (Predictability & Safety)** | MS UI · HIG | 모든 클릭·저장에 즉각적 시각 피드백(State Layer / Loading / Toast)을 제공하고, 삭제·탈퇴·권한 차단 등 파괴적 작업은 반드시 2단계 확인과 명확한 결과 안내를 거칩니다. |

---

## 2. 디자인 토큰 시스템 (Material 3 + HIG Semantic Tokens)

원시 색상(`bg-[#faf9f7]`, `bg-rose-50` 등)을 컴포넌트마다 하드코딩하지 않고, **라이트(기본) · 다크 모드 모두 자동 대응되는 3단계 토큰**을 사용합니다.

### 2.1 Surface & Ink 계층 (기본 테마: Light)
| 역할 (Role) | CSS 토큰 | Light (기본) | Dark | 용도 |
|---|---|---|---|---|
| **Canvas** | `--surface-canvas` | `#faf9f7` | `#0c0a09` | 페이지 최하단 바탕 |
| **Surface (Card)** | `--surface-card` | `#ffffff` | `#1c1917` | 기본 카드·패널·푸터 |
| **Surface Subtle** | `--surface-subtle` | `#f5f5f4` | `#292524` | 칩·태그·이미지 프레임·보조 영역 |
| **Surface Elevated** | `--surface-elevated` | `rgba(255,255,255,0.92)` | `rgba(12,10,9,0.90)` | 스티키 헤더·모달·라이트박스 |
| **Ink Primary** | `--ink-primary` | `#0c0a09` | `#fafaf9` | 제목·핵심 수치·강조 텍스트 |
| **Ink Secondary** | `--ink-secondary` | `#57534e` | `#d6d3d1` | 본문 설명·보조 문구 (대비 ≥ 4.5:1) |
| **Ink Muted** | `--ink-muted` | `#78716c` | `#a8a29e` | 메타 정보·캡션·날짜 |
| **Border Subtle** | `--border-subtle` | `#e7e5e4` | `#292524` | 카드 기본 구분선 |
| **Border Strong** | `--border-strong` | `#d6d3d1` | `#44403c` | 입력창·보조 버튼 외곽선 |
| **Primary Action** | `--action-primary-bg` / `-fg` | `#1c1917` / `#ffffff` | `#f5f5f4` / `#0c0a09` | 주요 CTA 버튼 · 활성 탭 |
| **Focus Ring** | `--focus-ring` | `#2563eb` | `#60a5fa` | 키보드 `:focus-visible` 외곽선 (2px) |

### 2.2 상태(Semantic Status) 토큰 — 라이트/다크 양쪽 대비 보장
- **Success (운영 중 · 완료)**: Light `bg-emerald-50 text-emerald-800` / Dark `bg-emerald-950/60 text-emerald-300`
- **Warning (개발 중 · 주의)**: Light `bg-amber-50 text-amber-900` / Dark `bg-amber-950/50 text-amber-300`
- **Danger (삭제 · 차단 · 오류)**: Light `bg-rose-50 text-rose-800` / Dark `bg-rose-950/60 text-rose-300`
- **Info (안내 · 배지)**: Light `bg-sky-50 text-sky-800` / Dark `bg-sky-950/60 text-sky-300`

> **원칙**: 데이터 파일(`projects.ts` 등)에 라이트 전용 색상 클래스(`bg-rose-50 text-rose-700`)만 단독으로 넣지 않고, 반드시 다크모드 짝(`dark:bg-rose-950/60 dark:text-rose-300`) 또는 시맨틱 variant(`rose | violet | slate | zinc`)를 매핑합니다.

---

## 3. 타이포그래피 & 한글 가독성 규칙 (HIG Dynamic Type + M3 Type Scale)

- **기본 서체**: `Pretendard Variable`, `Pretendard`, 시스템 산세리프 (`-apple-system`, `Segoe UI`, `Roboto`)
- **한글 줄바꿈 불변 규칙**: `body`에 `word-break: keep-all; overflow-wrap: break-word;` 필수 유지. `flex`/`inline-flex` 안에 일반 텍스트와 `<strong>`을 섞을 때는 반드시 단일 `<span>`으로 감쌉니다.
- **본문 행 길이**: 긴 설명·가이드·약관 문단은 `max-w-3xl` (~65~75자/줄) 이내로 제한해 눈의 피로를 줄입니다.

| 스케일 | 크기 / 행간 | 굵기 | 용도 |
|---|---|---|---|
| **Display** | `30px` (모바일) → `48px` (데스크톱) / `1.15` | `800` | Hero 메인 헤드라인 (`h1`) |
| **Title L** | `24px` → `30px` / `1.25` | `800` | 섹션 제목 (`h2`) |
| **Title M** | `18px` → `20px` / `1.35` | `700` | 카드·모달 제목 (`h3`) |
| **Body L** | `16px` → `18px` / `1.65` | `400` | 페이지 도입 요약문 |
| **Body M** | `14px` / `1.65` | `400` | 기본 본문·설명·목록 |
| **Label / UI** | `13px~14px` / `1.2` | `600` | 버튼·탭·내비게이션 |
| **Caption** | `12px` / `1.4` | `500~600` | 배지·카테고리·메타 *(11px 미만 사용 지양)* |

---

## 4. 공간(Spacing) · 적응형 레이아웃 · 안전 영역 (M3 Adaptive + HIG Layout)

- **4px / 8px 배수 그리드**: 내부 패딩 `16px(p-4)` / `24px(p-6)`, 카드 간격 `16px~24px`, 섹션 간격 `48px~64px`.
- **3단계 브레이크포인트 (Material 3 Window Size Classes 대응)**:
  - **Compact (`< 640px`, 스마트폰)**: 단일 컬럼, 하단/드로어 내비게이션, 엄지 도달 범위 우선, 모든 클릭 요소 최소 **44×44px**.
  - **Medium (`640px ~ 1023px`, 태블릿 · iPad)**: 2컬럼 카드 그리드, 여유 여백 `px-6`.
  - **Expanded (`≥ 1024px`, 데스크톱)**: 최대 폭 `max-w-6xl (1152px)`, 상단 글로벌 네비게이션 + 마스터-디테일/좌측 사이드바 워크스페이스(Disciple 등).
- **Android WebView / iOS PWA 불변 규칙**:
  - 모든 모달·라이트박스는 `createPortal(..., document.body)`로 렌더링하고, 흐림 배경(`backdrop-blur`)과 스크롤 래퍼(`overflow-y-auto overscroll-contain`)를 분리합니다 (`max-h-[*vh]` 내부 클리핑 금지).
  - `min-h-screen` 대신 `min-h-full` 또는 `fixed inset-0`을 사용합니다.

---

## 5. 인터랙션 · 상태 계층 · 모션 (M3 State Layers + MS Predictable UI + HIG Motion)

### 5.1 컨트롤 상태 5단계 (모든 버튼·링크·카드 공통)
1. **Default**: 역할별 위계 구분 — 한 영역에 **Primary 버튼은 최대 1개**, 나머지는 Secondary(Outline) 또는 Ghost(Text)로 배치.
2. **Hover**: 미세한 배경 명도 변화(State Layer 6~8%) 또는 테두리 강조 (`150ms ease-out`).
3. **Active (Pressed)**: 즉각적 눌림 피드백(`active:scale-[0.98]`), 촉각적 응답감 제공.
4. **Focus Visible**: 키보드 `Tab` 이동 시 모든 인터랙티브 요소에 **2px 고대비 포커스 링(`outline-offset: 2px`)** 필수 표시.
5. **Disabled / Loading**: 투명도 `50%` + `cursor-not-allowed` + 진행 중 텍스트/스피너 표시(중복 클릭 방지).

### 5.2 모션 원칙 & 동작 줄이기 대응
- **빠르고 목적 있는 전환**: UI 상태 전환은 `150ms~200ms`, 카드·모달 진입은 `200ms~250ms` 이내 (`ease-out`).
- **접근성 필수 (`prefers-reduced-motion: reduce`)**: OS에서 동작 줄이기를 켠 사용자에게는 모든 `transition`, `animation`, `hover:-translate-y`, `scale` 효과를 즉시 비활성화합니다.

---

## 6. 접근성 & 실수 방지 체크리스트 (WCAG 2.1 AA · MS UI · HIG)

- [ ] **Skip to Content**: 페이지 최상단에 키보드 전용 `본문으로 건너뛰기` 링크 제공 (`#main-content`)
- [ ] **터치 타겟**: 모든 버튼·아이콘 토글·모바일 메뉴 항목 최소 **44×44px** (`min-h-11 min-w-11`)
- [ ] **명암비**: 일반 텍스트 `≥ 4.5:1`, 큰 제목·UI 경계선·아이콘 `≥ 3.0:1` (라이트 & 다크 모두 검증)
- [ ] **모달·드로어 키보드 제어**: `Escape`로 닫기, 열림 시 내부로 포커스 이동, 닫힘 시 트리거로 포커스 복원, 배경 스크롤 잠금
- [ ] **외부 링크 명확성**: 새 탭(`target="_blank"`)으로 열리는 링크는 아이콘(`ExternalLink`)과 `rel="noopener noreferrer"` + 스크린리더 안내 제공
- [ ] **파괴적 작업 보호**: 삭제·탈퇴·권한 해제 등은 2단계 확인 + 되돌리기 불가 여부 명시 + 완료/실패 명확한 피드백
- [ ] **체감 속도**: 절전 서버(Cloud Run/Render) 첫 호출 시 로딩 안내 문구·스켈레톤 제공, 이미지는 `loading="lazy"` + 명시적 비율 유지

---

## 7. `dreamik.dev` (Dreamik Studio) 현재 진단 & 적용 로드맵

현재 `dreamik.dev` 코드를 위 가이드라인으로 전수 점검한 결과, 기본 뼈대는 깔끔하지만 **7가지 구체적 개선 포인트**를 바로 적용할 수 있습니다.

| 우선순위 | 개선 항목 | 현재 상태 (`dreamik.dev`) | 적용 방안 |
|---|---|---|---|
| **P0** | **다크모드 배지 대비 수정** | `projects.ts`의 `badgeBg/badgeText`가 라이트 전용(`bg-rose-50 text-rose-700`)이라 다크모드에서 밝은 덩어리로 떠 보임 | 시맨틱 배지 토큰(라이트+다크 짝)으로 교체 |
| **P0** | **전역 `:focus-visible` & Skip Link** | `본문으로 건너뛰기` 없음, 요소별 포커스 링 미통일 | `Layout.tsx`에 Skip Link + `main#main-content` 추가, `index.css`에 전역 `:focus-visible` 링 정의 |
| **P0** | **`prefers-reduced-motion` 대응** | 호버 확대/이동 애니메이션이 OS 동작 줄이기 설정 무시 | `index.css`에 `@media (prefers-reduced-motion: reduce)` 전역 보호 규칙 추가 |
| **P1** | **터치 타겟 44×44px 준수** | 헤더 다크모드 버튼(`p-2` ≈ 34px), 모바일 메뉴 버튼, 카드 소형 버튼(`py-2 text-xs` ≈ 32px) 미달 | 핵심 버튼·아이콘 토글 `min-h-11 min-w-11` 또는 `py-2.5` 이상으로 상향 |
| **P1** | **모바일 메뉴 & 라이트박스 접근성** | 모바일 메뉴 `Esc`/바깥 클릭 닫기 미지원, `ImageLightbox` 열림 시 포커스 이동·복원 미적용 | `Escape` 닫기, 백드롭 클릭 닫기, 라이트박스 포커스 진입·복원 및 바디 스크롤 잠금 추가 |
| **P1** | **시맨틱 CSS 토큰 + 촉감 피드백** | `index.css`에 토큰 미정의, 버튼 `active:scale-[0.98]` 미통일 | `index.css`에 시맨틱 CSS 변수 정의 + 주요 CTA/카드에 `active:scale-[0.98]` 통일 |
| **P2** | **공개 디자인 가이드 페이지 (선택)** | 가이드라인이 로컬 `.md` 문서에만 존재 | 원할 경우 `dreamik.dev/design` 페이지로 인터랙티브 컬러/타이포/원칙 문서 공개 |
