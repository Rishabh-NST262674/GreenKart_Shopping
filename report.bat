@echo off
cd /d "c:\Project Data\GreenKart_Shopping"
powershell -ExecutionPolicy Bypass -File .\playwright-report-server.ps1
npx playwright show-report --host 127.0.0.1 --port 9324
