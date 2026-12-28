# IMKON BIRJA Android

Android ilova hozircha veb-interfeysning lokal nusxasini Android WebView ichida ochadi. Shu sabab APK ichidagi ko‘rinish va veb-saytning ushbu build paytidagi interfeysi bir xil bo‘ladi.

## APK build

GitHub Actions `Build IMKON BIRJA APK` workflow'i push yoki qo‘lda ishga tushirilganda debug APK yig‘adi. Tayyor fayl Actions run sahifasidagi `IMKON-BIRJA-debug-apk` artifact ichida bo‘ladi.

## Hozirgi cheklovlar

- Bu debug APK; ommaviy tarqatish uchun release signing key va imzolangan release build kerak.
- E’lonlar hozircha qurilma brauzeri/WebView localStorage xotirasida saqlanadi.
- Payme/Click, server API, foydalanuvchi akkauntlari va admin paneli hali ulanmagan.
- Media fayllarni tanlash UI darajasida qo‘llanadi, lekin serverga yuklash yo‘q.
