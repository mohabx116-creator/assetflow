"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { recentTransfers } from "@/data/transfers";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import Link from "next/link";
import { 
  Plus, 
  ArrowRightLeft, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Search, 
  ChevronDown, 
  Calendar, 
  X, 
  SlidersHorizontal,
  Building2,
  Ship,
  Factory,
  Gem,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function TransfersPage() {
  const { t, locale } = useLanguage();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const getAssetIcon = (type: string) => {
    switch (type) {
      case "Real Estate": return <Building2 size={18} />;
      case "Private Equity": return <Ship size={18} />;
      case "Debt": return <Factory size={18} />;
      default: return <Gem size={18} />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="font-headline-md text-2xl md:text-3xl font-bold text-primary mb-2">
            {t("transfers.hubTitle")}
          </h3>
          <p className="text-on-surface-variant font-body-md max-w-2xl text-sm md:text-base">
            {t("transfers.hubSubtitle")}
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-secondary text-on-secondary rounded font-label-caps text-xs font-bold flex items-center gap-2 transition-all hover:bg-secondary/90 active:opacity-80 uppercase shadow-sm">
            <Plus size={18} />
            {t("common.requestTransfer")}
          </button>
        </div>
      </section>

      {/* KPI Summary (Institutional Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded-lg shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <ArrowRightLeft className="text-secondary" size={20} />
            <span className="text-on-primary-container font-label-caps text-[10px] uppercase font-bold">24H VOLUME</span>
          </div>
          <div className="text-xl font-bold text-primary">$12.4M</div>
          <div className="text-xs text-green-600 mt-1 font-medium">
            +14.2%
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded-lg shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <Clock className="text-secondary" size={20} />
            <span className="text-on-primary-container font-label-caps text-[10px] uppercase font-bold">PENDING</span>
          </div>
          <div className="text-xl font-bold text-primary">42 Requests</div>
          <div className="text-xs text-on-surface-variant mt-1">Est. value $4.1M</div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded-lg shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <AlertCircle className="text-secondary" size={20} />
            <span className="text-on-primary-container font-label-caps text-[10px] uppercase font-bold">HIGH PRIORITY</span>
          </div>
          <div className="text-xl font-bold text-primary">08 Critical</div>
          <div className="text-xs text-error mt-1 font-medium">Needs Attention</div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded-lg shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <CheckCircle2 className="text-secondary" size={20} />
            <span className="text-on-primary-container font-label-caps text-[10px] uppercase font-bold">AVG SETTLEMENT</span>
          </div>
          <div className="text-xl font-bold text-primary">2.4 Hours</div>
          <div className="text-xs text-on-surface-variant mt-1">T+0 Protocol</div>
        </div>
      </div>

      {/* Data Table Container */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
        
        {/* Table Header / Filters */}
        <div className="p-4 md:p-6 border-b border-outline-variant flex flex-col xl:flex-row xl:items-center justify-between gap-4 xl:gap-6">
          <div className="relative max-w-md w-full">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
            <input 
              className="w-full ps-10 pe-4 py-2 bg-surface-container text-on-surface border-none focus:ring-2 focus:ring-secondary rounded-lg text-sm outline-none" 
              placeholder={t("transfers.searchTransfers")} 
              type="text"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <div className="relative">
              <select className="appearance-none bg-surface-container text-on-surface border-none ps-4 pe-10 py-2 rounded-lg font-label-caps text-xs uppercase font-bold focus:ring-2 focus:ring-secondary cursor-pointer outline-none">
                <option>{t("transfers.allStatuses")}</option>
                <option>PENDING</option>
                <option>PROCESSING</option>
                <option>COMPLETED</option>
              </select>
              <ChevronDown className="absolute end-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={16} />
            </div>
            {/* Priority Toggle */}
            <div className="flex bg-surface-container p-1 rounded-lg">
              <button className="px-4 py-1.5 bg-surface-container-lowest shadow-sm rounded font-label-caps text-[10px] uppercase font-bold text-primary">ALL</button>
              <button className="px-4 py-1.5 text-on-surface-variant font-label-caps text-[10px] uppercase font-bold hover:text-primary transition-colors">CRITICAL</button>
            </div>
            {/* Date Range */}
            <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg font-label-caps text-[10px] uppercase font-bold text-on-surface-variant">
              <Calendar size={16} />
              <span>OCT 01 - OCT 31, 2024</span>
              <X className="ms-2 cursor-pointer hover:text-primary transition-colors" size={16} />
            </div>
            <button className="p-2 text-on-surface-variant hover:bg-surface-container hover:text-primary rounded transition-colors">
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>

        {/* Table Implementation */}
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-start">REQUEST ID</th>
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-start">{t("common.asset")}</th>
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-start">{t("common.seller")}</th>
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-start">{t("common.buyer")}</th>
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-end">VALUE (USD)</th>
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-center">STATUS</th>
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-center">PRIORITY</th>
                <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-primary-container uppercase text-start">DATE</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {recentTransfers.map((transfer) => (
                <tr key={transfer.id} className="hover:bg-surface-bright transition-colors group">
                  <td className="px-6 py-4 font-data-mono text-sm font-medium text-primary">#{transfer.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                        {getAssetIcon(transfer.assetType)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-primary">{transfer.assetName}</div>
                        <div className="text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">{transfer.assetType}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{transfer.seller}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{transfer.buyer}</td>
                  <td className="px-6 py-4 text-end font-data-mono text-sm font-medium text-primary">{formatCurrency(transfer.value)}</td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={transfer.status} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <PriorityBadge priority={transfer.priority || "info"} />
                  </td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{new Date(transfer.date).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
                  <td className="px-6 py-4 text-end">
                    <Link href={`/transfers/${transfer.id}`}>
                      <button className="px-4 py-1.5 border border-outline-variant rounded hover:bg-primary hover:text-on-primary transition-all font-label-caps text-[10px] uppercase font-bold active:opacity-80">
                        View Case
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="px-6 py-4 border-t border-outline-variant flex items-center justify-between bg-surface-container-low">
          <div className="text-sm text-on-surface-variant">
            Showing <span className="font-bold text-primary">1 - {recentTransfers.length}</span> of 142 transfer requests
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-outline-variant rounded opacity-50 cursor-not-allowed">
              <ChevronLeft size={16} />
            </button>
            <button className="px-3 py-1 bg-primary text-on-primary rounded text-sm font-medium">1</button>
            <button className="px-3 py-1 hover:bg-surface-container transition-colors rounded text-sm font-medium">2</button>
            <button className="px-3 py-1 hover:bg-surface-container transition-colors rounded text-sm font-medium">3</button>
            <span className="px-2 text-on-surface-variant">...</span>
            <button className="px-3 py-1 hover:bg-surface-container transition-colors rounded text-sm font-medium">15</button>
            <button className="p-2 border border-outline-variant rounded hover:bg-surface-container transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
