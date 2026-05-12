import React from "react";
import { cn } from "@/components/layout/Sidebar";
import { TransferStatus } from "@/data/transfers";
import { useLanguage } from "@/i18n/LanguageContext";

export function StatusBadge({ status, className }: { status: TransferStatus; className?: string }) {
  const { t } = useLanguage();

  const getStatusStyles = () => {
    switch (status) {
      case "completed":
      case "approved":
        return "bg-secondary-fixed text-on-secondary-fixed-variant";
      case "pending":
        return "bg-surface-container-highest text-on-surface-variant";
      case "rejected":
      case "blocked":
      case "expired":
        return "bg-error-container text-on-error-container";
      default:
        return "bg-surface-container-highest text-on-surface-variant";
    }
  };

  return (
    <span className={cn("px-2 py-1 rounded-full font-label-caps text-[10px] uppercase inline-flex whitespace-nowrap", getStatusStyles(), className)}>
      {t(`common.status.${status}`)}
    </span>
  );
}
