/**
 * 26-maktab — sayt ma'lumotlari (yagona manba).
 *
 * MUHIM: Bu fayldagi raqamlar, yangiliklar, ismlar va aloqa ma'lumotlari
 * NAMUNA (placeholder) sifatida berilgan. Saytni e'lon qilishdan oldin ularni
 * maktabning haqiqiy, tasdiqlangan ma'lumotlari bilan almashtiring.
 *
 * Rasm nomlari: assets/images/<nom>-800.webp va <nom>-1600.webp fayllariga mos.
 * Yangi rasm qo'shish uchun ikkala o'lchamni (800×500 va 1600×1000) qo'shing.
 */
(() => {
  'use strict';

  const school = Object.freeze({
    name: '26-maktab',
    fullName: 'Qarshi shahridagi 26-sonli umumiy o‘rta ta’lim maktabi',
    city: 'Qarshi shahri, Qashqadaryo viloyati, O‘zbekiston',
    // Quyidagilar maktab tomonidan kiritilishi kerak:
    address: 'Ko‘cha va uy raqami kiritiladi',
    phone: '', // masalan: '+998 XX XXX XX XX'
    email: '', // masalan: 'info@maktab26.uz'
    workHours: 'Dushanba – Shanba, 08:00 – 17:00 (namuna)',
    mapQuery: 'Qarshi, Qashqadaryo, Uzbekistan',
  });

  /** Ijtimoiy tarmoqlar — url bo'sh bo'lsa, havola faol bo'lmaydi. */
  const social = Object.freeze([
    { name: 'Telegram', icon: 'send', url: '' },
    { name: 'Instagram', icon: 'instagram', url: '' },
    { name: 'Facebook', icon: 'facebook', url: '' },
    { name: 'YouTube', icon: 'youtube', url: '' },
  ]);

  /** Statistika — NAMUNA raqamlar. Haqiqiy qiymatlar bilan almashtiring. */
  const stats = Object.freeze([
    { icon: 'users', value: 1000, suffix: '+', label: 'O‘quvchilar soni' },
    { icon: 'graduation-cap', value: 95, suffix: '+', label: 'O‘qituvchilar soni' },
    { icon: 'school', value: 40, suffix: '', label: 'Sinflar soni' },
    { icon: 'award', value: 30, suffix: '+', label: 'Ta’lim yillari' },
  ]);

  /** Yangiliklar — NAMUNA kontent. Sana formati: YYYY-MM-DD. */
  const news = Object.freeze([
    {
      id: 'canva-bepul-kurslar',
      date: '2026-12-08',
      category: 'E’lonlar',
      image: 'canva-kurslari',
      title: 'Canva’ning 300 dan ortiq kurslari aileaders.uz’da mutlaqo bepul',
      excerpt:
        'Grafik dizayn, taqdimot, infografika, video va SMM hamda sun’iy intellekt yordamida dizayn qilishni bepul o‘rganing.',
      body: [
        '“Besh million sun’iy intellekt yetakchilari” loyihasi doirasida aileaders.uz platformasida Canva’ning 300 dan ortiq dizayn kurslarini mutlaqo bepul o‘qish imkoniyati yaratildi.',
        'Kurslarda grafik dizayn va kontent yaratishni dunyoning eng ommabop platformalaridan birida o‘rganish mumkin.',
        'O‘rganish mumkin bo‘lgan yo‘nalishlar: grafik dizayn asoslari; taqdimot va infografika tayyorlash; ijtimoiy tarmoqlar uchun post va videolar yaratish; sun’iy intellekt vositalari yordamida dizayn qilish va boshqa ko‘plab qiziqarli kurslar.',
        'O‘quvchilar, ota-onalar va ustozlarni ushbu imkoniyatdan foydalanishga taklif qilamiz!',
      ],
      // Ixtiyoriy: modal oynada tugma sifatida chiqadi (faqat https:// havolalar)
      link: { url: 'https://aileaders.uz', label: 'aileaders.uz saytiga o‘tish' },
    },
    {
      id: 'yangi-oquv-yili',
      date: '2026-09-02',
      category: 'Tadbirlar',
      image: 'school-building',
      title: 'Yangi o‘quv yili tantanali ravishda boshlandi',
      excerpt:
        'Maktabimizda “Bilimlar kuni” munosabati bilan tantanali yig‘ilish bo‘lib o‘tdi. Birinchi sinf o‘quvchilari ilk bor maktab ostonasiga qadam qo‘yishdi.',
      body: [
        'Yangi o‘quv yilining birinchi kuni maktabimiz hovlisida tantanali yig‘ilish bilan boshlandi. Tadbirda o‘quvchilar, ota-onalar va pedagoglar jamoasi ishtirok etdi.',
        'Birinchi sinf o‘quvchilariga “Birinchi qo‘ng‘iroq” chalindi, bitiruvchi sinf o‘quvchilari esa kichiklarga ezgu tilaklarini bildirishdi.',
        'Ushbu matn namuna sifatida berilgan — uni haqiqiy yangilik matni bilan almashtiring.',
      ],
    },
    {
      id: 'fan-olimpiadasi',
      date: '2026-10-14',
      category: 'Yutuqlar',
      image: 'student-success',
      title: 'O‘quvchilarimiz fan olimpiadasida faol ishtirok etdi',
      excerpt:
        'Fan olimpiadalarining maktab bosqichi yakunlandi. G‘oliblar keyingi bosqichda maktab sharafini himoya qiladi.',
      body: [
        'Matematika, fizika, kimyo, biologiya va ingliz tili fanlari bo‘yicha olimpiadaning maktab bosqichi o‘tkazildi.',
        'Eng yuqori natija ko‘rsatgan o‘quvchilar tuman bosqichiga yo‘llanma oldi. Ularga ustozlari tomonidan qo‘shimcha tayyorgarlik mashg‘ulotlari tashkil etiladi.',
        'Ushbu matn namuna sifatida berilgan — natijalar va ishtirokchilar haqidagi haqiqiy ma’lumotni kiriting.',
      ],
    },
    {
      id: 'kitobxonlik-haftaligi',
      date: '2026-11-05',
      category: 'Ma’naviyat',
      image: 'library',
      title: 'Maktab kutubxonasida kitobxonlik haftaligi',
      excerpt:
        'Kitobxonlik haftaligi doirasida adabiy kechalar, kitob taqdimotlari va “Eng faol kitobxon” tanlovi o‘tkazilmoqda.',
      body: [
        'Haftalik davomida o‘quvchilar sevimli asarlari haqida taqdimotlar tayyorlashdi, shoir va yozuvchilar ijodiga bag‘ishlangan adabiy kechalar o‘tkazildi.',
        'Tanlov g‘oliblari haftalik yakunida taqdirlanadi.',
        'Ushbu matn namuna sifatida berilgan — uni haqiqiy yangilik matni bilan almashtiring.',
      ],
    },
    {
      id: 'ota-onalar-yigilishi',
      date: '2026-11-20',
      category: 'E’lonlar',
      image: 'assembly-hall',
      title: 'Umummaktab ota-onalar yig‘ilishi haqida e’lon',
      excerpt:
        'Hurmatli ota-onalar! Birinchi chorak yakunlari va o‘quv jarayoni masalalari bo‘yicha umumiy yig‘ilishga taklif etamiz.',
      body: [
        'Yig‘ilishda birinchi chorak natijalari, davomat, o‘quvchilarning xavfsizligi va to‘garaklar faoliyati muhokama qilinadi.',
        'Yig‘ilish sanasi, vaqti va joyi maktab ma’muriyati tomonidan alohida e’lon qilinadi.',
        'Ushbu matn namuna sifatida berilgan — aniq sana va vaqtni kiriting.',
      ],
    },
    {
      id: 'stem-laboratoriya',
      date: '2026-10-01',
      category: 'Ta’lim',
      image: 'science-lab',
      title: 'Tabiiy fanlar bo‘yicha amaliy mashg‘ulotlar kuchaytirildi',
      excerpt:
        'Kimyo va biologiya darslarida laboratoriya tajribalari soni oshirilib, o‘quvchilarning amaliy ko‘nikmalari rivojlantirilmoqda.',
      body: [
        'Tabiiy fanlar o‘qituvchilari tomonidan har bir mavzu bo‘yicha amaliy tajribalar rejasi ishlab chiqildi.',
        'O‘quvchilar kichik guruhlarda ishlab, tajriba natijalarini tahlil qilish va taqdim etishni o‘rganmoqda.',
        'Ushbu matn namuna sifatida berilgan — uni haqiqiy yangilik matni bilan almashtiring.',
      ],
    },
    {
      id: 'sport-musobaqasi',
      date: '2026-09-25',
      category: 'Sport',
      image: 'teamwork',
      title: 'Maktablararo sport musobaqalariga tayyorgarlik',
      excerpt:
        'Maktab terma jamoalari mini-futbol, voleybol va shaxmat bo‘yicha musobaqalarga tayyorgarlik ko‘rmoqda.',
      body: [
        'Jismoniy tarbiya o‘qituvchilari rahbarligida terma jamoalar uchun muntazam mashg‘ulotlar tashkil etildi.',
        'Musobaqa jadvali e’lon qilingach, natijalar haqida alohida xabar beriladi.',
        'Ushbu matn namuna sifatida berilgan — uni haqiqiy yangilik matni bilan almashtiring.',
      ],
    },
  ]);

  /**
   * O'qituvchilar — xodimlar ma'lumotnomalari asosida (faqat kasbiy ma'lumotlar).
   * `since` — 26-maktabda ishlay boshlagan yili; `photo` — assets/images/teachers/<nom>.webp
   * (rasm bo'lmasa `initials` ko'rsatiladi).
   */
  const teachers = Object.freeze([
    { name: 'Haydarova Feruza Abdiraxmatovna', initials: 'HF', subject: 'Tarix', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2019, photo: 'xaydarova-feruza' },
    { name: 'Qurbonova Naima Mustofaqulovna', initials: 'QN', subject: 'Informatika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2017, photo: 'qurbonova-naima' },
    { name: 'Abdixoliqova Nasiba Abdivali qizi', initials: 'AN', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2022, photo: 'abdixoliqova-nasiba' },
    { name: 'Abdiyeva Gulruxsor Hamidovna', initials: 'AG', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2002, photo: 'abdiyeva-gulruxsor' },
    { name: 'Abdurahmonova Dildora Baxriddinovna', initials: 'AD', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2006, photo: 'abdurahmonova-dildora' },
    { name: 'Achilova Muqaddam Umrzoqovna', initials: 'AM', subject: 'Kimyo', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', since: 1995, photo: 'achilova-muqaddam' },
    { name: 'Ahmedova Feruza Abduxalilovna', initials: 'AF', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2004, photo: 'ahmedova-feruza' },
    { name: 'Ahmedova Mohira Norboyevna', initials: 'AM', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2006, photo: 'ahmedova-mohira' },
    { name: 'Ahmedova Zamira Ahmadaliyevna', initials: 'AZ', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 1996, photo: 'ahmedova-zamira' },
    { name: 'Ahmedova Zulfiya Raziqjanovna', initials: 'AZ', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2022, photo: 'ahmedova-zulfiya' },
    { name: 'Almardonova Hulkar Asqarovna', initials: 'AH', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2004, photo: 'almardonova-hulkar' },
    { name: 'Amirqulova Iroda Ismoilovna', initials: 'AI', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2017, photo: 'amirqulova-iroda' },
    { name: 'Amirqulova Zilola Ravshanovna', initials: 'AZ', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 1998, photo: 'amirqulova-zilola' },
    { name: 'Arziyeva Nilufar Alisher qizi', initials: 'AN', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2023, photo: 'arziyeva-nilufar' },
    { name: 'Astanova Dilbar Qurbonovna', initials: 'AD', subject: 'Texnologiya', department: 'San’at va texnologiya', position: 'Fan o‘qituvchisi', since: 2002, photo: 'astanova-dilbar' },
    { name: 'Avazova Qunduz Halimovna', initials: 'AQ', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2005, photo: 'avazova-qunduz' },
    { name: 'Axmatova Shohista Xoliyarovna', initials: 'AS', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2005, photo: 'axmatova-shohista' },
    { name: 'Bekmirzayeva Gulshan Sayfullayevna', initials: 'BG', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2006, photo: 'bekmirzayeva-gulshan' },
    { name: 'Boboyorova Dilbar Xudoyorovna', initials: 'BD', subject: 'Texnologiya', department: 'San’at va texnologiya', position: 'Fan o‘qituvchisi', since: 1994, photo: 'boboyorova-dilbar' },
    { name: 'Boboyorova Muhabbat Xudoyorovna', initials: 'BM', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2018 },
    { name: 'Boymatova Maftuna Abdusalimovna', initials: 'BM', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', photo: 'boymatova-maftuna' },
    { name: 'Boymurodova Barno Bekmurodovna', initials: 'BB', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2002, photo: 'boymurodova-barno' },
    { name: 'Boymurodova Gulshan Bekmurodovna', initials: 'BG', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2008, photo: 'boymurodova-gulshan' },
    { name: 'Doniyeva Feruza Shodiyevna', initials: 'DF', subject: 'Fizika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2016, photo: 'doniyeva-feruza' },
    { name: 'Doniyorova Ra’no Jozilovna', initials: 'DR', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2000, photo: 'doniyorova-rano' },
    { name: 'Egamberdiyev Baxtiyor Shuhrat o‘g‘li', initials: 'EB', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2023, photo: 'egamberdiyev-baxtiyor' },
    { name: 'Egamberdiyeva Dilfuza Tursunovna', initials: 'ED', subject: 'Geografiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', since: 2002, photo: 'egamberdiyeva-dilfuza' },
    { name: 'Fayziyeva Oydin Abdig‘opporovna', initials: 'FO', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 1995, photo: 'fayziyeva-oydin' },
    { name: 'Giyasova Guljamol Izzatullayevna', initials: 'GG', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2001, photo: 'giyasova-guljamol' },
    { name: 'G‘ulomova Nilufar Boboqulovna', initials: 'GN', subject: '“Yosh ijodkor” to‘garagi', department: 'San’at va texnologiya', position: 'To‘garak rahbari', since: 2005, photo: 'gulomova-nilufar' },
    { name: 'Hamroyeva Matluba G‘ulomovna', initials: 'HM', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2014, photo: 'hamroyeva-matluba' },
    { name: 'Irgasheva Nodira Jabborovna', initials: 'IN', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 1998, photo: 'irgasheva-nodira' },
    { name: 'Ishonqulova Shohida Saidovna', initials: 'IS', subject: 'Tarix', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 1994, photo: 'ishonqulova-shohida' },
    { name: 'Ismatov Ziyodullo Oltiboyevich', initials: 'IZ', subject: 'Jismoniy tarbiya', department: 'Jismoniy tarbiya', position: 'Fan o‘qituvchisi', since: 2017, photo: 'ismatov-ziyodullo' },
    { name: 'Jabborova Salima Meyliqulovna', initials: 'JS', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2000, photo: 'jabborova-salima' },
    { name: 'Jo‘rayeva Gulhayo Axatovna', initials: 'JG', subject: 'Jismoniy tarbiya', department: 'Jismoniy tarbiya', position: 'Fan o‘qituvchisi', since: 2018, photo: 'jorayeva-gulhayo' },
    { name: 'Jo‘rayeva Viloyatxon Abduxoliqovna', initials: 'JV', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2013, photo: 'jorayeva-viloyatxon' },
    { name: 'Jumasheva Nigora Ziyodulla qizi', initials: 'JN', subject: 'Jismoniy tarbiya', department: 'Jismoniy tarbiya', position: 'Fan o‘qituvchisi', since: 2018 },
    { name: 'Jumayeva Shahnoza Ne’matovna', initials: 'JS', subject: 'Biologiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', since: 2003, photo: 'jumayeva-shahnoza' },
    { name: 'Jurayeva Guljahon Shavkatovna', initials: 'JG', subject: 'Informatika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2023, photo: 'jurayeva-guljahon' },
    { name: 'Jurayeva Lola Qurbonovna', initials: 'JL', subject: 'Fizika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 1998, photo: 'jurayeva-lola' },
    { name: 'Jurayeva Nargiza Olim qizi', initials: 'JN', subject: 'Informatika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2018, photo: 'jurayeva-nargiza' },
    { name: 'Kandaxarova Nargiza Omonovna', initials: 'KN', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 1997, photo: 'kandaxarova-nargiza' },
    { name: 'Karimova Gulnoza Xolmurod qizi', initials: 'KG', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2019, photo: 'karimova-gulnoza' },
    { name: 'Keldiyorova Shoira Egamberdiyevna', initials: 'KS', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', photo: 'keldiyorova-shoira' },
    { name: 'Kenjayeva Taxmina Ikrom qizi', initials: 'KT', subject: 'Informatika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2022, photo: 'kenjayeva-taxmina' },
    { name: 'Mahmudova Sayyora Ro‘ziyevna', initials: 'MS', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 1994, photo: 'mahmudova-sayyora' },
    { name: 'Meylimurodova Maktuba G‘afur qizi', initials: 'MM', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2018, photo: 'meylimurodova-maktuba' },
    { name: 'Mirzayeva Zulfiya Maxmaraximovna', initials: 'MZ', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2020, photo: 'mirzayeva-zulfiya' },
    { name: 'Muinova Barno Karimovna', initials: 'MB', subject: 'Informatika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2021, photo: 'muinova-barno' },
    { name: 'Muminova Lobar Quzibayevna', initials: 'ML', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2019, photo: 'muminova-lobar' },
    { name: 'Musulmanova Nodira Muminovna', initials: 'MN', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2019, photo: 'musulmanova-nodira' },
    { name: 'Narzullayeva Mahliyo O‘ralovna', initials: 'NM', subject: 'Biologiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', since: 2018, photo: 'narzullayeva-mahliyo' },
    { name: 'Nematova Mohigul Abdug‘aniyevna', initials: 'NM', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2004, photo: 'nematova-mohigul' },
    { name: 'Norova Malika Dilshod qizi', initials: 'NM', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2020, photo: 'norova-malika' },
    { name: 'Nurmanov Ulug‘bek Ismatullayevich', initials: 'NU', subject: 'CHQBT', department: 'Jismoniy tarbiya', position: 'Chaqiriqqacha boshlang‘ich tayyorgarlik rahbari', since: 2022, photo: 'nurmanov-ulugbek' },
    { name: 'Nurov Shamsiddin Toshpo‘latovich', initials: 'NS', subject: 'Jismoniy tarbiya', department: 'Jismoniy tarbiya', position: 'Fan o‘qituvchisi', since: 2006, photo: 'nurov-shamsiddin' },
    { name: 'O‘taganova Gulchehra Jo‘ra qizi', initials: 'OG', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2021, photo: 'otaganova-gulchehra' },
    { name: 'Parmonov Zafar Rustamovich', initials: 'PZ', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2010, photo: 'parmonov-zafar' },
    { name: 'Qosimova Dilobar Xayriddinovna', initials: 'QD', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', photo: 'qosimova-dilobar' },
    { name: 'Quliyeva Nodira Barnoyevna', initials: 'QN', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2003, photo: 'quliyeva-nodira' },
    { name: 'Qulmurodova Gulnoz Ilashovna', initials: 'QG', subject: 'Musiqa', department: 'San’at va texnologiya', position: 'Fan o‘qituvchisi', since: 2017 },
    { name: 'Qurbonova Gulshan Asrorovna', initials: 'QG', subject: 'Tasviriy san’at', department: 'San’at va texnologiya', position: 'Fan o‘qituvchisi', photo: 'qurbonova-gulshan' },
    { name: 'Qurbonova Sevara Primovna', initials: 'QS', subject: 'Biologiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', since: 2019, photo: 'qurbonova-sevara' },
    { name: 'Quvatova Shahida Ochilovna', initials: 'QS', subject: 'Jismoniy tarbiya', department: 'Jismoniy tarbiya', position: 'Fan o‘qituvchisi', since: 2001, photo: 'quvatova-shahida' },
    { name: 'Rahmatullayev Shuhrat Mannonovich', initials: 'RS', subject: 'Tarix', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 1994, photo: 'rahmatullayev-shuhrat' },
    { name: 'Rahmonova Mahfuza Jahongirovna', initials: 'RM', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 1999, photo: 'rahmonova-mahfuza' },
    { name: 'Rajabova Feruza Qulmurod qizi', initials: 'RF', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2015, photo: 'rajabova-feruza' },
    { name: 'Rajabova Zebo Kamoliddin qizi', initials: 'RZ', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2022, photo: 'rajabova-zebo' },
    { name: 'Ro‘zimurodova Mar’yam Niyozmurodovna', initials: 'RM', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 1993, photo: 'rozimurodova-maryam' },
    { name: 'Rustamova Rushana Sobirovna', initials: 'RR', subject: 'Musiqa', department: 'San’at va texnologiya', position: 'Fan o‘qituvchisi', since: 2023 },
    { name: 'Rustamova Shoira Eshmuhammadiyevna', initials: 'RS', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2023, photo: 'rustamova-shoira' },
    { name: 'Saidova Muhabbat Sulaymonovna', initials: 'SM', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2002, photo: 'saidova-muhabbat' },
    { name: 'Saidova Nafisa Sanaqulovna', initials: 'SN', subject: 'Jismoniy tarbiya', department: 'Jismoniy tarbiya', position: 'Fan o‘qituvchisi', since: 2019, photo: 'saidova-nafisa' },
    { name: 'Saidova Nargiza Egamberdiyevna', initials: 'SN', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 1999, photo: 'saidova-nargiza' },
    { name: 'Saidova Zulxumor Sulaymonovna', initials: 'SZ', subject: 'Geografiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', since: 1999, photo: 'saidova-zulxumor' },
    { name: 'Sariyeva Dilaram Umuruzoqovna', initials: 'SD', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2002, photo: 'sariyeva-dilaram' },
    { name: 'Seropova Gavhar Salim qizi', initials: 'SG', subject: 'Tarix', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2023, photo: 'seropova-gavhar' },
    { name: 'Sohibov Xudoyberdi Ochilovich', initials: 'SX', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 1993, photo: 'sohibov-xudoyberdi' },
    { name: 'Sohibova Nigora Jumanazarovna', initials: 'SN', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2013, photo: 'sohibova-nigora' },
    { name: 'Sulaymonova Gavhar Begimqul qizi', initials: 'SG', subject: 'Kimyo', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', photo: 'sulaymonova-gavhar' },
    { name: 'Sultanova Hilola Azamatovna', initials: 'SH', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2019, photo: 'sultanova-hilola' },
    { name: 'Suvonova Shahnoza Shomurodovna', initials: 'SS', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2003, photo: 'suvonova-shahnoza' },
    { name: 'Choriyeva Muhabbat Murodovna', initials: 'CM', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 1995, photo: 'choriyeva-muhabbat' },
    { name: 'Choriyeva Ozoda Ochilovna', initials: 'CO', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2020, photo: 'choriyeva-ozoda' },
    { name: 'Choriyeva Zebo Shodiyevna', initials: 'CZ', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 1996, photo: 'choriyeva-zebo' },
    { name: 'Sharopova Gulnoza Murodullo qizi', initials: 'SG', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', photo: 'sharopova-gulnoza' },
    { name: 'Tilavova Yulduz Xurramovna', initials: 'TY', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2005, photo: 'tilavova-yulduz' },
    { name: 'Toshmurodova Gulhayo O‘ktam qizi', initials: 'TG', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi', since: 2019, photo: 'toshmurodova-gulhayo' },
    { name: 'Turopova Gulshod Omonkeldiyevna', initials: 'TG', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 1998, photo: 'turopova-gulshod' },
    { name: 'Tursunova Hamida Ro‘zimurodovna', initials: 'TH', subject: 'Fizika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2020, photo: 'tursunova-hamida' },
    { name: 'Umarova Saodat Ro‘ziyevna', initials: 'US', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 1997, photo: 'umarova-saodat' },
    { name: 'Xasanova Nilufar Xo‘jaqulovna', initials: 'XN', subject: 'Tarix', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2002, photo: 'xasanova-nilufar' },
    { name: 'Xayitova Gulnoz Shaymardanovna', initials: 'XG', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', since: 2004, photo: 'xayitova-gulnoz' },
    { name: 'Xayitova Nilufar Shahriddinovna', initials: 'XN', subject: 'Geografiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi', since: 2003, photo: 'xayitova-nilufar' },
    { name: 'Yangiboyeva Dilnoza Qurbonnazarovna', initials: 'YD', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi', since: 2013, photo: 'yangiboyeva-dilnoza' },
    { name: 'Yo‘ldosheva Zamira Qilichovna', initials: 'YZ', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi', since: 2006, photo: 'yoldosheva-zamira' },
    { name: 'Ziyadullayeva Shahzoda G‘ayrat qizi', initials: 'ZS', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi', photo: 'ziyadullayeva-shahzoda' },
  ]);

  /** Galereya — `wide`/`tall` katta to'rda kattaroq katak egallaydi. */
  const gallery = Object.freeze([
    { image: 'school-gate', title: 'Maktab darvozasi', category: 'Maktab hududi', layout: 'wide' },
    { image: 'classroom-lesson', title: 'Informatika darsi', category: 'Darslar' },
    { image: 'school-garden', title: 'Yashil xiyobon', category: 'Maktab hududi', layout: 'tall' },
    { image: 'library', title: 'Maktab kutubxonasi', category: 'Kutubxona' },
    { image: 'science-lab', title: 'Fizika xonasida dars', category: 'Darslar' },
    { image: 'school-building', title: 'Maktab binosi', category: 'Maktab hududi' },
    { image: 'classroom-empty', title: 'Yo‘l harakati qoidalari xonasi', category: 'Xonalar' },
    { image: 'computer-class', title: 'Informatika xonasi', category: 'Xonalar', layout: 'wide' },
    { image: 'library-shelves', title: 'Kitob javonlari orasida', category: 'Kutubxona' },
    { image: 'assembly-hall', title: 'Majlislar xonasi', category: 'Xonalar' },
    { image: 'classroom-students', title: 'Kompyuterda amaliy mashg‘ulot', category: 'Darslar' },
    { image: 'school-alley', title: 'Maktabga olib boruvchi xiyobon', category: 'Maktab hududi' },
    { image: 'classroom-bright', title: 'Yangi partalar bilan jihozlangan sinf', category: 'Xonalar' },
    { image: 'teacher-board', title: 'Ustoz va shogirdlar', category: 'Darslar' },
    { image: 'library-reading', title: 'Kutubxonaning o‘qish zali', category: 'Kutubxona' },
    { image: 'school-yard', title: 'Maktab hovlisi', category: 'Maktab hududi' },
  ]);

  window.School26 = Object.assign(window.School26 || {}, {
    data: Object.freeze({ school, social, stats, news, teachers, gallery }),
  });
})();
