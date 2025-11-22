@echo off
echo ========================================
echo   IARA Platform - Iniciando Sistema
echo ========================================
echo.

REM Verificar se os diretórios existem
if not exist "dashboard\backend" (
    echo ERRO: Diretório dashboard\backend não encontrado!
    pause
    exit /b 1
)

if not exist "dashboard\frontend" (
    echo ERRO: Diretório dashboard\frontend não encontrado!
    pause
    exit /b 1
)

echo [1/3] Iniciando treinamento dos modelos...
start "IARA - Modelos ML" cmd /k "cd /d %~dp0 && .venv\Scripts\activate && cd dashboard\backend && python train_and_save_models.py && echo. && echo Modelos treinados com sucesso! && echo Pressione qualquer tecla para fechar... && pause >nul"

echo [2/3] Aguardando 3 segundos antes de iniciar a API...
timeout /t 3 /nobreak >nul

echo [2/3] Iniciando API do Backend...
start "IARA - Backend API" cmd /k "cd /d %~dp0 && .venv\Scripts\activate && cd dashboard\backend && echo Iniciando API do Backend... && python api.py"

echo [3/3] Aguardando 2 segundos antes de iniciar o Frontend...
timeout /t 2 /nobreak >nul

echo [3/3] Iniciando Frontend...
start "IARA - Frontend" cmd /k "cd /d %~dp0dashboard\frontend && echo Iniciando Frontend... && pnpm run dev"

echo.
echo ========================================
echo   Sistema IARA iniciado com sucesso!
echo ========================================
echo.
echo Terminais abertos:
echo - Terminal 1: Treinamento dos Modelos
echo - Terminal 2: API Backend (http://localhost:5000)
echo - Terminal 3: Frontend (http://localhost:3000)
echo.
echo Pressione qualquer tecla para sair...
pause >nul