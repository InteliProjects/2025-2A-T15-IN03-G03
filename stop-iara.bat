@echo off
echo ========================================
echo   IARA Platform - Parando Sistema
echo ========================================
echo.

echo Finalizando processos do IARA...

REM Finalizar processos Python (API)
taskkill /f /im python.exe 2>nul
if %errorlevel% == 0 (
    echo ✓ Processos Python finalizados
) else (
    echo - Nenhum processo Python encontrado
)

REM Finalizar processos Node.js/Next.js (Frontend)
taskkill /f /im node.exe 2>nul
if %errorlevel% == 0 (
    echo ✓ Processos Node.js finalizados
) else (
    echo - Nenhum processo Node.js encontrado
)

REM Finalizar janelas CMD específicas do IARA
for /f "tokens=2" %%i in ('tasklist /fi "windowtitle eq IARA*" /fo csv ^| find /c /v ""') do (
    if %%i gtr 1 (
        taskkill /f /fi "windowtitle eq IARA*" 2>nul
        echo Janelas do IARA fechadas
    )
)

echo.
echo ========================================
echo   Sistema IARA finalizado!
echo ========================================
echo.
pause