import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  CoachItem,
  CourseItem,
  EnrollmentItem,
  EnrollmentStatus,
  MessageItem,
  StudentItem,
  TestimonialItem,
  TournamentItem,
} from "@/types";

const initialCourses: CourseItem[] = [
  {
    id: "crs-1",
    slug: "grandmaster-foundations",
    title: {
      uz: "Shaxmat Asoslari",
      ru: "Основы шахмат",
      en: "Chess Foundations",
    },
    description: {
      uz: "Noldan boshlab yurishlar, taktika, ochilish prinsiplari va asosiy endshpillarni mukammal o'rganing.",
      ru: "Освойте ходы, тактику, принципы дебютов и базовые эндшпили с полного нуля.",
      en: "Master piece mechanics, core tactics, opening principles, and essential endgames from scratch.",
    },
    level: "beginner",
    duration: "3 oy",
    schedule: "Du / Cho / Ju • 16:00",
    lessonsCount: 36,
    priceMonthly: 650000,
    spotsLeft: 5,
    coachName: "IM Malika Karimova",
    topics: {
      uz: ["Donalar qiymati va qoidalar", "Ikki yurishda mot va vilkalar", "Markazni nazorat qilish", "Oddiy piyoda endshpillari"],
      ru: ["Ценность фигур и правила", "Мат в 2 хода и вилки", "Контроль центра", "Простые пешечные эндшпили"],
      en: ["Piece values & rules", "Mate-in-2 & tactical forks", "Controlling the center", "Fundamental pawn endgames"],
    },
  },
  {
    id: "crs-2",
    slug: "tactical-mastery",
    title: {
      uz: "Taktik Mahorat",
      ru: "Тактическое мастерство",
      en: "Tactical Mastery",
    },
    description: {
      uz: "Kombinatsiyalar, hisob-kitob chuqurligi va pozitsion hujum texnikasini yangi bosqichga olib chiqing.",
      ru: "Выведите расчёт вариантов, комбинационное зрение и технику атаки на новый уровень.",
      en: "Elevate calculation depth, sacrificial combinations, and dynamic attacking play.",
    },
    level: "intermediate",
    duration: "4 oy",
    schedule: "Se / Pa / Sha • 17:30",
    lessonsCount: 48,
    priceMonthly: 950000,
    popular: true,
    spotsLeft: 3,
    coachName: "GM Rustam Alimov",
    topics: {
      uz: ["Chuqur hisob-kitob daraxti", "Ochilish tuzoqlari va gambitlar", "Qurbonsiz va qurbonli hujum", "Amaliy turnir tahlili"],
      ru: ["Глубокое дерево расчёта", "Дебютные ловушки и гамбиты", "Атака с жертвой и без", "Анализ турнирных партий"],
      en: ["Deep calculation trees", "Opening traps & gambits", "Positional & tactical sacrifices", "Tournament game reviews"],
    },
  },
  {
    id: "crs-3",
    slug: "elite-grandmaster-lab",
    title: {
      uz: "Elita Grossmeyster Laboratoriyasi",
      ru: "Элитная лаборатория GM",
      en: "Elite Grandmaster Lab",
    },
    description: {
      uz: "FIDE reytingi 1800+ bo'lgan o'yinchilar uchun individual repertuar, murakkab endshpil va psixologiya.",
      ru: "Индивидуальный репертуар, сложные эндшпили и психология для игроков с рейтингом 1800+.",
      en: "Bespoke opening repertoire, complex rook endgames, and tournament psychology for 1800+ players.",
    },
    level: "advanced",
    duration: "6 oy",
    schedule: "Du / Ju • 19:00",
    lessonsCount: 48,
    priceMonthly: 1500000,
    spotsLeft: 2,
    coachName: "GM Rustam Alimov",
    topics: {
      uz: ["Shaxsiy ochilish repertuari", "Rux va ot endshpillari", "Dvigatelsiz chuqur tahlil", "Xalqaro musobaqalarga tayyorgarlik"],
      ru: ["Личный дебютный репертуар", "Ладейные и коневые эндшпили", "Анализ без движка", "Подготовка к международным турнирам"],
      en: ["Personalized opening repertoire", "Rook & minor-piece mastery", "Engine-free deep analysis", "International event prep"],
    },
  },
  {
    id: "crs-4",
    slug: "junior-champions",
    title: {
      uz: "Yosh Chempionlar (6–12 yosh)",
      ru: "Юные чемпионы (6–12 лет)",
      en: "Junior Champions (Ages 6–12)",
    },
    description: {
      uz: "Bolalarda mantiqiy fikrlash, diqqat, xotira va sog'lom raqobat hissini interaktiv o'yin orqali rivojlantiramiz.",
      ru: "Развиваем логику, внимание, память и спортивный характер через живые интерактивные уроки.",
      en: "Building focus, memory, logic, and healthy competitive spirit through engaging lessons.",
    },
    level: "kids",
    duration: "4 oy",
    schedule: "Se / Pa / Sha • 15:00",
    lessonsCount: 36,
    priceMonthly: 720000,
    popular: true,
    spotsLeft: 6,
    coachName: "IM Malika Karimova",
    topics: {
      uz: ["Qiziqarli shaxmat ertaklari", "Kichik turnirlar va kuboklar", "Tez fikrlash mashqlari", "Ota-onalar uchun oylik hisobot"],
      ru: ["Увлекательные задачи", "Мини-турниры и кубки", "Упражнения на концентрацию", "Ежемесячный отчёт родителям"],
      en: ["Interactive story puzzles", "Weekly mini-tournaments", "Focus & memory drills", "Monthly parent progress reports"],
    },
  },
  {
    id: "crs-5",
    slug: "private-mentorship",
    title: {
      uz: "Individual 1-ga-1 Murabbiylik",
      ru: "Индивидуальное обучение 1-на-1",
      en: "Private 1-on-1 Mentorship",
    },
    description: {
      uz: "Grossmeyster bilan to'liq shaxsiy dastur, moslashuvchan jadval va har bir partiya chuqur tahlili.",
      ru: "Персональная программа с гроссмейстером, гибкий график и детальный разбор каждой партии.",
      en: "Fully tailored curriculum with a titled coach, flexible hours, and game-by-game deep review.",
    },
    level: "private",
    duration: "Moslashuvchan",
    schedule: "Sizga qulay vaqtda",
    lessonsCount: 12,
    priceMonthly: 2200000,
    spotsLeft: 4,
    coachName: "FM Timur Rahimov",
    topics: {
      uz: ["Shaxsiy diagnostika testi", "Zaif tomonlarni bartaraf etish", "Turnir oldi tezkor tayyorgarlik", "24/7 savol-javob ko'magi"],
      ru: ["Персональная диагностика", "Устранение слабых сторон", "Экспресс-подготовка к турниру", "Поддержка 24/7"],
      en: ["Personal diagnostic assessment", "Targeted weakness elimination", "Pre-tournament sprint prep", "24/7 coach feedback"],
    },
  },
];

