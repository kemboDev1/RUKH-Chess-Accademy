import * as React from "react";
import { Outlet } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { DesktopSidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <DesktopSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-bg">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export function MainContent({ children }: { children: React.ReactNode }) {
  return <div className="px-6 md:px-12">{children}</div>;
}

export function PageContainer({ children }: { children: React.ReactNode }) {
  return <main className="min-h-[calc(100vh-rem)]">{children}</main>;
}
