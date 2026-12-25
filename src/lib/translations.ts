import type { Lang } from "@/types";

export interface Translations {
  brand: string;
  brandSub: string;
  seasonBadge: string;
  nav: {
    home: string;
    about: string;
    courses: string;
    coaches: string;
    play: string;
    register: string;
    admin: string;
  };
  common: {
    learnMore: string;
    startNow: string;
    enrollNow: string;
    viewAll: string;
    bookTrial: string;
    monthly: string;
    spotsLeft: string;
    lessons: string;
    popular: string;
    snowOn: string;
    snowOff: string;
    backHome: string;
    close: string;
    submit: string;
    cancel: string;
    delete: string;
    search: string;
    all: string;
    save: string;
    reset: string;
    uzs: string;
  };
  hero: {
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statStudents: string;
    statCoaches: string;
    statWinRate: string;
    statTitles: string;
    cardLabel: string;
    cardTitle: string;
    cardDesc: string;
  };
  home: {
    pillarsTag: string;
    pillarsTitle: string;
    pillars: { title: string; desc: string }[];
    programsTag: string;
    programsTitle: string;
    programsDesc: string;
    winterTag: string;
    winterTitle: string;
    winterDesc: string;
    winterDateLabel: string;
    winterPrizeLabel: string;
    winterSpotsLabel: string;
    coachesTag: string;
    coachesTitle: string;
    coachesDesc: string;
    testimonialsTag: string;
    testimonialsTitle: string;
    ctaTag: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    ctaPlay: string;
  };
  about: {
    tag: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    valuesTitle: string;
    values: { title: string; desc: string }[];
    milestonesTitle: string;
    milestones: { year: string; title: string; desc: string }[];
    faqTitle: string;
    faqs: { q: string; a: string }[];
    contactTitle: string;
    contactSent: string;
    yourName: string;
    yourEmail: string;
    yourPhone: string;
    subject: string;
    message: string;
    sendMsg: string;
  };
  courses: {
    tag: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      beginner: string;
      intermediate: string;
      advanced: string;
      kids: string;
      private: string;
    };
    curriculum: string;
    coach: string;
    schedule: string;
    duration: string;
    empty: string;
  };
  coaches: {
    tag: string;
    title: string;
    subtitle: string;
    rating: string;
    experience: string;
    years: string;
    students: string;
    languages: string;
    achievements: string;
    bookLesson: string;
  };
  arena: {
    tag: string;
    title: string;
    subtitle: string;
    modeAi: string;
    modeFriend: string;
    difficulty: string;
    easy: string;
    medium: string;
    hard: string;
    newGame: string;
    undo: string;
    flip: string;
    hint: string;
    soundOn: string;
    soundOff: string;
    boardTheme: string;
    themeWinter: string;
    themeClassic: string;
    themeEmerald: string;
    whiteTurn: string;
    blackTurn: string;
    aiThinking: string;
    check: string;
    checkmate: string;
    stalemate: string;
    draw: string;
    whiteWins: string;
    blackWins: string;
    moves: string;
    noMoves: string;
    captured: string;
    you: string;
    ai: string;
    player1: string;
    player2: string;
    playAgain: string;
    material: string;
    resign: string;
    confirmResign: string;
    yes: string;
    no: string;
    offerDraw: string;
    drawOffered: string;
    acceptDraw: string;
    declineDraw: string;
    aiAcceptedDraw: string;
    aiDeclinedDraw: string;
    resigned: string;
    whiteResigned: string;
    blackResigned: string;
    timeOut: string;
    elo: string;
    wins: string;
    losses: string;
    draws: string;
    timeControl: string;
    unlimited: string;
    copyPgn: string;
    copied: string;
    drawAgreed: string;
  };
  register: {
    tag: string;
    title: string;
    subtitle: string;
    fullName: string;
    fullNamePh: string;
    age: string;
    phone: string;
    email: string;
    course: string;
    level: string;
    preferredTime: string;
    morning: string;
    afternoon: string;
    evening: string;
    weekend: string;
    notes: string;
    notesPh: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    registerAnother: string;
    promise1: string;
    promise2: string;
    promise3: string;
  };
  admin: {
    loginTag: string;
    loginTitle: string;
    loginSubtitle: string;
    username: string;
    password: string;
    signIn: string;
    invalidCreds: string;
    demoHint: string;
    dashboard: string;
    enrollments: string;
    courses: string;
    coaches: string;
    students: string;
    tournaments: string;
    messages: string;
    settings: string;
    logout: string;
    viewSite: string;
    totalStudents: string;
    pendingApps: string;
    activeCourses: string;
    upcomingEvents: string;
    approve: string;
    reject: string;
    approved: string;
    pending: string;
    rejected: string;
    markRead: string;
    unread: string;
    read: string;
    savedToast: string;
    resetData: string;
    academyPhone: string;
    academyEmail: string;
    academyAddress: string;
    enrollmentTrend: string;
    recentApps: string;
    addCourse: string;
    courseTitleUz: string;
    coursePrice: string;
    courseDuration: string;
    courseSchedule: string;
    addTournament: string;
    tournamentTitleUz: string;
    tournamentDate: string;
    tournamentPrize: string;
  };
  footer: {
    tagline: string;
    pages: string;
    academy: string;
    contact: string;
    hours: string;
    rights: string;
  };
}