const initialCoaches: CoachItem[] = [
  {
    id: "cch-1",
    name: "Rustam Alimov",
    title: "GM",
    rating: 2612,
    experienceYears: 14,
    image: "/images/coach-1.jpg",
    languages: ["UZ", "RU", "EN"],
    specialty: {
      uz: "Ochilish nazariyasi & Endshpil",
      ru: "Дебютная теория и эндшпиль",
      en: "Opening Theory & Endgames",
    },
    bio: {
      uz: "Xalqaro grossmeyster, 3 karra O'zbekiston chempionati sovrindori. 40 dan ortiq FIDE unvonli shogirdlar ustozi.",
      ru: "Международный гроссмейстер, 3-кратный призёр чемпионата Узбекистана. Подготовил более 40 игроков с титулами ФИДЕ.",
      en: "International Grandmaster and 3-time national medalist. Mentored over 40 FIDE-titled competitors across Central Asia.",
    },
    studentsCount: 185,
    achievements: ["GM 2016", "Olympiad Member", "FIDE Senior Trainer"],
  },
  {
    id: "cch-2",
    name: "Malika Karimova",
    title: "IM / WGM",
    rating: 2438,
    experienceYears: 10,
    image: "/images/coach-2.jpg",
    languages: ["UZ", "RU", "EN"],
    specialty: {
      uz: "Bolalar tayyorlovi & Taktika",
      ru: "Детская подготовка и тактика",
      en: "Youth Development & Tactics",
    },
    bio: {
      uz: "Ayollar o'rtasida grossmeyster va xalqaro master. Yosh iste'dodlarni xalqaro turnirlarga olib chiqish bo'yicha mutaxassis.",
      ru: "Женский гроссмейстер и международный мастер. Эксперт по подготовке юных талантов к мировым первенствам.",
      en: "Woman Grandmaster & International Master specializing in turning young prodigies into disciplined tournament winners.",
    },
    studentsCount: 240,
    achievements: ["WGM 2018", "Asian Youth Medalist", "Best Youth Coach 2025"],
  },
  {
    id: "cch-3",
    name: "Timur Rahimov",
    title: "FM",
    rating: 2375,
    experienceYears: 22,
    image: "/images/coach-3.jpg",
    languages: ["UZ", "RU"],
    specialty: {
      uz: "Pozitsion o'yin & Psixologiya",
      ru: "Позиционная игра и психология",
      en: "Positional Play & Psychology",
    },
    bio: {
      uz: "22 yillik tajribaga ega faxriy murabbiy. Strategik fikrlash, vaqt boshqaruvi va klassik meros bo'yicha yetakchi ekspert.",
      ru: "Заслуженный тренер с 22-летним стажем. Признанный эксперт по стратегическому мышлению и турнирной психологии.",
      en: "Veteran coach with 22 years of experience focusing on classical strategy, clock discipline, and championship poise.",
    },
    studentsCount: 310,
    achievements: ["FM 2008", "Honored Coach", "12 National Champions"],
  },
];

