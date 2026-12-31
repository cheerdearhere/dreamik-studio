# Dreamik Studio (`dreamik-studio`)

**dreamik**이 직접 설계·개발·운영하는 웹·앱 서비스 통합 허브이자 공식 소개·접근·기술 스택·문서 포털입니다.

## 프로젝트 구조 (2단계 확장 대비 모노레포)

```text
dreamik-studio/
├── README.md        # 프로젝트 개요 및 로컬 실행 가이드
├── DEPLOY.md        # Cloudflare Pages + 커스텀 도메인 연결 가이드
├── AGENTS.md        # Herdr AI 개발팀 작업 규칙
└── web/             # [1단계] 외부 공개 통합웹 (Cloudflare Pages, 월 0원)
    ├── public/screenshots/   # 운영 중 4개 앱 공개 안전 스크린샷
    └── src/
        ├── data/             # Single Source of Truth (siteConfig, projects, techStack, docs)
        ├── components/       # Layout(6개 메뉴), ImageLightbox, ErrorBoundary
        └── pages/            # Home, Apps, AppDetail, Access, TechStack, Docs, Profile, LicenseCheck, Policy
```

*(2단계에서 `admin-server/` 로컬 마스터 서버와 `edge-worker/` Cloudflare 조회 전용 API가 같은 저장소에 추가됩니다. 상세 설계: `D:\developerFiles\workspace\UNIFIED_WEB_DESIGN.md`)*

## 로컬 실행 & 검증

```powershell
cd D:\developerFiles\workspace\dreamik-studio\web
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest 자동 검증
npm run build    # TypeScript + Vite 프로덕션 빌드 (dist/)
```