const uz: Translations = {
  brand: "RUKH",
  brandSub: "Chess Academy",
  seasonBadge: "Qishki Mavsum 2026–2027",
  nav: {
    home: "Bosh sahifa",
    about: "Biz haqimizda",
    courses: "Kurslar",
    coaches: "Murabbiylar",
    play: "Shaxmat Arena",
    register: "Ro'yxatdan o'tish",
    admin: "Admin",
  },
  common: {
    learnMore: "Batafsil",
    startNow: "Boshlash",
    enrollNow: "Kursga yozilish",
    viewAll: "Barchasini ko'rish",
    bookTrial: "Sinov darsi",
    monthly: "/ oyiga",
    spotsLeft: "ta joy qoldi",
    lessons: "dars",
    popular: "Ommabop",
    snowOn: "Qor yoqilgan",
    snowOff: "Qor o'chirilgan",
    backHome: "Bosh sahifaga qaytish",
    close: "Yopish",
    submit: "Yuborish",
    cancel: "Bekor qilish",
    delete: "O'chirish",
    search: "Qidirish...",
    all: "Barchasi",
    save: "Saqlash",
    reset: "Tiklash",
    uzs: "so'm",
  },
  hero: {
    titleLine1: "Aqlni charxla.",
    titleHighlight: "O'yinni boshqar.",
    subtitle:
      "Grossmeysterlar bilan jonli darslar, haftalik turnirlar va ELO reytingli interaktiv shaxmat arenasi — hammasi bitta platformada.",
    primaryCta: "Ro'yxatdan o'tish",
    secondaryCta: "Hoziroq o'ynash",
    statStudents: "Faol o'quvchilar",
    statCoaches: "FIDE murabbiylar",
    statWinRate: "Turnir g'alabalari",
    statTitles: "Xalqaro unvonlar",
    cardLabel: "Jonli Arena • ELO",
    cardTitle: "RUKH AI ni sinab ko'ring",
    cardDesc: "ELO reyting, soat, Resign va Draw bilan",
  },
  home: {
    pillarsTag: "Bizning ustunligimiz",
    pillarsTitle: "Nima uchun aynan RUKH?",
    pillars: [
      {
        title: "FIDE & GM Metodika",
        desc: "Xalqaro grossmeysterlar tomonidan tuzilgan bosqichma-bosqich o'quv dasturi va individual yondashuv.",
      },
      {
        title: "Kichik guruhlar",
        desc: "Har bir guruhda ko'pi bilan 8 nafar o'quvchi — har bir yurish va partiya murabbiy e'tiborida.",
      },
      {
        title: "Haftalik turnirlar",
        desc: "Real musobaqa bosimi, reytingli rapid/blitz turnirlar va har oyda qimmatbaho mukofotlar.",
      },
      {
        title: "Chuqur tahlil",
        desc: "Dvigatel va klassik fikrlash uyg'unligi bilan xatolarni ildizidan yo'qotish tizimi.",
      },
    ],
    programsTag: "Ta'lim dasturlari",
    programsTitle: "Har bir daraja uchun mukammal yo'nalish",
    programsDesc: "Bolalar, havaskorlar va professional shaxmatchilar uchun maxsus ishlab chiqilgan kurslar.",
    winterTag: "Mavsumning bosh tadbiri",
    winterTitle: "RUKH Qishki Kubogi 2027",
    winterDesc: "Toshkentning eng nufuzli qishki rapid turnirida qatnashing. Reytingli partiyalar, qorli premium muhit va grossmeysterlar bilan jonli uchrashuv.",
    winterDateLabel: "Sana",
    winterPrizeLabel: "Mukofot jamg'armasi",
    winterSpotsLabel: "Qatnashchilar",
    coachesTag: "Murabbiylar jamoasi",
    coachesTitle: "Jahon darajasidagi ustozlar",
    coachesDesc: "Tajribali grossmeysterlar va xalqaro masterlardan bevosita saboq oling.",
    testimonialsTag: "Natijalar va fikrlar",
    testimonialsTitle: "O'quvchilar va ota-onalar e'tirofi",
    ctaTag: "Bepul sinov darsi",
    ctaTitle: "Birinchi yurishingizni bugun tashlang",
    ctaDesc: "Akademiyamizga tashrif buyuring, darajangizni aniqlang va murabbiyimiz bilan bepul sinov mashg'ulotida qatnashing.",
    ctaBtn: "Ro'yxatdan o'tish",
    ctaPlay: "Arenaga o'tish",
  },
  about: {
    tag: "Biz haqimizda",
    title: "Fikr san'ati va shaxmat madaniyati markazi",
    subtitle: "2018-yildan buyon RUKH Chess Academy yosh iste'dodlar va strategik fikrlovchilarni birlashtirib kelmoqda.",
    storyTitle: "Bizning hikoyamiz",
    storyP1: "RUKH akademiyasi oddiy to'garak sifatida emas, balki jahon chempionlariga xos intizom, nafosat va ilmiy tahlil maktabi sifatida tashkil etilgan.",
    storyP2: "Bugungi kunda bizning 700 dan ortiq bitiruvchilarimiz mamlakat va xalqaro musobaqalarda sovrinli o'rinlarni egallab kelmoqda.",
    valuesTitle: "Qadriyatlarimiz",
    values: [
      { title: "Intizom", desc: "Har bir buyuk g'alaba kundalik kichik va aniq qadamlardan boshlanadi." },
      { title: "Halollik va hurmat", desc: "Shaxmat taxtasi ortidagi raqib — eng yaxshi ustozimizdir." },
      { title: "Innovatsiya", desc: "Klassik merosni zamonaviy tahlil va texnologiyalar bilan birlashtiramiz." },
    ],
    milestonesTitle: "Yutuqlar yo'li",
    milestones: [
      { year: "2018", title: "Tashkil topish", desc: "Toshkent markazida birinchi RUKH zali ochildi." },
      { year: "2021", title: "FIDE e'tirofi", desc: "15 nafar o'quvchi ilk xalqaro reyting unvonlariga erishdi." },
      { year: "2024", title: "Yangi premium kampus", desc: "Zamonaviy turnir zali va tahlil kutubxonasi ishga tushdi." },
      { year: "2026", title: "Qishki Arena", desc: "Onlayn shaxmat platformasi va xalqaro kubok yo'lga qo'yildi." },
    ],
    faqTitle: "Ko'p beriladigan savollar",
    faqs: [
      { q: "Necha yoshdan qabul qilasiz?", a: "Bolalar guruhlariga 6 yoshdan qabul qilamiz. Kattalar uchun yosh chegarasi yo'q." },
      { q: "Boshlang'ich bilim kerakmi?", a: "Yo'q! «Shaxmat Asoslari» guruhimizda noldan boshlab hamma narsani o'rgatamiz." },
      { q: "Darslar qaysi tillarda olib boriladi?", a: "Barcha darslar o'zbek, rus va ingliz tillarida olib boriladi." },
      { q: "Sinov darsi bepulmi?", a: "Ha, birinchi tanishuv va diagnostika darsi mutlaqo bepul." },
    ],
    contactTitle: "Bizga xabar yozing",
    contactSent: "Xabaringiz yuborildi! Tez orada siz bilan bog'lanamiz.",
    yourName: "Ismingiz",
    yourEmail: "Email manzilingiz",
    yourPhone: "Telefon raqamingiz",
    subject: "Mavzu",
    message: "Xabaringiz",
    sendMsg: "Xabar yuborish",
  },
  courses: {
    tag: "Kurslar katalogi",
    title: "O'zingizga mos dasturni tanlang",
    subtitle: "Har bir kurs amaliy partiyalar, uy vazifalari va murabbiy nazorati bilan boyitilgan.",
    filters: {
      all: "Barchasi",
      beginner: "Boshlang'ich",
      intermediate: "O'rta",
      advanced: "Professional",
      kids: "Bolalar",
      private: "Individual",
    },
    curriculum: "Dastur tarkibi",
    coach: "Murabbiy",
    schedule: "Jadval",
    duration: "Davomiyligi",
    empty: "Bu yo'nalish bo'yicha kurs topilmadi.",
  },
  coaches: {
    tag: "Ustozlar",
    title: "Akademiyamiz grossmeysterlari",
    subtitle: "Har bir murabbiy — amaliyotchi chempion va tajribali pedagog.",
    rating: "FIDE Reyting",
    experience: "Tajriba",
    years: "yil",
    students: "O'quvchilar",
    languages: "Tillar",
    achievements: "Yutuqlar",
    bookLesson: "Darsga yozilish",
  },
  arena: {
    tag: "Interaktiv Shaxmat",
    title: "RUKH Shaxmat Arena",
    subtitle: "Aqlli AI yoki do'stingizga qarshi o'ynang. Qishki muzli taxta va jonli ovoz effektlari bilan.",
    modeAi: "AI ga qarshi",
    modeFriend: "Do'st bilan",
    difficulty: "Qiyinlik",
    easy: "Oson",
    medium: "O'rta",
    hard: "Qiyin",
    newGame: "Yangi o'yin",
    undo: "Orqaga",
    flip: "Aylantirish",
    hint: "Maslahat",
    soundOn: "Ovoz yoniq",
    soundOff: "Ovoz o'chiq",
    boardTheme: "Taxta dizayni",
    themeWinter: "Qishki Muz",
    themeClassic: "Klassik Yog'och",
    themeEmerald: "Zumrad",
    whiteTurn: "Oqlar navbati",
    blackTurn: "Qoralar navbati",
    aiThinking: "AI o'ylamoqda...",
    check: "SHOH!",
    checkmate: "SHOH VA MOT!",
    stalemate: "PAT — DURANG",
    draw: "DURANG",
    whiteWins: "Oqlar g'alaba qozondi",
    blackWins: "Qoralar g'alaba qozondi",
    moves: "Yurishlar tarixi",
    noMoves: "O'yinni boshlash uchun donani suring",
    captured: "Olingan donalar",
    you: "Siz (Oq)",
    ai: "RUKH AI (Qora)",
    player1: "1-o'yinchi (Oq)",
    player2: "2-o'yinchi (Qora)",
    playAgain: "Yana o'ynash",
    material: "Ustunlik",
    resign: "Taslim bo'lish",
    confirmResign: "Rostdan ham taslim bo'lasizmi?",
    yes: "Ha",
    no: "Yo'q",
    offerDraw: "Durang",
    drawOffered: "Durang taklif qilindi",
    acceptDraw: "Qabul qilish",
    declineDraw: "Rad etish",
    aiAcceptedDraw: "AI durangni qabul qildi!",
    aiDeclinedDraw: "AI durangni rad etdi — o'yin davom etadi.",
    resigned: "TASLIM BO'LDI",
    whiteResigned: "Oqlar taslim bo'ldi",
    blackResigned: "Qoralar taslim bo'ldi",
    timeOut: "VAQT TUGADI",
    elo: "ELO Reyting",
    wins: "G'alaba",
    losses: "Mag'lubiyat",
    draws: "Durang",
    timeControl: "Vaqt",
    unlimited: "Cheksiz",
    copyPgn: "PGN nusxa",
    copied: "Nusxa olindi!",
    drawAgreed: "Kelishilgan durang",
  },
  register: {
    tag: "Ro'yxatdan o'tish",
    title: "Akademiyaga qo'shiling",
    subtitle: "Quyidagi formani to'ldiring — menejerimiz 2 soat ichida siz bilan bog'lanib, bepul sinov darsini belgilaydi.",
    fullName: "To'liq ism-familiya",
    fullNamePh: "Masalan: Azizbek Toshmatov",
    age: "Yosh",
    phone: "Telefon raqam",
    email: "Email (ixtiyoriy)",
    course: "Kursni tanlang",
    level: "Hozirgi darajangiz",
    preferredTime: "Qulay vaqt",
    morning: "Ertalab (09:00–12:00)",
    afternoon: "Tushdan keyin (14:00–17:00)",
    evening: "Kechqurun (17:30–20:30)",
    weekend: "Dam olish kunlari",
    notes: "Qo'shimcha izoh",
    notesPh: "Reytingingiz yoki maqsadlaringiz haqida qisqacha yozing...",
    submitBtn: "Arizani yuborish",
    successTitle: "Arizangiz muvaffaqiyatli qabul qilindi!",
    successDesc: "Tabriklaymiz! Arizangiz admin panelga yuborildi. Tez orada mutaxassisimiz siz bilan bog'lanadi.",
    registerAnother: "Yana ariza qoldirish",
    promise1: "Bepul diagnostika va birinchi sinov darsi",
    promise2: "Grossmeysterlar bilan jonli tahlil va turnirlar",
    promise3: "Moslashuvchan jadval va 3 tilda ta'lim",
  },
  admin: {
    loginTag: "Boshqaruv Paneli",
    loginTitle: "Admin tizimiga kirish",
    loginSubtitle: "RUKH Chess Academy boshqaruv paneliga kirish uchun ma'lumotlaringizni kiriting.",
    username: "Login",
    password: "Parol",
    signIn: "Kirish",
    invalidCreds: "Login yoki parol noto'g'ri!",
    demoHint: "Demo kirish: login «salom» • parol «0000»",
    dashboard: "Boshqaruv",
    enrollments: "Arizalar",
    courses: "Kurslar",
    coaches: "Murabbiylar",
    students: "O'quvchilar",
    tournaments: "Turnirlar",
    messages: "Xabarlar",
    settings: "Sozlamalar",
    logout: "Chiqish",
    viewSite: "Saytga o'tish",
    totalStudents: "Jami o'quvchilar",
    pendingApps: "Yangi arizalar",
    activeCourses: "Faol kurslar",
    upcomingEvents: "Yaqin turnirlar",
    approve: "Tasdiqlash",
    reject: "Rad etish",
    approved: "Tasdiqlangan",
    pending: "Kutilmoqda",
    rejected: "Rad etilgan",
    markRead: "O'qildi",
    unread: "Yangi",
    read: "O'qilgan",
    savedToast: "O'zgarishlar saqlandi!",
    resetData: "Demo ma'lumotlarni tiklash",
    academyPhone: "Telefon raqam",
    academyEmail: "Email manzil",
    academyAddress: "Manzil",
    enrollmentTrend: "Oylik arizalar dinamikasi",
    recentApps: "So'nggi arizalar",
    addCourse: "Kurs qo'shish",
    courseTitleUz: "Kurs nomi",
    coursePrice: "Oylik narx (so'm)",
    courseDuration: "Davomiyligi",
    courseSchedule: "Jadval",
    addTournament: "Turnir qo'shish",
    tournamentTitleUz: "Turnir nomi",
    tournamentDate: "Sana",
    tournamentPrize: "Mukofot jamg'armasi",
  },
  footer: {
    tagline: "Grossmeysterlar mahorati, intizom va zamonaviy shaxmat madaniyati markazi.",
    pages: "Sahifalar",
    academy: "Akademiya",
    contact: "Aloqa",
    hours: "Du–Yak: 09:00 – 21:00",
    rights: "Barcha huquqlar himoyalangan.",
  },
};

