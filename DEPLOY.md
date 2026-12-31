# Dreamik Studio 배포 & 커스텀 도메인 연결 가이드 (`DEPLOY.md`)

`dreamik-studio/web`은 백엔드 서버가 필요 없는 정적 SPA/웹 포털로, **Cloudflare Pages(월 0원 · 트래픽 무제한)**에 배포하고 **커스텀 도메인(옵션 B)**을 연결하는 것이 가장 효율적입니다.

---

## 1. GitHub Private 저장소 생성 & 푸시

1. GitHub에 `cheerdearhere/dreamik-studio` (Private) 저장소를 생성하고 로컬 코드를 푸시합니다.
2. `web/src/data/siteConfig.ts`에서 구매한 커스텀 도메인(예: `https://dreamik.kr`)과 공개 연락 이메일을 업데이트합니다.

---

## 2. Cloudflare Pages 자동 배포 연결 (`$0/월`)

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 저장소 `cheerdearhere/dreamik-studio` 선택
3. 빌드 설정:
   - **Production branch**: `main`
   - **Root directory**: `web`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version 환경변수**: `NODE_VERSION = 20`
4. **Save and Deploy** 클릭 → 1분 내 `https://dreamik-studio.pages.dev`로 최초 배포 완료!
   - `web/public/_redirects` (`/* /index.html 200`)가 포함되어 있어 `/apps/couple-hub`, `/docs`, `/privacy` 등 모든 경로 새로고침이 정상 동작합니다.

---

## 3. 커스텀 도메인 연결 (옵션 B)

1. 도메인 등록기관(Cloudflare Registrar `.com` 추천 또는 국내 `.kr` 등록기관)에서 원하는 도메인 구매 (예: `dreamik.kr` 또는 `dreamik.dev`).
2. Cloudflare Dashboard → **Websites → Add a site**로 도메인을 등록하고, 도메인 구매처의 네임서버(NS)를 Cloudflare 네임서버 2개로 변경합니다. *(Cloudflare Registrar에서 직접 구매 시 자동 완료)*
3. **Workers & Pages → `dreamik-studio` → Custom domains → Set up a custom domain**:
   - 루트 도메인(`dreamik.kr`) 및 `www.dreamik.kr` 추가 → SSL 인증서(HTTPS) 자동 발급.
4. **(선택) 각 운영 앱 서브도메인 통일**:
   - `couple.dreamik.kr` → Cloud Run `couple-hub` 커스텀 도메인 매핑
   - `disciple.dreamik.kr` → Cloud Run `disciple` 커스텀 도메인 매핑
   - `diary.dreamik.kr` → Firebase Hosting / Cloudflare Pages `grim-ilgi` 매핑
   - `zenclub.dreamik.kr` → Vercel `zenclub-v1` 매핑
   - *(서브도메인 연결 시 Google/Kakao/Naver OAuth 콘솔의 리디렉션 URI·자바스크립트 원본에도 새 도메인 추가 필수)*

---

## 4. 검색엔진(SEO) & 무료 방문자 통계 연결

- **Cloudflare Web Analytics**: Cloudflare Pages 설정 → Metrics → Enable Web Analytics (`$0`, 쿠키 배너 불필요).
- **Google Search Console** & **네이버 서치어드바이저**: 커스텀 도메인 소유권 확인(DNS TXT 레코드 1줄 추가) 후 등록.