const initialStudents: StudentItem[] = [
  { id: "std-1", name: "Azizbek Toshmatov", age: 14, phone: "+998 90 123 45 67", rating: 1940, level: "advanced", courseTitle: "Elita Grossmeyster Laboratoriyasi", joinedAt: "2025-09-12", status: "active" },
  { id: "std-2", name: "Madina Xolmatova", age: 10, phone: "+998 93 456 78 90", rating: 1480, level: "kids", courseTitle: "Yosh Chempionlar (6–12 yosh)", joinedAt: "2026-01-08", status: "active" },
  { id: "std-3", name: "Javohir Nurmatov", age: 19, phone: "+998 97 777 12 34", rating: 1720, level: "intermediate", courseTitle: "Taktik Mahorat", joinedAt: "2026-02-20", status: "active" },
  { id: "std-4", name: "Dilnoza Sobirova", age: 16, phone: "+998 91 345 22 11", rating: 1320, level: "beginner", courseTitle: "Shaxmat Asoslari", joinedAt: "2026-03-04", status: "active" },
  { id: "std-5", name: "Sardorbek Qodirov", age: 23, phone: "+998 99 888 55 44", rating: 2050, level: "private", courseTitle: "Individual 1-ga-1 Murabbiylik", joinedAt: "2025-11-15", status: "paused" },
];

const initialEnrollments: EnrollmentItem[] = [
  {
    id: "enr-1",
    fullName: "Bekzod Mahmudov",
    age: 13,
    phone: "+998 90 555 21 09",
    email: "bekzod.m@mail.uz",
    courseId: "crs-2",
    courseName: "Taktik Mahorat",
    level: "intermediate",
    preferredTime: "evening",
    notes: "FIDE reytingim 1450, turnirlarga tayyorlanmoqchiman.",
    status: "pending",
    createdAt: "2026-12-24",
  },
  {
    id: "enr-2",
    fullName: "Sevara Abdullayeva",
    age: 9,
    phone: "+998 94 210 33 44",
    email: "sevara.parent@gmail.com",
    courseId: "crs-4",
    courseName: "Yosh Chempionlar (6–12 yosh)",
    level: "kids",
    preferredTime: "afternoon",
    notes: "Qizim shaxmatga juda qiziqadi.",
    status: "approved",
    createdAt: "2026-12-22",
  },
  {
    id: "enr-3",
    fullName: "Otabek Yusupov",
    age: 21,
    phone: "+998 97 901 66 77",
    email: "otabek.dev@gmail.com",
    courseId: "crs-1",
    courseName: "Shaxmat Asoslari",
    level: "beginner",
    preferredTime: "weekend",
    notes: "Dam olish kunlari guruhi kerak.",
    status: "pending",
    createdAt: "2026-12-25",
  },
];

