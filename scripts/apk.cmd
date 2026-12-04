@echo off
rem Compila la APK de Cafecito con las herramientas de C:\Users\Locotoo\android-tools
rem Uso: scripts\apk.cmd   (deja Cafecito.apk en la carpeta del proyecto)
set T=C:\Users\Locotoo\android-tools
set JAVA_HOME=%T%\jdk\jdk-17.0.21.1+2
set ANDROID_HOME=%T%\sdk
set ANDROID_USER_HOME=%T%\android-user
set GRADLE_USER_HOME=%T%\gradle-home
cd /d "%~dp0.."
call npm run build:android || exit /b 1
cd android
call "%T%\gradle\gradle-8.9\bin\gradle.bat" --console=plain assembleDebug || exit /b 1
copy /y app\build\outputs\apk\debug\app-debug.apk ..\Cafecito.apk >nul
echo APK lista: %CD%\..\Cafecito.apk
