@echo off
echo ===================================================
echo Menginisialisasi dan Mengunggah Proyek ke GitHub
echo ===================================================
echo.

echo 1. Mengubah direktori saat ini ke root proyek...
cd /d "%~dp0"

echo 2. Mempersiapkan repositori Git...
git init
git add .
git commit -m "feat: complete enterprise QA playground system by Mahfud"
git branch -M main

echo 3. Menghubungkan ke GitHub: https://github.com/mahfudinkerja/automation-playground.git
git remote remove origin 2>nul
git remote add origin https://github.com/mahfudinkerja/automation-playground.git

echo 4. Mengunggah (Pushing) data ke repositori...
git push -u origin main

echo.
echo ===================================================
if %ERRORLEVEL% EQU 0 (
    echo BERHASIL! Kode proyek Anda sukses diunggah ke GitHub.
) else (
    echo GAGAL! Terjadi kesalahan. Pastikan Anda sudah login akun GitHub di komputer ini.
)
echo ===================================================
echo.
pause
