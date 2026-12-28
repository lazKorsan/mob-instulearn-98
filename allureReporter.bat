@echo off
title WebdriverIO Allure Rapor Komutlari
color 0A

:menu
cls
echo ==================== WDIO ALLURE KOMUTLARI ====================
echo.
echo 1. Allure report paketi olustur
echo 2. Allure report ac
echo 3. Paket olustur ve raporu hemen ac
echo 0. Cikis
echo.
echo ===============================================================
echo.

set /p secim="Seciminiz: "

if "%secim%"=="1" goto set-allure-package
if "%secim%"=="2" goto open-allure-report
if "%secim%"=="3" goto generate-and-open
if "%secim%"=="0" goto exit

echo Gecersiz secim!
pause
goto menu

:set-allure-package
echo.
echo Calistiriliyor: npx allure generate target/allure-results -o target/allure-report --clean
echo ------------------------------------------------
call npx allure generate target/allure-results -o target/allure-report --clean
echo ------------------------------------------------
echo Rapor paketi olusturuldu!
pause
goto menu

:open-allure-report
echo.
echo Calistiriliyor: npx allure open target/allure-report
echo ------------------------------------------------
call npx allure open target/allure-report
echo ------------------------------------------------
pause
goto menu

:generate-and-open
echo.
echo Rapor olusturuluyor ve aciliyor...
echo ------------------------------------------------
call npx allure generate target/allure-results -o target/allure-report --clean
call npx allure open target/allure-report
echo ------------------------------------------------
pause
goto menu

:exit
echo Cikis yapiliyor...
timeout /t 1 >nul
exit
