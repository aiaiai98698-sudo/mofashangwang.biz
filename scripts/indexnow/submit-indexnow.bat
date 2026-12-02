@echo off
setlocal
if "%INDEXNOW_KEY%"=="" (
  echo ERROR: Please set INDEXNOW_KEY environment variable first.
  echo Example: set INDEXNOW_KEY=your32charkey ^&^& scripts\indexnow\submit-indexnow.bat
  exit /b 1
)
powershell -ExecutionPolicy Bypass -File "%~dp0submit-indexnow.ps1" -Key "%INDEXNOW_KEY%"
endlocal
