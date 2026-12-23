@echo off
setlocal
cd /d "%~dp0"
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" set "PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)"
if errorlevel 1 (
  echo Please install Node.js 24 and pnpm 11.
  pause
  exit /b 1
)
if not exist apps\web\node_modules\next (
  call pnpm --filter @storyreel/web install --frozen-lockfile
  if errorlevel 1 exit /b 1
)
call pnpm dev
if errorlevel 1 pause
