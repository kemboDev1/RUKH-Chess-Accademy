export type Lang = "en" | "ru" | "uz";
export type Theme = "light" | "dark";

export interface ChessPiece {
  type: "p" | "r" | "n" | "b" | "q" | "k";
  color: "w" | "b";
}

export interface GameStatus {
  status: "playing" | "check" | "checkmate" | "stalemate" | "draw" | "gameover";
  turn: "w" | "b";
  message: string;
}

export interface MoveRecord {
  white: string;
  black: string;
  moveNumber: number;
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  level: "beginner" | "intermediate" | "advanced" | "professional";
  ageGroup: string;
  duration: string;
  price: string;
  lessons: number;
  features: string[];
  outcomes: string[];
  icon: string;
}

export interface Coach {
  id: string;
  name: string;
  title: string;
  specialization: string;
  experience: string;
  bio: string;
  specialties: string[];
  image: string;
  rating: number;
  students: number;
  social: {
    twitter?: string;
    linkedin?: string;
    chess?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  type: "tournament" | "workshop" | "event";
  description: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface FormError {
  field: string;
  message: string;
}
