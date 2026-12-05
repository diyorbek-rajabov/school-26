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
    { icon: 'graduation-cap', value: 80, suffix: '+', label: 'O‘qituvchilar soni' },
    { icon: 'school', value: 40, suffix: '', label: 'Sinflar soni' },
    { icon: 'award', value: 30, suffix: '+', label: 'Ta’lim yillari' },
  ]);

  /** Yangiliklar — NAMUNA kontent. Sana formati: YYYY-MM-DD. */
  const news = Object.freeze([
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
   * O'qituvchilar — NAMUNA profillar (haqiqiy shaxslar emas).
   * `name` ni o'qituvchining F.I.Sh. bilan, `initials` ni bosh harflari bilan almashtiring.
   * Portret qo'shish uchun `photo: 'fayl-nomi'` maydonini qo'shish mumkin (kelgusida).
   */
  const teachers = Object.freeze([
    { name: 'Ism Familiya', initials: 'MA', subject: 'Matematika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'FI', subject: 'Fizika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'IT', subject: 'Informatika', department: 'Aniq fanlar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'ON', subject: 'Ona tili va adabiyot', department: 'Gumanitar fanlar', position: 'Metodbirlashma rahbari' },
    { name: 'Ism Familiya', initials: 'IN', subject: 'Ingliz tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'RU', subject: 'Rus tili', department: 'Xorijiy tillar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'KI', subject: 'Kimyo', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'BI', subject: 'Biologiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'TA', subject: 'Tarix', department: 'Gumanitar fanlar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'GE', subject: 'Geografiya', department: 'Tabiiy fanlar', position: 'Fan o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'BS', subject: 'Boshlang‘ich ta’lim', department: 'Boshlang‘ich sinflar', position: 'Sinf o‘qituvchisi' },
    { name: 'Ism Familiya', initials: 'JT', subject: 'Jismoniy tarbiya', department: 'Sport va san’at', position: 'Fan o‘qituvchisi' },
  ]);

  /** Galereya — `wide`/`tall` katta to'rda kattaroq katak egallaydi. */
  const gallery = Object.freeze([
    { image: 'school-building', title: 'Maktab binosi', category: 'Maktab binosi', layout: 'wide' },
    { image: 'classroom-lesson', title: 'Faol dars jarayoni', category: 'Sinfxonalar' },
    { image: 'graduation', title: 'Bitiruv kechasi', category: 'Tadbirlar', layout: 'tall' },
    { image: 'classroom-students', title: 'Sinfda guruh bilan ishlash', category: 'Sinfxonalar' },
    { image: 'student-success', title: 'Yutuqlarimiz bilan faxrlanamiz', category: 'Yutuqlar' },
    { image: 'library', title: 'Maktab kutubxonasi', category: 'Maktab binosi' },
    { image: 'science-lab', title: 'Kimyo laboratoriyasi', category: 'Sinfxonalar' },
    { image: 'teamwork', title: 'Loyiha ustida jamoaviy ish', category: 'Faoliyat', layout: 'wide' },
    { image: 'young-learners', title: 'Boshlang‘ich sinf o‘quvchilari', category: 'Faoliyat' },
    { image: 'assembly-hall', title: 'Majlislar zali', category: 'Tadbirlar' },
    { image: 'computer-class', title: 'Informatika darsi', category: 'Sinfxonalar' },
    { image: 'student-focus', title: 'Mustaqil ta’lim', category: 'Faoliyat' },
    { image: 'seminar', title: 'Ustozlar seminari', category: 'Tadbirlar' },
    { image: 'teacher-board', title: 'Darsda yangi mavzu', category: 'Sinfxonalar' },
    { image: 'classroom-group', title: 'Ochiq dars', category: 'Faoliyat' },
    { image: 'library-aisle', title: 'Kitob javonlari orasida', category: 'Maktab binosi' },
  ]);

  window.School26 = Object.assign(window.School26 || {}, {
    data: Object.freeze({ school, social, stats, news, teachers, gallery }),
  });
})();
