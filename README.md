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
- Admin paneli: karta ma’lumotlarini kiritish, to‘lov kvitansiyalarini tekshirish, to‘lovni tasdiqlash/rad etish, e’lon moderatsiyasi, shikoyatlarni ko‘rib chiqish, akkauntni bloklash/blokdan chiqarish va support xabarlariga javob berish.
- E’lon ustidan shikoyat yuborish, takroriy sarlavha bo‘yicha qurilma darajasidagi ogohlantirish va bloklangan akkauntning yangi e’lon yuborishini Firestore qoidalari orqali to‘sish.
- Vaqtinchalik qo‘lda to‘lov: foydalanuvchi admin kiritgan kartaga pul o‘tkazadi va kvitansiya rasmini yuboradi; admin tekshirganidan keyin e’lon moderatsiyaga o‘tadi.
- Kunduzgi/tungi ko‘rinish va PWA (Service Worker).

## Texnik tuzilma

- Asosiy interfeys: `index.html` (statik frontend).
- Autentifikatsiya va e’lonlar: Firebase Authentication + Cloud Firestore.
- Firestore xavfsizlik qoidalari: `firestore.rules`.
- Karta sozlamasi: `config/payment` hujjati; uni faqat admin o‘zgartiradi.
- Foydalanuvchi sozlamalari: `userData/{uid}` hujjati; faqat egasi o‘qiydi/yozadi, admin nazorati alohida.
- To‘lov kvitansiyalari: `payments` kolleksiyasi; foydalanuvchi faqat o‘z kvitansiyasini ko‘radi, admin esa barchasini ko‘radi.
- Rasm va video: Firebase Storage’ga yuklanadi; e’lon hujjatida yuklab olish manzili saqlanadi. Video yuklashdan oldin foydalanuvchi qurilmasida IndexedDB’da vaqtincha saqlanadi.
- Storage xavfsizlik qoidalari: `storage.rules` (Firebase Console’da alohida Publish qilish kerak).
- Sevimlilar, bitim qoralamalari va profil nomi/foydalanuvchi nomi/avatar: localStorage’da tezkor ko‘rinadi va akkauntga kirilganda Firestore `userData/{uid}` orqali qurilmalar o‘rtasida sinxronlanadi. Kunduzgi/tungi ko‘rinish tanlovi qurilma bo‘yicha saqlanadi.

## Ishga tushirishdan oldingi muhim cheklovlar

**Bu versiya hali to‘liq tijoriy ishga tushirishga tayyor emas.** Quyidagilar ishlab chiqilishi yoki yakuniy tekshiruvdan o‘tishi kerak:

1. **To‘lov:** hozircha avtomatik bank/payment gateway ulanmagan. Admin karta raqami va karta egasini paneldan kiritadi; foydalanuvchi bank ilovasida o‘tkazma qilib, kvitansiya rasmini yuboradi. Admin kvitansiyani qo‘lda tekshiradi. To‘lov tasdiqlansa e’lon kontent moderatsiyasiga o‘tadi; rad etilsa foydalanuvchi sababini ko‘rib, qayta yuborishi mumkin. Bu avtomatik bank tasdig‘i emas.
2. **Video va media:** frontend endi rasm va videoni Firebase Storage’ga yuklaydi. Buning ishlashi uchun Firebase Console’da Storage’ni yoqish va `storage.rules` qoidalarini Publish qilish shart.
3. **Rasmlar:** yangi e’lon rasmlari Storage’ga yuklanadi. Eski e’lonlardagi data URL rasmlar avvalgi holicha qoladi; ularni alohida migratsiya qilish mumkin.
4. **Bitim:** yaratiladigan hujjat faqat matn qoralamasi; elektron imzo, tomonlarni identifikatsiya qilish yoki yuridik tasdiq emas.
5. **Xabarlar:** support xabarlari mavjud; foydalanuvchilar o‘rtasidagi ichki chat hali yo‘q.
6. **Xavfsizlik:** Firebase Console’da Authentication domenlari, Firestore Rules va admin UID’lari to‘g‘ri sozlangan bo‘lishi shart. Admin huquqi `admins/{uid}` hujjati orqali tekshiriladi. Yangi `firestore.rules` qoidalarini Console’da albatta Publish qilish kerak.
7. **Sifat nazorati:** takroriy e’lonni aniqlash hozircha foydalanuvchi qurilmasidagi ogohlantirish bilan cheklangan; server darajasida to‘liq deduplikatsiya uchun Cloud Functions yoki backend kerak. Shikoyatlar va bloklash Firestore qoidalari bilan himoyalangan.
8. **Sinov:** real foydalanuvchi akkauntlari bilan ro‘yxatdan o‘tish, e’lon yuborish, admin tasdig‘i, tahrirlash/o‘chirish va mobil brauzer/PWA holatlari alohida sinovdan o‘tkazilishi kerak.

## Firebase sozlamalari

Firebase loyihasi konfiguratsiyasi `index.html` ichida. Ishlab chiqarishdan oldin konfiguratsiya va ruxsatlarni Firebase Console’da tekshiring.

- Authentication: Google va Email/Password usullarini yoqing.
- Authentication → Authorized domains: GitHub Pages domenini qo‘shing.
- Firestore: yangilangan `firestore.rules` qoidalarini Firebase Console’da Publish qiling. Aks holda karta sozlamasi, kvitansiya yuborish va admin tekshiruvi ruxsat xatosi beradi.
- Storage: Firebase Console → Storage → Get started orqali Storage’ni yoqing va `storage.rules` qoidalarini Publish qiling. Aks holda rasm/video yuklash ishlamaydi.
- Firebase CLI o‘rnatilgan va loyiha tanlangan bo‘lsa, ikkala qoidani `firebase deploy --project imkon-birja --only firestore:rules,storage` buyrug‘i bilan birga deploy qilish mumkin (`firebase.json` tayyor).
- Admin uchun: `admins` kolleksiyasida hujjat ID’si sifatida tegishli foydalanuvchining Firebase UID’sini yarating.
- Hech qachon admin UID yoki maxfiy server kalitlarini ommaviy kodga joylamang. Firebase web config maxfiy kalit emas, ammo xavfsizlik Firestore Rules bilan ta’minlanadi.

## Biznes modeli

Platforma e’lon joylashtirish va e’lonni ilgari surish xizmatlaridan daromad olishi ko‘zda tutilgan. Platforma bitim qiymatidan foiz olmaydi va tomonlar o‘rtasidagi pulni o‘zida saqlamaydi. Tariflar va to‘lov jarayoni ishga tushishdan oldin yakuniy tasdiqlanishi kerak.

## Ishga tushirish

GitHub Pages orqali statik frontend sifatida ishlaydi. PWA uchun HTTPS va Service Worker talab qilinadi.

> Namuna e’lonlar real taklif yoki tasdiqlangan buyurtma hisoblanmaydi. Avtomatik to‘lov provayderi, umumiy video/media saqlash va elektron imzo funksiyalari to‘liq ulanmaguncha platformani yakuniy tijoriy xizmat sifatida taqdim etmaslik kerak.
