import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { CoursesPage } from "@/pages/CoursesPage";
import { CoachesPage } from "@/pages/CoachesPage";
import { ChessArenaPage } from "@/pages/ChessArenaPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { AdminLoginPage } from "@/pages/admin/AdminLoginPage";
import { AdminDashboardPage } from "@/pages/admin/AdminDashboardPage";
import { AdminEnrollmentsPage } from "@/pages/admin/AdminEnrollmentsPage";
import { AdminCoursesPage } from "@/pages/admin/AdminCoursesPage";
import { AdminCoachesPage } from "@/pages/admin/AdminCoachesPage";
import { AdminStudentsPage } from "@/pages/admin/AdminStudentsPage";
import { AdminTournamentsPage } from "@/pages/admin/AdminTournamentsPage";
import { AdminMessagesPage } from "@/pages/admin/AdminMessagesPage";
import { AdminSettingsPage } from "@/pages/admin/AdminSettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "courses", element: <CoursesPage /> },
      { path: "coaches", element: <CoachesPage /> },
      { path: "play", element: <ChessArenaPage /> },
      { path: "chess-arena", element: <Navigate to="/play" replace /> },
      { path: "register", element: <RegisterPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    path: "/admin/login",
    element: <AdminLoginPage />,
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: "dashboard", element: <AdminDashboardPage /> },
      { path: "enrollments", element: <AdminEnrollmentsPage /> },
      { path: "courses", element: <AdminCoursesPage /> },
      { path: "coaches", element: <AdminCoachesPage /> },
      { path: "students", element: <AdminStudentsPage /> },
      { path: "tournaments", element: <AdminTournamentsPage /> },
      { path: "messages", element: <AdminMessagesPage /> },
      { path: "settings", element: <AdminSettingsPage /> },
    ],
  },
]);
