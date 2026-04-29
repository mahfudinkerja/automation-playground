@echo off
echo ===================================================
echo Mereset Akun GitHub Lama (QAProjectManagement)
echo ===================================================
echo.

echo Menghapus kredensial GitHub yang tersimpan di Windows...
cmdkey /delete:LegacyGeneric:target=git:https://github.com

echo.
echo Kredensial telah dihapus!
echo Sekarang jalankan kembali file PushToGithub.bat
echo Sebuah jendela baru akan muncul meminta Anda untuk Login ke akun Github.
echo Pastikan Anda Login menggunakan akun: mahfudinkerja
echo.
pause
