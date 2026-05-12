import React from "react";
import { cn } from "@/components/layout/Sidebar";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend?: {
    value: string;
    isPositive?: boolean;
    label?: string;
  };
  className?: string;
}

export function StatCard({ icon, label, value, trend, className }: StatCardProps) {
  return (
    <div className={cn("bg-surface-container-lowest border border-outline-variant p-4 rounded flex flex-col justify-between", className)}>
      <div>
        <div className="flex justify-between items-start mb-2">
          <div className="text-secondary w-5 h-5 flex items-center justify-center">
            {icon}
          </div>
          {trend && (
            <span 
              className={cn(
                "font-label-caps text-[10px] px-1.5 py-0.5 rounded",
                trend.isPositive === false
                  ? "bg-error-container text-error"
                  : trend.isPositive === true
                    ? "bg-secondary-fixed text-on-primary-fixed-variant"
                    : "bg-surface-container-highest text-on-surface-variant"
              )}
            >
              {trend.value}
            </span>
          )}
        </div>
        <p className="text-on-surface-variant font-label-caps uppercase text-xs mb-1 truncate" title={label}>{label}</p>
        <h4 className="font-headline-sm text-2xl text-primary font-bold">{value}</h4>
      </div>
    </div>
  );
}
