"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useTheme } from "next-themes";
import { Search, Bell, Menu, Moon, Sun, Languages } from "lucide-react";
import { usePathname } from "next/navigation";

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { t, locale, setLocale } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  // Prevent hydration mismatch
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const toggleLanguage = () => {
    setLocale(locale === "en" ? "ar" : "en");
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Determine title based on path
  let title = "AssetFlow Registry";
  if (pathname.startsWith("/transfers")) title = t("transfers.hubTitle");
  if (pathname.startsWith("/market")) title = t("market.registryMode");

  return (
    <header className="flex justify-between items-center h-16 px-4 md:px-6 bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-30 w-full transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className="lg:hidden text-on-surface-variant hover:text-primary transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <h2 className="font-headline-sm text-lg md:text-xl text-primary font-bold hidden sm:block whitespace-nowrap">
          {title}
        </h2>
        
        <div className="relative w-full max-w-md focus-within:ring-2 focus-within:ring-secondary rounded-lg transition-all hidden md:block ms-6">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          <input 
            className="w-full bg-surface-container text-on-surface text-sm ps-10 pe-4 py-2 border-none rounded-lg focus:ring-0 outline-none" 
            placeholder={t("common.searchPlaceholder")} 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4 ms-auto">
        <button 
          onClick={toggleLanguage}
          className="h-10 px-3 flex items-center justify-center gap-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
          title="Toggle Language"
        >
          <Languages size={18} />
          <span className="text-sm font-label-caps">{locale === "en" ? "العربية" : "EN"}</span>
        </button>

        {mounted && (
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors cursor-pointer"
            title="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        )}

        <button className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors cursor-pointer">
          <Bell size={18} />
        </button>
      </div>
    </header>
  );
}
