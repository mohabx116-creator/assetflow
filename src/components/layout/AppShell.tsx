"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { locale } = useLanguage();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="flex h-screen overflow-hidden bg-background" dir={dir}>
      {/* Mobile sidebar backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex flex-col flex-1 w-full lg:ms-[260px] transition-all duration-300">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-[1440px]">
            {children}
          </div>
        </main>
        
        {/* Footer with Disclaimer */}
        <footer className="border-t border-outline-variant p-4 text-center text-xs text-on-surface-variant">
          This is a self-initiated frontend case study demo built to demonstrate registry transfer and tokenized asset UI workflows.
        </footer>
      </div>
    </div>
  );
}