const initialTournaments: TournamentItem[] = [
  {
    id: "trn-1",
    title: {
      uz: "RUKH Qishki Kubogi 2027",
      ru: "Зимний кубок RUKH 2027",
      en: "RUKH Winter Cup 2027",
    },
    date: "2027-01-16",
    timeControl: "10+5 Rapid",
    prizePool: "25 000 000 UZS",
    participants: 54,
    maxParticipants: 64,
    status: "upcoming",
  },
  {
    id: "trn-2",
    title: {
      uz: "Yosh Grossmeysterlar Blitz",
      ru: "Блиц юных гроссмейстеров",
      en: "Junior Masters Blitz",
    },
    date: "2027-01-24",
    timeControl: "3+2 Blitz",
    prizePool: "8 000 000 UZS",
    participants: 28,
    maxParticipants: 32,
    status: "upcoming",
  },
  {
    id: "trn-3",
    title: {
      uz: "Yangi Yil Klassik Open",
      ru: "Новогодний классик Open",
      en: "New Year Classical Open",
    },
    date: "2026-12-12",
    timeControl: "60+30 Classical",
    prizePool: "30 000 000 UZS",
    participants: 48,
    maxParticipants: 48,
    status: "completed",
  },
];

const initialMessages: MessageItem[] = [
  {
    id: "msg-1",
    sender: "Kamola Rashidova",
    email: "kamola@inbox.uz",
    phone: "+998 90 321 44 55",
    subject: "Sinov darsi haqida",
    body: "Assalomu alaykum, 8 yoshli o'g'lim uchun bepul sinov darsiga qachon yozilsak bo'ladi?",
    read: false,
    createdAt: "2026-12-25",
  },
  {
    id: "msg-2",
    sender: "Dmitriy Sokolov",
    email: "d.sokolov@mail.ru",
    phone: "+998 93 800 11 22",
    subject: "Корпоративный турнир",
    body: "Здравствуйте! Интересует организация зимнего шахматного турнира для нашей IT-команды (25 человек).",
    read: true,
    createdAt: "2026-12-21",
  },
];

const initialTestimonials: TestimonialItem[] = [
  {
    id: "tst-1",
    author: "Jasur & Omina",
    role: { uz: "Ota-ona • Toshkent", ru: "Родители • Ташкент", en: "Parents • Tashkent" },
    rating: "5.0",
    quote: {
      uz: "O'g'limiz 8 oy ichida maktab musobaqasida 1-o'rinni oldi va FIDE reytingini 420 punktga oshirdi. Akademiyaning muhiti va murabbiylari benuqson.",
      ru: "За 8 месяцев наш сын выиграл школьный турнир и поднял рейтинг ФИДЕ на 420 пунктов. Атмосфера и тренеры на высшем уровне.",
      en: "In just 8 months our son won his regional championship and gained 420 rating points. The coaching standards are unmatched.",
    },
  },
  {
    id: "tst-2",
    author: "Azizbek Toshmatov",
    role: { uz: "CM • 1940 FIDE", ru: "CM • 1940 FIDE", en: "CM • 1940 FIDE" },
    rating: "5.0",
    quote: {
      uz: "GM Rustam Alimov bilan endshpil tahlillari mening o'yinimni butunlay o'zgartirdi. Endi bosim ostida ancha sovuqqon qaror qilaman.",
      ru: "Разборы эндшпилей с GM Рустамом Алимовым полностью изменили мою игру. Теперь я уверенно играю под давлением.",
      en: "Endgame sessions with GM Rustam Alimov transformed my calculation. I now stay calm in critical time trouble.",
    },
  },
  {
    id: "tst-3",
    author: "Elena Petrova",
    role: { uz: "Talaba • Taktik Mahorat", ru: "Студентка • Тактика", en: "Student • Tactical Mastery" },
    rating: "5.0",
    quote: {
      uz: "Har bir dars xuddi san'at asaridek o'tadi. Qishki kubokda qatnashish va jonli tahlil qilish menga ulkan ilhom berdi.",
      ru: "Каждое занятие проходит как настоящее искусство. Участие в Зимнем кубке подарило невероятную мотивацию.",
      en: "Every lesson feels like a masterclass in clarity. Competing in the Winter Cup gave me tremendous confidence.",
    },
  },
];

interface AdminDataState {
  courses: CourseItem[];
  coaches: CoachItem[];
  students: StudentItem[];
  enrollments: EnrollmentItem[];
  tournaments: TournamentItem[];
  messages: MessageItem[];
  testimonials: TestimonialItem[];
  academyPhone: string;
  academyEmail: string;
  academyAddress: string;

