import * as React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { CoursesPage } from "@/pages/CoursesPage";
import { CoachesPage } from "@/pages/CoachesPage";
import { ChessArenaPage } from "@/pages/ChessArenaPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { AdminLoginPage } from "@/pages/admin/AdminLoginPage";
import { AdminDashboardPage } from "@/pages/admin/AdminDashboardPage";
import { AdminCoursesPage } from "@/pages/admin/AdminCoursesPage";
import { AdminCoachesPage } from "@/pages/admin/AdminCoachesPage";
import { AdminStudentsPage } from "@/pages/admin/AdminStudentsPage";
import { AdminTournamentsPage } from "@/pages/admin/AdminTournamentsPage";
import { AdminTestimonialsPage } from "@/pages/admin/AdminTestimonialsPage";
import { AdminEnrollmentsPage } from "@/pages/admin/AdminEnrollmentsPage";
import { AdminMessagesPage } from "@/pages/admin/AdminMessagesPage";
import { AdminSettingsPage } from "@/pages/admin/AdminSettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: React.createElement(AppLayout),
    children: [
      { index: true, element: React.createElement(HomePage) },
      { path: "about", element: React.createElement(AboutPage) },
      { path: "courses", element: React.createElement(CoursesPage) },
      { path: "coaches", element: React.createElement(CoachesPage) },
      { path: "chess-arena", element: React.createElement(ChessArenaPage) },
      { path: "*", element: React.createElement(NotFoundPage) },
    ],
  },
  {
    path: "/admin/login",
    element: React.createElement(AdminLoginPage),
  },
  {
    path: "/admin",
    element: React.createElement(AdminLayout),
    children: [
      { index: true, element: React.createElement(Navigate, { to: "/admin/dashboard", replace: true }) },
      { path: "dashboard", element: React.createElement(AdminDashboardPage) },
      { path: "courses", element: React.createElement(AdminCoursesPage) },
      { path: "coaches", element: React.createElement(AdminCoachesPage) },
      { path: "students", element: React.createElement(AdminStudentsPage) },
      { path: "tournaments", element: React.createElement(AdminTournamentsPage) },
      { path: "testimonials", element: React.createElement(AdminTestimonialsPage) },
      { path: "enrollments", element: React.createElement(AdminEnrollmentsPage) },
      { path: "messages", element: React.createElement(AdminMessagesPage) },
      { path: "settings", element: React.createElement(AdminSettingsPage) },
    ],
  },
]);
