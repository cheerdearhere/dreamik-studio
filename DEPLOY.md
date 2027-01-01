# Dreamik Studio 배포 & 커스텀 도메인 연결 가이드 (`DEPLOY.md`)

`dreamik-studio/web`은 백엔드 서버가 필요 없는 정적 SPA/웹 포털로, **Cloudflare Pages(월 0원 · 트래픽 무제한)**에 배포하고 **커스텀 도메인(옵션 B)**을 연결하는 것이 가장 효율적입니다.

---

## 1. GitHub Private 저장소 생성 & 푸시

1. GitHub에 `cheerdearhere/dreamik-studio` (Private) 저장소를 생성하고 로컬 코드를 푸시합니다.
2. `web/src/data/siteConfig.ts`에서 구매한 커스텀 도메인(`https://dreamik.dev`)과 공개 연락 이메일(`dream-ik89@naver.com`)을 업데이트합니다.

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

1. 도메인 등록기관(Cloudflare Registrar)에서 `dreamik.dev` 도메인을 구매·연결합니다.
2. Cloudflare Dashboard → **Workers & Pages → `dreamik-studio` → Custom domains → Set up a custom domain**:
   - 루트 도메인(`dreamik.dev`) 추가 → SSL 인증서(HTTPS) 자동 발급.
3. **각 운영 앱 서브도메인 통일 (적용 완료)**:
   - `couple.dreamik.dev` → Cloud Run 도쿄(`asia-northeast1`) `couple-hub` 커스텀 도메인 매핑
   - `disciple.dreamik.dev` → Cloud Run 도쿄(`asia-northeast1`) `disciple` 커스텀 도메인 매핑
   - `diary.dreamik.dev` → Firebase Hosting `grim-ilgi` 커스텀 도메인 매핑
   - `zenclub.dreamik.dev` → Vercel `zenclub-v1` 커스텀 도메인 매핑
   - *(서브도메인 연결 시 Google/Kakao/Naver OAuth 콘솔의 리디렉션 URI·자바스크립트 원본 및 Render CORS에도 새 도메인 추가 필수)*

---

## 4. 검색엔진(SEO) & 무료 방문자 통계 연결

- **Cloudflare Web Analytics**: Cloudflare Pages 설정 → Metrics → Enable Web Analytics (`$0`, 쿠키 배너 불필요).
- **Google Search Console** & **네이버 서치어드바이저**: 커스텀 도메인 소유권 확인(DNS TXT 레코드 1줄 추가) 후 등록.