  addEnrollment: (payload: Omit<EnrollmentItem, "id" | "status" | "createdAt">) => EnrollmentItem;
  updateEnrollmentStatus: (id: string, status: EnrollmentStatus) => void;
  deleteEnrollment: (id: string) => void;

  addCourse: (course: Omit<CourseItem, "id">) => void;
  updateCourse: (id: string, patch: Partial<CourseItem>) => void;
  deleteCourse: (id: string) => void;

  addCoach: (coach: Omit<CoachItem, "id">) => void;
  deleteCoach: (id: string) => void;

  addStudent: (student: Omit<StudentItem, "id">) => void;
  deleteStudent: (id: string) => void;

  addTournament: (tournament: Omit<TournamentItem, "id">) => void;
  deleteTournament: (id: string) => void;

  addMessage: (msg: Omit<MessageItem, "id" | "read" | "createdAt">) => void;
  markMessageRead: (id: string) => void;
  deleteMessage: (id: string) => void;

  updateSettings: (patch: { academyPhone?: string; academyEmail?: string; academyAddress?: string }) => void;
  resetDemoData: () => void;
}

export const useAdminDataStore = create<AdminDataState>()(
  persist(
    (set) => ({
      courses: initialCourses,
      coaches: initialCoaches,
      students: initialStudents,
      enrollments: initialEnrollments,
      tournaments: initialTournaments,
      messages: initialMessages,
      testimonials: initialTestimonials,
      academyPhone: "+998 71 200 44 88",
      academyEmail: "info@rukhacademy.uz",
      academyAddress: "Toshkent, Amir Temur shoh ko'chasi, 108",

      addEnrollment: (payload) => {
        const entry: EnrollmentItem = {
          ...payload,
          id: `enr-${Date.now()}`,
          status: "pending",
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((s) => ({ enrollments: [entry, ...s.enrollments] }));
        return entry;
      },
      updateEnrollmentStatus: (id, status) =>
        set((s) => ({
          enrollments: s.enrollments.map((e) => (e.id === id ? { ...e, status } : e)),
        })),
      deleteEnrollment: (id) =>
        set((s) => ({ enrollments: s.enrollments.filter((e) => e.id !== id) })),

      addCourse: (course) =>
        set((s) => ({ courses: [{ ...course, id: `crs-${Date.now()}` }, ...s.courses] })),
      updateCourse: (id, patch) =>
        set((s) => ({ courses: s.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      deleteCourse: (id) =>
        set((s) => ({ courses: s.courses.filter((c) => c.id !== id) })),

      addCoach: (coach) =>
        set((s) => ({ coaches: [{ ...coach, id: `cch-${Date.now()}` }, ...s.coaches] })),
      deleteCoach: (id) =>
        set((s) => ({ coaches: s.coaches.filter((c) => c.id !== id) })),

      addStudent: (student) =>
        set((s) => ({ students: [{ ...student, id: `std-${Date.now()}` }, ...s.students] })),
      deleteStudent: (id) =>
        set((s) => ({ students: s.students.filter((st) => st.id !== id) })),

      addTournament: (tournament) =>
        set((s) => ({ tournaments: [{ ...tournament, id: `trn-${Date.now()}` }, ...s.tournaments] })),
      deleteTournament: (id) =>
        set((s) => ({ tournaments: s.tournaments.filter((t) => t.id !== id) })),

      addMessage: (msg) =>
        set((s) => ({
          messages: [
            { ...msg, id: `msg-${Date.now()}`, read: false, createdAt: new Date().toISOString().slice(0, 10) },
            ...s.messages,
          ],
        })),
      markMessageRead: (id) =>
        set((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, read: true } : m)) })),
      deleteMessage: (id) =>
        set((s) => ({ messages: s.messages.filter((m) => m.id !== id) })),

      updateSettings: (patch) => set((s) => ({ ...s, ...patch })),
      resetDemoData: () =>
        set({
          courses: initialCourses,
          coaches: initialCoaches,
          students: initialStudents,
          enrollments: initialEnrollments,
          tournaments: initialTournaments,
          messages: initialMessages,
          testimonials: initialTestimonials,
        }),
    }),
    {
      name: "rukh-academy-data-v2",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
