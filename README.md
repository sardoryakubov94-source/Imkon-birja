# IMKON BIRJA

**Har bir imkoniyat — daromad.**

IMKON BIRJA — foydalanilmayotgan biznes, joy, uskuna, transport va xizmat imkoniyatlarini ularga ehtiyoj bildirayotgan shaxslar hamda korxonalar bilan bog‘laydigan platforma.

## Asosiy imkoniyatlar

- Taklif va talab turidagi e’lonlar.
- 11 ta yo‘nalish va hudud bo‘yicha filtrlash.
- Lotin/kirill yozuvi, sinonimlar va ayrim imlo xatolarini hisobga oluvchi qidiruv.
- E’lonni bosqichma-bosqich joylashtirish, tahrirlash va o‘chirish.
- Rasm, video (1 daqiqagacha / 20 MB gacha) va standart yo‘nalish belgisi.
- Sevimlilar, profil, e’lonlar tarixi va bitim matni qoralamasi.
- Firebase Authentication: Google hamda email/parol orqali kirish.
- Cloud Firestore: e’lonlarni saqlash, egasiga ko‘rsatish va admin moderatsiyasi.
- Admin paneli: kutayotgan e’lonlarni tasdiqlash/rad etish va support xabarlariga javob berish.
- Kunduzgi/tungi ko‘rinish va PWA (Service Worker).

## Texnik tuzilma

- Asosiy interfeys: `index.html` (statik frontend).
- Autentifikatsiya va e’lonlar: Firebase Authentication + Cloud Firestore.
- Firestore xavfsizlik qoidalari: `firestore.rules`.
- Rasm: hozircha JPEG data URL ko‘rinishida Firestore hujjatiga yoziladi.
- Video: hozircha faqat e’lon joylashtirilgan qurilmaning IndexedDB xotirasida saqlanadi.
- Sevimlilar, ayrim profil ma’lumotlari va bitim qoralamalari: hozircha qurilmaning localStorage xotirasida.

## Ishga tushirishdan oldingi muhim cheklovlar

**Bu versiya hali to‘liq tijoriy ishga tushirishga tayyor emas.** Quyidagilar ishlab chiqilishi yoki yakuniy tekshiruvdan o‘tishi kerak:

1. **To‘lov:** tariflar interfeysda ko‘rsatiladi, lekin haqiqiy to‘lov provayderi ulanmagan. To‘lov tasdiqlanmaguncha e’lon faol bo‘lmaydi; hozircha bu holat admin moderatsiyasi bilan boshqariladi.
2. **Video va media:** video bulutga yuklanmaydi, boshqa foydalanuvchilarga ko‘rinmaydi. Firebase Storage yoki boshqa media xizmati va tegishli xavfsizlik qoidalari kerak.
3. **Rasmlar:** Firestore hujjat hajmi cheklangan. Bir nechta katta rasm yuklanganda hujjat hajmi chegarasiga yetishi mumkin; rasmlarni Storage’ga ko‘chirish tavsiya etiladi.
4. **Bitim:** yaratiladigan hujjat faqat matn qoralamasi; elektron imzo, tomonlarni identifikatsiya qilish yoki yuridik tasdiq emas.
5. **Xabarlar:** support xabarlari mavjud; foydalanuvchilar o‘rtasidagi ichki chat hali yo‘q.
6. **Xavfsizlik:** Firebase Console’da Authentication domenlari, Firestore Rules va admin UID’lari to‘g‘ri sozlangan bo‘lishi shart. Admin huquqi `admins/{uid}` hujjati orqali tekshiriladi.
7. **Sinov:** real foydalanuvchi akkauntlari bilan ro‘yxatdan o‘tish, e’lon yuborish, admin tasdig‘i, tahrirlash/o‘chirish va mobil brauzer/PWA holatlari alohida sinovdan o‘tkazilishi kerak.

## Firebase sozlamalari

Firebase loyihasi konfiguratsiyasi `index.html` ichida. Ishlab chiqarishdan oldin konfiguratsiya va ruxsatlarni Firebase Console’da tekshiring.

- Authentication: Google va Email/Password usullarini yoqing.
- Authentication → Authorized domains: GitHub Pages domenini qo‘shing.
- Firestore: `firestore.rules` qoidalarini Firebase Console’da publish qiling.
- Admin uchun: `admins` kolleksiyasida hujjat ID’si sifatida tegishli foydalanuvchining Firebase UID’sini yarating.
- Hech qachon admin UID yoki maxfiy server kalitlarini ommaviy kodga joylamang. Firebase web config maxfiy kalit emas, ammo xavfsizlik Firestore Rules bilan ta’minlanadi.

## Biznes modeli

Platforma e’lon joylashtirish va e’lonni ilgari surish xizmatlaridan daromad olishi ko‘zda tutilgan. Platforma bitim qiymatidan foiz olmaydi va tomonlar o‘rtasidagi pulni o‘zida saqlamaydi. Tariflar va to‘lov jarayoni ishga tushishdan oldin yakuniy tasdiqlanishi kerak.

## Ishga tushirish

GitHub Pages orqali statik frontend sifatida ishlaydi. PWA uchun HTTPS va Service Worker talab qilinadi.

> Namuna e’lonlar real taklif yoki tasdiqlangan buyurtma hisoblanmaydi. To‘lov, media almashinuvi va elektron imzo funksiyalari to‘liq ulanmaguncha platformani yakuniy tijoriy xizmat sifatida taqdim etmaslik kerak.
