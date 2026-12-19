# KassaPulse — frontend ombor moduli

## O‘rnatish
1. `inventory.js` va `inventory.css` fayllarini `index.html`, `script.js`, `style.css` bilan bir papkaga joylang.
2. `index.html` ning `<head>` qismida `style.css` dan keyin qo‘shing:
   `<link rel="stylesheet" href="inventory.css">`
3. `index.html` oxirida, `<script src="script.js"></script>` qatoridan keyin qo‘shing:
   `<script src="inventory.js"></script>`
4. Sahifani yangilang va akkauntga kiring; `📦 Ombor` tugmasi chiqadi.

## Imkoniyatlar
- Tovar qo‘shish, tahrirlash va o‘chirish
- Shtrix-kod, kategoriya, xarid/sotish narxi
- Qoldiqni ko‘rish va qo‘lda yangilash
- Kam qoldiq ko‘rsatkichi, qidiruv
- Ombor qiymati va jami qoldiq statistikasi
- CSV import/eksport

## Cheklovlar
Bu frontend-only modul: ma’lumotlar shu brauzerning `localStorage` xotirasida qoladi, boshqa qurilmalarga sinxronlanmaydi va server backup emas. Brauzer ma’lumotlari o‘chsa, tovarlar yo‘qolishi mumkin. CSV eksportdan muntazam foydalaning. POS savdosi hozircha qoldiqni avtomatik kamaytirmaydi.
