@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Can cai Node.js de chay localhost. Ban co the mo index.html de xem nhanh.
  pause
  exit /b 1
)
echo Mo http://localhost:3000 trong trinh duyet sau khi may chu khoi dong.
echo Giu cua so nay mo trong khi su dung website.
node server.cjs
pause