const ru: Translations = {
  brand: "RUKH",
  brandSub: "Chess Academy",
  seasonBadge: "Зимний сезон 2026–2027",
  nav: {
    home: "Главная",
    about: "О нас",
    courses: "Курсы",
    coaches: "Тренеры",
    play: "Шахматная арена",
    register: "Регистрация",
    admin: "Админ",
  },
  common: {
    learnMore: "Подробнее",
    startNow: "Начать",
    enrollNow: "Записаться",
    viewAll: "Смотреть все",
    bookTrial: "Пробный урок",
    monthly: "/ месяц",
    spotsLeft: "мест осталось",
    lessons: "уроков",
    popular: "Популярный",
    snowOn: "Снег включён",
    snowOff: "Снег выключен",
    backHome: "На главную",
    close: "Закрыть",
    submit: "Отправить",
    cancel: "Отмена",
    delete: "Удалить",
    search: "Поиск...",
    all: "Все",
    save: "Сохранить",
    reset: "Сбросить",
    uzs: "сум",
  },
  hero: {
    titleLine1: "Точи стратегию.",
    titleHighlight: "Владей доской.",
    subtitle:
      "Уроки с гроссмейстерами, еженедельные турниры и интерактивная арена с рейтингом ELO — всё в одном месте.",
    primaryCta: "Записаться",
    secondaryCta: "Играть сейчас",
    statStudents: "Активных учеников",
    statCoaches: "Тренеров FIDE",
    statWinRate: "Побед в турнирах",
    statTitles: "Титулов FIDE",
    cardLabel: "Живая арена • ELO",
    cardTitle: "Сыграй против RUKH AI",
    cardDesc: "ELO рейтинг, часы, Resign и Draw",
  },
  home: {
    pillarsTag: "Наши преимущества",
    pillarsTitle: "Почему выбирают RUKH?",
    pillars: [
      {
        title: "Методика GM & FIDE",
        desc: "Пошаговая программа от международных гроссмейстеров с персональной обратной связью.",
      },
      {
        title: "Малые группы",
        desc: "До 8 учеников в группе — каждая партия и каждый ход под вниманием наставника.",
      },
      {
        title: "Турниры каждую неделю",
        desc: "Живая конкуренция, рейтинговые рапид и блиц турниры с ценными призами.",
      },
      {
        title: "Глубокий анализ",
        desc: "Баланс классического мышления и современного компьютерного разбора партий.",
      },
    ],
    programsTag: "Программы обучения",
    programsTitle: "Идеальный курс для каждого уровня",
    programsDesc: "Специальные программы для детей, любителей и сильных турнирных игроков.",
    winterTag: "Главное событие сезона",
    winterTitle: "Зимний кубок RUKH 2027",
    winterDesc: "Примите участие в самом престижном зимнем рапид-турнире Ташкента. Уютная атмосфера, живые партии и встречи с гроссмейстерами.",
    winterDateLabel: "Дата",
    winterPrizeLabel: "Призовой фонд",
    winterSpotsLabel: "Участники",
    coachesTag: "Команда тренеров",
    coachesTitle: "Наставники мирового уровня",
    coachesDesc: "Учитесь напрямую у действующих гроссмейстеров и международных мастеров.",
    testimonialsTag: "Отзывы и результаты",
    testimonialsTitle: "Нам доверяют ученики и родители",
    ctaTag: "Бесплатный пробный урок",
    ctaTitle: "Сделайте свой первый ход сегодня",
    ctaDesc: "Посетите академию, пройдите диагностику уровня и получите бесплатное первое занятие.",
    ctaBtn: "Регистрация",
    ctaPlay: "Перейти в арену",
  },
  about: {
    tag: "О нас",
    title: "Центр стратегии и шахматной культуры",
    subtitle: "С 2018 года RUKH Chess Academy объединяет юные таланты и амбициозных стратегов.",
    storyTitle: "Наша история",
    storyP1: "RUKH создавалась не как обычный кружок, а как школа дисциплины, эстетики и научного анализа шахмат.",
    storyP2: "Сегодня более 700 наших выпускников успешно выступают на национальных и международных турнирах.",
    valuesTitle: "Наши ценности",
    values: [
      { title: "Дисциплина", desc: "Каждая большая победа складывается из точных ежедневных шагов." },
      { title: "Уважение", desc: "Соперник за доской — наш главный учитель и источник роста." },
      { title: "Инновации", desc: "Соединяем классическую школу с современными технологиями анализа." },
    ],
    milestonesTitle: "Наш путь",
    milestones: [
      { year: "2018", title: "Основание", desc: "Открытие первого зала RUKH в центре Ташкента." },
      { year: "2021", title: "Признание FIDE", desc: "15 учеников впервые получили международные титулы." },
      { year: "2024", title: "Новый кампус", desc: "Запущен современный турнирный зал и библиотека." },
      { year: "2026", title: "Зимняя арена", desc: "Запуск онлайн-арены и международного Зимнего кубка." },
    ],
    faqTitle: "Частые вопросы",
    faqs: [
      { q: "С какого возраста принимаете?", a: "В детские группы принимаем с 6 лет. Для взрослых ограничений нет." },
      { q: "Нужны ли базовые знания?", a: "Нет! В группе «Основы шахмат» мы обучаем всему с полного нуля." },
      { q: "На каких языках проходят уроки?", a: "Занятия проводятся на узбекском, русском и английском языках." },
      { q: "Пробный урок бесплатный?", a: "Да, первая диагностика и пробное занятие полностью бесплатны." },
    ],
    contactTitle: "Напишите нам",
    contactSent: "Сообщение отправлено! Мы скоро свяжемся с вами.",
    yourName: "Ваше имя",
    yourEmail: "Email",
    yourPhone: "Телефон",
    subject: "Тема",
    message: "Сообщение",
    sendMsg: "Отправить сообщение",
  },
  courses: {
    tag: "Каталог курсов",
    title: "Выберите свою программу",
    subtitle: "Каждый курс включает практику, домашние задания и контроль тренера.",
    filters: {
      all: "Все",
      beginner: "Начинающий",
      intermediate: "Средний",
      advanced: "Профи",
      kids: "Дети",
      private: "Индивидуально",
    },
    curriculum: "Программа курса",
    coach: "Тренер",
    schedule: "Расписание",
    duration: "Длительность",
    empty: "Курсы в этой категории не найдены.",
  },
  coaches: {
    tag: "Наставники",
    title: "Гроссмейстеры академии",
    subtitle: "Каждый тренер — действующий чемпион и опытный педагог.",
    rating: "Рейтинг FIDE",
    experience: "Опыт",
    years: "лет",
    students: "Учеников",
    languages: "Языки",
    achievements: "Достижения",
    bookLesson: "Записаться на урок",
  },
  arena: {
    tag: "Интерактивные шахматы",
    title: "Шахматная арена RUKH",
    subtitle: "Сыграйте против умного AI или друга. Зимняя ледяная доска и звуковые эффекты.",
    modeAi: "Против AI",
    modeFriend: "С другом",
    difficulty: "Сложность",
    easy: "Лёгкий",
    medium: "Средний",
    hard: "Сложный",
    newGame: "Новая игра",
    undo: "Назад",
    flip: "Перевернуть",
    hint: "Подсказка",
    soundOn: "Звук вкл",
    soundOff: "Звук выкл",
    boardTheme: "Стиль доски",
    themeWinter: "Зимний лёд",
    themeClassic: "Классика",
    themeEmerald: "Изумруд",
    whiteTurn: "Ход белых",
    blackTurn: "Ход чёрных",
    aiThinking: "AI думает...",
    check: "ШАХ!",
    checkmate: "ШАХ И МАТ!",
    stalemate: "ПАТ — НИЧЬЯ",
    draw: "НИЧЬЯ",
    whiteWins: "Белые победили",
    blackWins: "Чёрные победили",
    moves: "История ходов",
    noMoves: "Сделайте первый ход на доске",
    captured: "Взятые фигуры",
    you: "Вы (Белые)",
    ai: "RUKH AI (Чёрные)",
    player1: "Игрок 1 (Белые)",
    player2: "Игрок 2 (Чёрные)",
    playAgain: "Сыграть снова",
    material: "Перевес",
    resign: "Сдаться",
    confirmResign: "Точно хотите сдаться?",
    yes: "Да",
    no: "Нет",
    offerDraw: "Ничья",
    drawOffered: "Предложена ничья",
    acceptDraw: "Принять",
    declineDraw: "Отклонить",
    aiAcceptedDraw: "AI принял ничью!",
    aiDeclinedDraw: "AI отклонил ничью — игра продолжается.",
    resigned: "СДАЧА",
    whiteResigned: "Белые сдались",
    blackResigned: "Чёрные сдались",
    timeOut: "ВРЕМЯ ВЫШЛО",
    elo: "Рейтинг ELO",
    wins: "Победы",
    losses: "Поражения",
    draws: "Ничьи",
    timeControl: "Время",
    unlimited: "Без лимита",
    copyPgn: "Копировать PGN",
    copied: "Скопировано!",
    drawAgreed: "Ничья по соглашению",
  },
  register: {
    tag: "Регистрация",
    title: "Присоединяйтесь к академии",
    subtitle: "Заполните форму — наш менеджер свяжется с вами в течение 2 часов и назначит бесплатный урок.",
    fullName: "Имя и фамилия",
    fullNamePh: "Например: Азизбек Тошматов",
    age: "Возраст",
    phone: "Телефон",
    email: "Email (необязательно)",
    course: "Выберите курс",
    level: "Текущий уровень",
    preferredTime: "Удобное время",
    morning: "Утро (09:00–12:00)",
    afternoon: "День (14:00–17:00)",
    evening: "Вечер (17:30–20:30)",
    weekend: "Выходные",
    notes: "Комментарий",
    notesPh: "Напишите ваш рейтинг или цели обучения...",
    submitBtn: "Отправить заявку",
    successTitle: "Заявка успешно принята!",
    successDesc: "Поздравляем! Ваша заявка уже в админ-панели. Скоро мы свяжемся с вами.",
    registerAnother: "Отправить ещё заявку",
    promise1: "Бесплатная диагностика и пробный урок",
    promise2: "Живые разборы с гроссмейстерами",
    promise3: "Гибкий график и обучение на 3 языках",
  },
  admin: {
    loginTag: "Панель управления",
    loginTitle: "Вход в админ-панель",
    loginSubtitle: "Введите данные для доступа к управлению RUKH Chess Academy.",
    username: "Логин",
    password: "Пароль",
    signIn: "Войти",
    invalidCreds: "Неверный логин или пароль!",
    demoHint: "Демо вход: логин «salom» • пароль «0000»",
    dashboard: "Обзор",
    enrollments: "Заявки",
    courses: "Курсы",
    coaches: "Тренеры",
    students: "Ученики",
    tournaments: "Турниры",
    messages: "Сообщения",
    settings: "Настройки",
    logout: "Выйти",
    viewSite: "Открыть сайт",
    totalStudents: "Всего учеников",
    pendingApps: "Новые заявки",
    activeCourses: "Активные курсы",
    upcomingEvents: "Ближайшие турниры",
    approve: "Одобрить",
    reject: "Отклонить",
    approved: "Одобрено",
    pending: "Ожидает",
    rejected: "Отклонено",
    markRead: "Прочитано",
    unread: "Новое",
    read: "Прочитано",
    savedToast: "Изменения сохранены!",
    resetData: "Сбросить демо-данные",
    academyPhone: "Телефон",
    academyEmail: "Email",
    academyAddress: "Адрес",
    enrollmentTrend: "Динамика заявок по месяцам",
    recentApps: "Последние заявки",
    addCourse: "Добавить курс",
    courseTitleUz: "Название курса",
    coursePrice: "Цена в месяц (сум)",
    courseDuration: "Длительность",
    courseSchedule: "Расписание",
    addTournament: "Добавить турнир",
    tournamentTitleUz: "Название турнира",
    tournamentDate: "Дата",
    tournamentPrize: "Призовой фонд",
  },
  footer: {
    tagline: "Центр гроссмейстерского мастерства, дисциплины и современной шахматной культуры.",
    pages: "Страницы",
    academy: "Академия",
    contact: "Контакты",
    hours: "Пн–Вс: 09:00 – 21:00",
    rights: "Все права защищены.",
  },
};

