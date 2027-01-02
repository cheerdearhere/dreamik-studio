@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist ".env" (
  copy ".env.example" ".env" >nul
  echo [Dreamik License Hub] .env 파일을 .env.example에서 생성했습니다.
)
echo [Dreamik License Hub] 로컬 마스터 서버를 시작합니다 (http://127.0.0.1:9000)...
start "" "http://127.0.0.1:9000"
npm start
pause
