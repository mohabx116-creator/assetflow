import React from "react";
import { cn } from "@/components/layout/Sidebar";
import { TransferPriority } from "@/data/transfers";
import { useLanguage } from "@/i18n/LanguageContext";

export function PriorityBadge({ priority, className }: { priority?: TransferPriority; className?: string }) {
  const { t } = useLanguage();

  if (!priority) return null;

  const getPriorityStyles = () => {
    switch (priority) {
      case "critical":
      case "high":
        return "bg-error-container text-error";
      case "medium":
        return "bg-surface-container-highest text-on-surface-variant";
      case "low":
      case "info":
        return "bg-secondary-fixed text-on-primary-fixed-variant";
      default:
        return "bg-surface-container-highest text-on-surface-variant";
    }
  };

  return (
    <span className={cn("px-1.5 py-0.5 rounded font-label-caps text-[10px] uppercase inline-flex whitespace-nowrap", getPriorityStyles(), className)}>
      {t(`common.priority.${priority}`)}
    </span>
  );
}
