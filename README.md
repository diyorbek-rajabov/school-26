# 26-maktab, Qarshi — statik veb-sayt

Qarshi shahridagi 26-sonli umumiy o‘rta ta’lim maktabi uchun to‘liq statik sayt.
HTML5 + CSS3 + Vanilla JavaScript. Hech qanday kutubxona, framework yoki build talab qilinmaydi.

## Ishga tushirish

- Eng oddiy usul: `index.html` faylini brauzerda oching (fayl ustiga ikki marta bosish) — sayt `file://` rejimida ham to‘liq ishlaydi.
- Yoki mahalliy server bilan: `npx serve .` yoki `python -m http.server`.

## Tuzilma

```
index.html              Bosh sahifa
pages/                  Ichki sahifalar (about, leadership, teachers, news,
                        gallery, students, parents, contact)
css/style.css           Dizayn tizimi: ranglar, shriftlar, komponentlar
css/pages.css           Ichki sahifalar komponentlari
css/responsive.css      Breakpoint'lar, reduced-motion, chop etish
js/data.js              ★ BARCHA tahrirlanadigan ma'lumotlar shu yerda
js/utils.js             Umumiy yordamchi funksiyalar
js/icons.js             Lucide ikonkalari sprite'i
js/navigation.js        Mobil menyu, sticky header, "yuqoriga" tugmasi
js/animations.js        Scroll animatsiyalari, statistika hisoblagichi
js/news.js              Yangiliklar, filtr, batafsil oyna
js/teachers.js          O'qituvchilar, filtr, qidiruv
js/gallery.js           Galereya, filtr, lightbox
js/contact.js           Aloqa formasi validatsiyasi
js/main.js              Kirish nuqtasi
assets/images/          WebP rasmlar (400 / 800 / 1600 px)
assets/icons/           Favicon va sprite.svg (ma'lumot uchun nusxa)
```

## ⚠️ Namuna (placeholder) ma'lumotlar — e'lon qilishdan oldin almashtiring

Maktab haqidagi rasmiy ma'lumotlar mavjud bo'lmagani uchun quyidagilar **o'ylab topilmagan**,
balki aniq "namuna / kiritiladi" deb belgilangan:

| Nima | Qayerda |
|---|---|
| Telefon, email, ko‘cha manzili, ish vaqti | `js/data.js` → `school` |
| Ijtimoiy tarmoq havolalari | `js/data.js` → `social` (url bo‘sh bo‘lsa — faol emas) |
| Statistika raqamlari | `js/data.js` → `stats` |
| Yangiliklar | `js/data.js` → `news` |
| O‘qituvchilar (F.I.Sh., fan, lavozim) | `js/data.js` → `teachers` |
| Galereya | `js/data.js` → `gallery` + `assets/images/` |
| Rahbariyat F.I.Sh., qabul jadvali | `pages/leadership.html` |
| Maktab tarixi (yillar) | `pages/about.html` |
| Qo‘ng‘iroqlar jadvali, to‘garaklar | `pages/students.html` |
| Fotosuratlar | Unsplash’dan olingan namuna rasmlar — maktabning o‘z suratlari bilan almashtiring |

Telefon/email kiritilsa, ular butun saytda avtomatik bosiladigan havolaga (`tel:` / `mailto:`) aylanadi.

Saytdagi sariq "namuna" eslatmalari `placeholder-note` klassiga ega. Ma'lumotlar to'ldirilgach,
ularni HTML'dan o'chiring (yoki vaqtincha `css/style.css` ga `.placeholder-note { display: none; }` qo'shing).

## Rasm qo'shish

Har bir rasm uchun 3 o'lcham kerak (16:10 nisbat, WebP): `nom-400.webp` (400×250),
`nom-800.webp` (800×500), `nom-1600.webp` (1600×1000). So'ng `data.js` da `image: 'nom'` deb yozing.

## Aloqa formasi

Sayt statik — **forma xabarni hech qayerga yubormaydi**, faqat to'g'ri to'ldirilganini tekshiradi
va foydalanuvchiga buni ochiq aytadi. Haqiqiy yuborish uchun `js/contact.js` dagi `submit`
handler'iga backend yoki forma xizmati (masalan, Telegram bot API orqali o'z serveringiz) ulanadi.

## Saytni joylash (deploy)

1. Sayt GitHub Pages’da: https://diyorbekkkrajabovv700-lang.github.io/school-26/ — `sitemap.xml` va `robots.txt` shu manzilga sozlangan. Boshqa domenga ko‘chirilsa, ularni yangilang.
2. Open Graph rasm (`og:image`) nisbiy yo'lda — ijtimoiy tarmoqlar to'g'ri ko'rsatishi uchun
   uni to'liq URL'ga (`https://domen.uz/assets/images/og-image.jpg`) o'zgartirish tavsiya etiladi.
3. Hostingda gzip/brotli siqish va statik fayllar keshini yoqing (ko'pchilik hostinglarda standart).

## Header/footer'ni o'zgartirish

Header, menyu va footer har bir HTML faylda takrorlanadi (statik sayt). Menyuga o'zgartirish
kiritsangiz, uni barcha 9 faylda bir xil qiling.

## Sinov natijalari (2026-12-02)

- 9 sahifa × 6 kenglik (360, 390, 768, 1024, 1440, 1920px): gorizontal skroll yo'q, JS xatolari yo'q, sinmagan havola yo'q.
- Interaktiv sinovlar (33 ta): mobil menyu, lightbox, yangilik oynasi, filtrlar, qidiruv, forma, reduced-motion, JS o'chiq rejim, `file://` rejimi — barchasi o'tdi.
- Lighthouse (mobil, standart sozlama, mahalliy server, siqishsiz): Performance 94–99,
  Accessibility 100, Best Practices 100, SEO 100. Natijalar qurilma va tarmoqqa qarab o'zgaradi.
