# Dreamik License Hub (`127.0.0.1:9000` Local-Only Control Plane)

내 PC에서만 실행되는 통합 라이센스 마스터 서버 & 관리자 UI입니다.  
외부 인바운드 포트 **0개**로 동작하며, `Ed25519` 개인키로 서명한 읽기 전용 스냅샷만 Cloudflare R2로 단방향 발행합니다.

## 1. 로컬 실행 (Docker 불필요 · Node.js 22.13+ 내장 SQLite)

```powershell
cd D:\developerFiles\workspace\dreamik-studio\license-hub
Copy-Item .env.example .env   # 필요 시 R2 키 입력
npm start
```

브라우저에서 **`http://127.0.0.1:9000`** 접속!

- 최초 실행 시 `data/license-hub.db`와 `data/ed25519-private.pem` / `ed25519-public.pem`이 자동 생성됩니다.
- `data/`와 `.env`는 `.gitignore`로 차단되어 Git에 절대 올라가지 않습니다.

## 2. Cloudflare Edge (`https://dreamik.dev/license-check`) 실시간 조회 연결 (30초)

1. **Cloudflare R2**에서 버킷 **`dreamik-license-snapshots`** 생성 (무료 10GB)
2. **Cloudflare Pages → `dreamik-studio` → Settings → Bindings → Add → R2 bucket**:
   - **Variable name**: `LICENSE_BUCKET`
   - **R2 bucket**: `dreamik-license-snapshots`
   - *(선택)* **Environment variables**에 앱 백엔드 연동용 `APP_READ_KEY` 추가
3. 로컬 `license-hub/.env`에 R2 API 키(`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`) 입력 후 관리자 UI 상단 **`Cloudflare Edge 발행`** 클릭!

발행 즉시 아래 외부 **Read-Only GET** 엔드포인트가 24시간 동작합니다 (PC 종료 시에도 유지):
- `GET https://dreamik.dev/api/v1/public/keys/jwks`
- `GET https://dreamik.dev/api/v1/public/lookup?licenseKey=DSC-2027-XXXXXX`
- `GET https://dreamik.dev/api/v1/public/licenses/{product}/{scope}/{tenantId}`
- `GET https://dreamik.dev/api/v1/public/laterite/regions/{regionCode}/licenses`

## 3. 테스트 실행

```powershell
cd D:\developerFiles\workspace\dreamik-studio\license-hub
npm test
```
