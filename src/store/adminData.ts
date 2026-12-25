import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { programs } from "@/data/programs";
import { coaches } from "@/data/coaches";
import { testimonials } from "@/data/content";
import { events } from "@/data/content";

export interface AdminCourse {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  level: "beginner" | "intermediate" | "advanced" | "professional";
  ageGroup: string;
  duration: string;
  price: string;
  lessons: number;
  features: string[];
  outcomes: string[];
  published: boolean;
}

export interface AdminCoach {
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
  published: boolean;
}

export interface AdminStudent {
  id: string;
  name: string;
  email: string;
  phone: string;
  enrolledCourse: string;
  status: "active" | "inactive";
  createdAt: string;
}

export interface AdminTournament {
  id: string;
  title: string;
  date: string;
  location: string;
  type: "tournament" | "workshop" | "event";
  description: string;
  published: boolean;
}

export interface AdminTestimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  published: boolean;
}

export interface AdminEnrollment {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface AdminMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AdminSettings {
  academyName: string;
  email: string;
  phone: string;
  address: string;
  description: string;
  defaultLanguage: string;
  defaultTheme: string;
}

interface AdminDataState {
  courses: AdminCourse[];
  coaches: AdminCoach[];
  students: AdminStudent[];
  tournaments: AdminTournament[];
  testimonials: AdminTestimonial[];
  enrollments: AdminEnrollment[];
  messages: AdminMessage[];
  settings: AdminSettings;
  // Courses
  addCourse: (c: Omit<AdminCourse, "id">) => void;
  updateCourse: (id: string, c: Partial<AdminCourse>) => void;
  deleteCourse: (id: string) => void;
  // Coaches
  addCoach: (c: Omit<AdminCoach, "id">) => void;
  updateCoach: (id: string, c: Partial<AdminCoach>) => void;
  deleteCoach: (id: string) => void;
  // Students
  addStudent: (s: Omit<AdminStudent, "id">) => void;
  updateStudent: (id: string, s: Partial<AdminStudent>) => void;
  deleteStudent: (id: string) => void;
  // Tournaments
  addTournament: (t: Omit<AdminTournament, "id">) => void;
  updateTournament: (id: string, t: Partial<AdminTournament>) => void;
  deleteTournament: (id: string) => void;
  // Testimonials
  addTestimonial: (t: Omit<AdminTestimonial, "id">) => void;
  updateTestimonial: (id: string, t: Partial<AdminTestimonial>) => void;
  deleteTestimonial: (id: string) => void;
  // Enrollments
  addEnrollment: (e: Omit<AdminEnrollment, "id">) => void;
  updateEnrollment: (id: string, e: Partial<AdminEnrollment>) => void;
  deleteEnrollment: (id: string) => void;
  // Messages
  addMessage: (m: Omit<AdminMessage, "id">) => void;
  updateMessage: (id: string, m: Partial<AdminMessage>) => void;
  deleteMessage: (id: string) => void;
  // Settings
  updateSettings: (s: Partial<AdminSettings>) => void;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export const useAdminData = create<AdminDataState>()(
  persist(
    (set) => ({
      courses: programs.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        shortDescription: p.shortDescription,
        level: p.level as "beginner" | "intermediate" | "advanced" | "professional",
        ageGroup: p.ageGroup,
        duration: p.duration,
        price: p.price,
        lessons: p.lessons,
        features: p.features,
        outcomes: p.outcomes,
        published: true,
      })),
      coaches: coaches.map((c) => ({
        id: c.id,
        name: c.name,
        title: c.title,
        specialization: c.specialization,
        experience: c.experience,
        bio: c.bio,
        specialties: c.specialties,
        image: c.image,
        rating: c.rating,
        students: c.students,
        published: true,
      })),
      students: [
        { id: "s1", name: "Maya Rostami", email: "maya@example.com", phone: "+998 90 123 45 67", enrolledCourse: "beginner", status: "active", createdAt: "2026-01-15" },
        { id: "s2", name: "Daniel Cho", email: "daniel@example.com", phone: "+998 91 234 56 78", enrolledCourse: "children", status: "active", createdAt: "2026-02-01" },
      ],
      tournaments: events.map((e) => ({
        id: e.id,
        title: e.title,
        date: e.date,
        location: e.location,
        type: e.type as "tournament" | "workshop" | "event",
        description: e.description,
        published: true,
      })),
      testimonials: testimonials.map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        content: t.content,
        rating: t.rating,
        image: t.image,
        published: true,
      })),
      enrollments: [
        { id: "en1", name: "Aisha Bek", email: "aisha@example.com", phone: "+998 93 111 22 33", course: "intermediate", status: "pending", createdAt: "2026-03-10" },
      ],
      messages: [
        { id: "m1", name: "Timur Aliyev", email: "timur@example.com", subject: "Question about schedule", message: "What is the schedule for the beginner course?", read: false, createdAt: "2026-03-12" },
      ],
      settings: {
        academyName: "RUKH Chess Academy",
        email: "info@rukhchess.example",
        phone: "+998 71 123 45 67",
        address: "Tashkent, Uzbekistan",
        description: "Premium chess education",
        defaultLanguage: "en",
        defaultTheme: "light",
      },
      addCourse: (c) => set((s) => ({ courses: [...s.courses, { ...c, id: uid() }] })),
      updateCourse: (id, c) => set((s) => ({ courses: s.courses.map((x) => (x.id === id ? { ...x, ...c } : x)) })),
      deleteCourse: (id) => set((s) => ({ courses: s.courses.filter((x) => x.id !== id) })),
      addCoach: (c) => set((s) => ({ coaches: [...s.coaches, { ...c, id: uid() }] })),
      updateCoach: (id, c) => set((s) => ({ coaches: s.coaches.map((x) => (x.id === id ? { ...x, ...c } : x)) })),
      deleteCoach: (id) => set((s) => ({ coaches: s.coaches.filter((x) => x.id !== id) })),
      addStudent: (s) => set((st) => ({ students: [...st.students, { ...s, id: uid() }] })),
      updateStudent: (id, s) => set((st) => ({ students: st.students.map((x) => (x.id === id ? { ...x, ...s } : x)) })),
      deleteStudent: (id) => set((st) => ({ students: st.students.filter((x) => x.id !== id) })),
      addTournament: (t) => set((s) => ({ tournaments: [...s.tournaments, { ...t, id: uid() }] })),
      updateTournament: (id, t) => set((s) => ({ tournaments: s.tournaments.map((x) => (x.id === id ? { ...x, ...t } : x)) })),
      deleteTournament: (id) => set((s) => ({ tournaments: s.tournaments.filter((x) => x.id !== id) })),
      addTestimonial: (t) => set((s) => ({ testimonials: [...s.testimonials, { ...t, id: uid() }] })),
      updateTestimonial: (id, t) => set((s) => ({ testimonials: s.testimonials.map((x) => (x.id === id ? { ...x, ...t } : x)) })),
      deleteTestimonial: (id) => set((s) => ({ testimonials: s.testimonials.filter((x) => x.id !== id) })),
      addEnrollment: (e) => set((s) => ({ enrollments: [...s.enrollments, { ...e, id: uid() }] })),
      updateEnrollment: (id, e) => set((s) => ({ enrollments: s.enrollments.map((x) => (x.id === id ? { ...x, ...e } : x)) })),
      deleteEnrollment: (id) => set((s) => ({ enrollments: s.enrollments.filter((x) => x.id !== id) })),
      addMessage: (m) => set((s) => ({ messages: [...s.messages, { ...m, id: uid() }] })),
      updateMessage: (id, m) => set((s) => ({ messages: s.messages.map((x) => (x.id === id ? { ...x, ...m } : x)) })),
      deleteMessage: (id) => set((s) => ({ messages: s.messages.filter((x) => x.id !== id) })),
      updateSettings: (s) => set((st) => ({ settings: { ...st.settings, ...s } })),
    }),
    {
      name: "rukh-admin-data",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
