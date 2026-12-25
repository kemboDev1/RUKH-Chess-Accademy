export type Lang = "uz" | "ru" | "en";
export type Theme = "light" | "dark";
export type BoardTheme = "winter" | "classic" | "emerald";
export type CourseLevel = "beginner" | "intermediate" | "advanced" | "kids" | "private";
export type EnrollmentStatus = "pending" | "approved" | "rejected";

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface CourseItem {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  level: CourseLevel;
  duration: string;
  schedule: string;
  lessonsCount: number;
  priceMonthly: number;
  popular?: boolean;
  spotsLeft: number;
  coachName: string;
  topics: {
    uz: string[];
    ru: string[];
    en: string[];
  };
}

export interface CoachItem {
  id: string;
  name: string;
  title: string; // GM, IM, WGM, FM
  rating: number;
  experienceYears: number;
  image: string;
  languages: string[];
  specialty: LocalizedText;
  bio: LocalizedText;
  studentsCount: number;
  achievements: string[];
}

export interface StudentItem {
  id: string;
  name: string;
  age: number;
  phone: string;
  rating: number;
  level: CourseLevel;
  courseTitle: string;
  joinedAt: string;
  status: "active" | "paused";
}

export interface EnrollmentItem {
  id: string;
  fullName: string;
  age: number;
  phone: string;
  email: string;
  courseId: string;
  courseName: string;
  level: CourseLevel;
  preferredTime: "morning" | "afternoon" | "evening" | "weekend";
  notes: string;
  status: EnrollmentStatus;
  createdAt: string;
}

export interface TournamentItem {
  id: string;
  title: LocalizedText;
  date: string;
  timeControl: string;
  prizePool: string;
  participants: number;
  maxParticipants: number;
  status: "upcoming" | "ongoing" | "completed";
}

export interface MessageItem {
  id: string;
  sender: string;
  email: string;
  phone: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: LocalizedText;
  rating: string;
  quote: LocalizedText;
}
