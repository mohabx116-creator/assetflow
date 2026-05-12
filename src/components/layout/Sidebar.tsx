"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";
import { 
  LayoutDashboard, 
  BookMarked, 
  ArrowRightLeft, 
  ShieldCheck, 
  Settings,
  X
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: t("common.dashboard") },
    { href: "/transfers", icon: ArrowRightLeft, label: t("common.registry") },
    { href: "/market", icon: BookMarked, label: t("common.market") },
    { href: "#", icon: ShieldCheck, label: t("common.compliance") },
    { href: "#", icon: Settings, label: t("common.settings") },
  ];

  return (
    <aside 
      className={cn(
        "fixed inset-y-0 start-0 z-50 flex w-[260px] flex-col border-e border-outline-variant bg-primary-container transition-transform duration-300 lg:translate-x-0 py-6",
        isOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
      )}
    >
      <div className="flex items-center justify-between px-6 mb-10">
        <div>
          <h1 className="font-headline-sm text-headline-sm text-on-primary font-bold">AssetFlow</h1>
          <p className="text-on-primary-container text-xs opacity-80 uppercase tracking-widest mt-1">Institutional Registry</p>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-on-primary-container hover:text-on-primary transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-3">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href) && item.href !== "#" || (item.href === "/dashboard" && pathname === "/");
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer",
                isActive 
                  ? "text-secondary-fixed bg-on-primary-fixed-variant" 
                  : "text-on-primary-container opacity-70 hover:bg-on-primary-fixed-variant hover:text-on-secondary-container hover:opacity-100"
              )}
              onClick={() => setIsOpen(false)}
            >
              <item.icon size={20} />
              <span className="font-body-md text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 mt-auto flex items-center gap-3 pt-6 border-t border-on-primary-fixed-variant">
        <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center overflow-hidden shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            alt="User Profile" 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&auto=format&fit=crop"
          />
        </div>
        <div className="min-w-0">
          <p className="text-on-primary font-bold text-sm truncate">Marcus Sterling</p>
          <p className="text-on-primary-container text-xs truncate">Registry Chief</p>
        </div>
      </div>
    </aside>
  );
}