const en: Translations = {
  brand: "RUKH",
  brandSub: "Chess Academy",
  seasonBadge: "Winter Season 2026–2027",
  nav: {
    home: "Home",
    about: "About",
    courses: "Courses",
    coaches: "Coaches",
    play: "Chess Arena",
    register: "Register",
    admin: "Admin",
  },
  common: {
    learnMore: "Learn more",
    startNow: "Get started",
    enrollNow: "Enroll now",
    viewAll: "View all",
    bookTrial: "Trial lesson",
    monthly: "/ month",
    spotsLeft: "spots left",
    lessons: "lessons",
    popular: "Popular",
    snowOn: "Snow on",
    snowOff: "Snow off",
    backHome: "Back to home",
    close: "Close",
    submit: "Submit",
    cancel: "Cancel",
    delete: "Delete",
    search: "Search...",
    all: "All",
    save: "Save",
    reset: "Reset",
    uzs: "UZS",
  },
  hero: {
    titleLine1: "Sharpen your mind.",
    titleHighlight: "Command the board.",
    subtitle:
      "Live Grandmaster coaching, weekly rated tournaments, and an interactive ELO chess arena — all in one modern academy.",
    primaryCta: "Register now",
    secondaryCta: "Play now",
    statStudents: "Active students",
    statCoaches: "FIDE coaches",
    statWinRate: "Tournament wins",
    statTitles: "FIDE titles",
    cardLabel: "Live Arena • ELO",
    cardTitle: "Challenge RUKH AI",
    cardDesc: "ELO ratings, clock, Resign & Draw",
  },
  home: {
    pillarsTag: "Why RUKH",
    pillarsTitle: "Built for serious thinkers",
    pillars: [
      {
        title: "GM & FIDE Curriculum",
        desc: "Structured progression authored by titled Grandmasters with personalized feedback.",
      },
      {
        title: "Small Cohorts",
        desc: "Maximum 8 students per class — every game and tactic receives direct coach attention.",
      },
      {
        title: "Weekly Tournaments",
        desc: "Real competitive pressure with rated rapid and blitz events every week.",
      },
      {
        title: "Deep Game Review",
        desc: "Classical understanding paired with modern analysis to eliminate recurring mistakes.",
      },
    ],
    programsTag: "Programs",
    programsTitle: "A tailored path for every level",
    programsDesc: "From curious beginners to ambitious tournament competitors and junior champions.",
    winterTag: "Season Flagship Event",
    winterTitle: "RUKH Winter Cup 2027",
    winterDesc: "Join Tashkent's signature winter rapid tournament. Rated rounds, warm luxury atmosphere, and live sessions with our Grandmasters.",
    winterDateLabel: "Date",
    winterPrizeLabel: "Prize pool",
    winterSpotsLabel: "Seats",
    coachesTag: "Faculty",
    coachesTitle: "Learn from world-class masters",
    coachesDesc: "Direct mentorship from active Grandmasters and International Masters.",
    testimonialsTag: "Stories",
    testimonialsTitle: "Trusted by students & parents",
    ctaTag: "Free Trial Session",
    ctaTitle: "Make your opening move today",
    ctaDesc: "Visit our academy, get a personal level evaluation, and join a complimentary trial lesson.",
    ctaBtn: "Register now",
    ctaPlay: "Open Arena",
  },
  about: {
    tag: "About us",
    title: "Where discipline meets strategic elegance",
    subtitle: "Since 2018, RUKH Chess Academy has shaped young prodigies and strategic minds.",
    storyTitle: "Our story",
    storyP1: "RUKH was founded not as a casual club, but as an academy dedicated to Grandmaster discipline, aesthetic clarity, and analytical rigor.",
    storyP2: "Today, more than 700 graduates compete and win across national and international events.",
    valuesTitle: "Core values",
    values: [
      { title: "Discipline", desc: "Every decisive victory is built from consistent daily practice." },
      { title: "Respect", desc: "The opponent across the board is our finest teacher." },
      { title: "Craft", desc: "Blending classical mastery with modern analytical tools." },
    ],
    milestonesTitle: "Milestones",
    milestones: [
      { year: "2018", title: "Founded", desc: "Opened our first RUKH hall in central Tashkent." },
      { year: "2021", title: "FIDE Recognition", desc: "15 academy students earned international titles." },
      { year: "2024", title: "Flagship Campus", desc: "Launched our modern tournament hall and library." },
      { year: "2026", title: "Winter Arena", desc: "Debuted the interactive online arena and Winter Cup." },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "What is the minimum age?", a: "Our junior cohorts start at age 6. Adult classes welcome all ages." },
      { q: "Do I need prior experience?", a: "Not at all! Chess Foundations starts from the very first move." },
      { q: "Which languages are available?", a: "Classes are taught in Uzbek, Russian, and English." },
      { q: "Is the trial lesson free?", a: "Yes, your first diagnostic and trial lesson is complimentary." },
    ],
    contactTitle: "Send us a message",
    contactSent: "Message sent! Our team will reach out shortly.",
    yourName: "Your name",
    yourEmail: "Email address",
    yourPhone: "Phone number",
    subject: "Subject",
    message: "Message",
    sendMsg: "Send message",
  },
  courses: {
    tag: "Course catalog",
    title: "Find your ideal training path",
    subtitle: "Every course combines live lessons, tactical assignments, and coach review.",
    filters: {
      all: "All",
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
      kids: "Kids",
      private: "Private",
    },
    curriculum: "Curriculum",
    coach: "Coach",
    schedule: "Schedule",
    duration: "Duration",
    empty: "No courses found in this category.",
  },
  coaches: {
    tag: "Coaches",
    title: "Our Grandmaster faculty",
    subtitle: "Active competitors and dedicated educators committed to your growth.",
    rating: "FIDE Rating",
    experience: "Experience",
    years: "yrs",
    students: "Students",
    languages: "Languages",
    achievements: "Achievements",
    bookLesson: "Book lesson",
  },
  arena: {
    tag: "Interactive Chess",
    title: "RUKH Chess Arena",
    subtitle: "Challenge our smart AI or play locally with a friend. Winter ice theme & synthesized sound.",
    modeAi: "vs AI",
    modeFriend: "vs Friend",
    difficulty: "Difficulty",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    newGame: "New game",
    undo: "Undo",
    flip: "Flip",
    hint: "Hint",
    soundOn: "Sound on",
    soundOff: "Sound off",
    boardTheme: "Board theme",
    themeWinter: "Winter Ice",
    themeClassic: "Classic Walnut",
    themeEmerald: "Emerald",
    whiteTurn: "White to move",
    blackTurn: "Black to move",
    aiThinking: "AI is thinking...",
    check: "CHECK!",
    checkmate: "CHECKMATE!",
    stalemate: "STALEMATE — DRAW",
    draw: "DRAW",
    whiteWins: "White wins",
    blackWins: "Black wins",
    moves: "Move history",
    noMoves: "Make your first move on the board",
    captured: "Captured pieces",
    you: "You (White)",
    ai: "RUKH AI (Black)",
    player1: "Player 1 (White)",
    player2: "Player 2 (Black)",
    playAgain: "Play again",
    material: "Advantage",
    resign: "Resign",
    confirmResign: "Are you sure you want to resign?",
    yes: "Yes",
    no: "No",
    offerDraw: "Draw",
    drawOffered: "Draw offered",
    acceptDraw: "Accept",
    declineDraw: "Decline",
    aiAcceptedDraw: "AI accepted the draw!",
    aiDeclinedDraw: "AI declined the draw — play on.",
    resigned: "RESIGNED",
    whiteResigned: "White resigned",
    blackResigned: "Black resigned",
    timeOut: "TIME OUT",
    elo: "ELO Rating",
    wins: "Wins",
    losses: "Losses",
    draws: "Draws",
    timeControl: "Clock",
    unlimited: "No limit",
    copyPgn: "Copy PGN",
    copied: "Copied!",
    drawAgreed: "Draw by agreement",
  },
  register: {
    tag: "Registration",
    title: "Join RUKH Academy",
    subtitle: "Complete the form below — our coordinator will contact you within 2 hours to schedule your free trial.",
    fullName: "Full name",
    fullNamePh: "e.g. Azizbek Toshmatov",
    age: "Age",
    phone: "Phone number",
    email: "Email (optional)",
    course: "Select course",
    level: "Current level",
    preferredTime: "Preferred schedule",
    morning: "Morning (09:00–12:00)",
    afternoon: "Afternoon (14:00–17:00)",
    evening: "Evening (17:30–20:30)",
    weekend: "Weekends",
    notes: "Notes",
    notesPh: "Share your rating or training goals...",
    submitBtn: "Submit registration",
    successTitle: "Registration received!",
    successDesc: "Welcome! Your application is now live in the admin panel. We will reach out very soon.",
    registerAnother: "Submit another",
    promise1: "Complimentary level check & trial lesson",
    promise2: "Live game reviews with titled masters",
    promise3: "Flexible schedule & 3 languages",
  },
  admin: {
    loginTag: "Control Center",
    loginTitle: "Admin sign in",
    loginSubtitle: "Enter your credentials to manage RUKH Chess Academy.",
    username: "Username",
    password: "Password",
    signIn: "Sign in",
    invalidCreds: "Invalid username or password!",
    demoHint: "Demo credentials: username «salom» • password «0000»",
    dashboard: "Dashboard",
    enrollments: "Enrollments",
    courses: "Courses",
    coaches: "Coaches",
    students: "Students",
    tournaments: "Tournaments",
    messages: "Messages",
    settings: "Settings",
    logout: "Log out",
    viewSite: "View site",
    totalStudents: "Total students",
    pendingApps: "Pending apps",
    activeCourses: "Active courses",
    upcomingEvents: "Upcoming events",
    approve: "Approve",
    reject: "Reject",
    approved: "Approved",
    pending: "Pending",
    rejected: "Rejected",
    markRead: "Mark read",
    unread: "Unread",
    read: "Read",
    savedToast: "Changes saved!",
    resetData: "Reset demo data",
    academyPhone: "Phone",
    academyEmail: "Email",
    academyAddress: "Address",
    enrollmentTrend: "Monthly enrollment trend",
    recentApps: "Recent applications",
    addCourse: "Add course",
    courseTitleUz: "Course title",
    coursePrice: "Monthly price (UZS)",
    courseDuration: "Duration",
    courseSchedule: "Schedule",
    addTournament: "Add tournament",
    tournamentTitleUz: "Tournament title",
    tournamentDate: "Date",
    tournamentPrize: "Prize pool",
  },
  footer: {
    tagline: "A premier center for Grandmaster craft, strategic discipline, and chess culture.",
    pages: "Pages",
    academy: "Academy",
    contact: "Contact",
    hours: "Mon–Sun: 09:00 – 21:00",
    rights: "All rights reserved.",
  },
};

export const translations: Record<Lang, Translations> = { uz, ru, en };

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US").format(amount).replace(/,/g, " ");
}
