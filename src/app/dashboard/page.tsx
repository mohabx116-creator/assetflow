"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { recentTransfers } from "@/data/transfers";
import { 
  Download, 
  PlusCircle, 
  Wallet, 
  Coins, 
  ArrowRightLeft, 
  ShieldCheck, 
  CircleDollarSign, 
  MoreHorizontal,
  AlertTriangle,
  Activity,
  Bot
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { t, locale } = useLanguage();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Dashboard Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="font-headline-md text-2xl md:text-3xl font-bold text-primary mb-1">
            {t("dashboard.title")}
          </h3>
          <p className="text-on-surface-variant font-body-md text-sm md:text-base">
            {t("dashboard.subtitle")}
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 border border-outline-variant rounded text-on-surface font-label-caps uppercase text-xs font-semibold hover:bg-surface-container transition-colors flex items-center gap-2">
            <Download size={16} /> {t("common.exportReport")}
          </button>
          <button className="px-6 py-2 bg-secondary text-on-secondary rounded font-label-caps uppercase text-xs font-semibold hover:bg-secondary/90 transition-colors flex items-center gap-2 shadow-sm">
            <PlusCircle size={16} /> {t("common.registerAsset")}
          </button>
        </div>
      </section>

      {/* KPI Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          icon={<Wallet size={20} />}
          label={t("dashboard.totalAssets")}
          value="$1.2B"
          trend={{ value: "+4.2%", isPositive: true }}
        />
        <StatCard
          icon={<Coins size={20} />}
          label={t("dashboard.activeHoldings")}
          value="42"
        />
        <StatCard
          icon={<ArrowRightLeft size={20} />}
          label={t("dashboard.pendingTransfers")}
          value="8"
          trend={{ value: t("common.priority.high"), isPositive: false }}
        />
        <StatCard
          icon={<ShieldCheck size={20} />}
          label={t("dashboard.complianceCases")}
          value="3"
        />
        <StatCard
          icon={<CircleDollarSign size={20} />}
          label={t("dashboard.tokenizedAssets")}
          value="$450M"
          trend={{ value: "37.5% Ratio" }}
        />
      </section>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Left Column: Activity & Overview */}
        <div className="xl:col-span-8 space-y-8">
          
          {/* Asset Status Overview Chart */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h5 className="font-title-lg text-lg font-bold text-primary">{t("dashboard.assetAllocation")}</h5>
              <button className="text-secondary font-label-caps text-xs uppercase font-semibold hover:underline">
                {t("common.viewAnalytics")}
              </button>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-48 h-48 flex items-center justify-center shrink-0">
                {/* Donut Chart SVG */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="var(--color-surface-variant)" strokeWidth="3"></circle>
                  <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="var(--color-secondary)" strokeDasharray="45 55" strokeDashoffset="0" strokeWidth="3"></circle>
                  <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="var(--color-primary-container)" strokeDasharray="35 65" strokeDashoffset="-45" strokeWidth="3"></circle>
                  <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="var(--color-on-primary-container)" strokeDasharray="20 80" strokeDashoffset="-80" strokeWidth="3"></circle>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-on-surface-variant font-label-caps text-[10px] tracking-wider">TOTAL</span>
                  <span className="font-bold text-xl text-primary">$1.2B</span>
                </div>
              </div>
              
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <div className="p-4 border-s-4 border-secondary bg-surface-container-low rounded-e">
                  <p className="text-on-surface-variant font-label-caps text-xs uppercase font-semibold mb-1">Real Estate</p>
                  <p className="font-bold text-lg text-primary">45%</p>
                  <p className="text-on-surface-variant text-xs mt-1">$540M</p>
                </div>
                <div className="p-4 border-s-4 border-primary-container bg-surface-container-low rounded-e">
                  <p className="text-on-surface-variant font-label-caps text-xs uppercase font-semibold mb-1">Private Equity</p>
                  <p className="font-bold text-lg text-primary">35%</p>
                  <p className="text-on-surface-variant text-xs mt-1">$420M</p>
                </div>
                <div className="p-4 border-s-4 border-on-primary-container bg-surface-container-low rounded-e">
                  <p className="text-on-surface-variant font-label-caps text-xs uppercase font-semibold mb-1">Debt</p>
                  <p className="font-bold text-lg text-primary">20%</p>
                  <p className="text-on-surface-variant text-xs mt-1">$240M</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Transfer Activity Table */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            <div className="p-6 border-b border-outline-variant flex justify-between items-center">
              <h5 className="font-title-lg text-lg font-bold text-primary">{t("dashboard.recentActivity")}</h5>
              <Link href="/transfers" className="text-on-surface-variant hover:text-primary transition-colors">
                <MoreHorizontal size={20} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th className="px-6 py-3 font-label-caps text-xs font-semibold text-on-surface-variant text-start">{t("common.asset")}</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-semibold text-on-surface-variant text-start">Type</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-semibold text-on-surface-variant text-start">{t("transfers.transferValue")}</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-semibold text-on-surface-variant text-start">Status</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-semibold text-on-surface-variant text-end">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {recentTransfers.slice(0, 4).map((transfer) => (
                    <tr key={transfer.id} className="hover:bg-surface-bright transition-colors group">
                      <td className="px-6 py-4 font-body-md text-sm text-on-surface font-medium">
                        <Link href={`/transfers/${transfer.id}`} className="group-hover:text-secondary transition-colors">
                          {transfer.assetName}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant font-body-sm text-sm">{transfer.assetType}</td>
                      <td className="px-6 py-4 font-data-mono text-sm text-primary font-medium">{formatCurrency(transfer.value)}</td>
                      <td className="px-6 py-4">
                        <StatusBadge status={transfer.status} />
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant font-body-sm text-xs text-end">{transfer.timeAgo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Compliance & Context */}
        <div className="xl:col-span-4 space-y-8">
          
          {/* Compliance Alerts Widget */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="text-error" size={24} />
              <h5 className="font-title-lg text-lg font-bold text-primary">{t("dashboard.complianceAlerts")}</h5>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-error-container/30 border-s-4 border-error rounded-e">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-sm text-error">KYC Renewal Required</p>
                  <PriorityBadge priority="critical" />
                </div>
                <p className="text-xs text-on-surface-variant mb-3">
                  Entity: Prime Global Partners requires updated beneficial ownership documentation.
                </p>
                <button className="w-full py-2 bg-error text-white rounded font-label-caps text-[10px] uppercase font-bold hover:bg-error/90 transition-colors">
                  {t("common.resolveNow")}
                </button>
              </div>

              <div className="p-4 bg-surface-container-low border-s-4 border-outline rounded-e">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-sm text-primary">Transfer Verification</p>
                  <PriorityBadge priority="medium" />
                </div>
                <p className="text-xs text-on-surface-variant mb-3">
                  Unusual activity detected in Debt Series B transfer. Secondary sign-off needed.
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 py-1.5 border border-outline-variant rounded text-on-surface font-label-caps text-[10px] uppercase font-bold hover:bg-surface-container transition-colors">
                    {t("common.review")}
                  </button>
                  <button className="flex-1 py-1.5 bg-primary text-on-primary rounded font-label-caps text-[10px] uppercase font-bold hover:bg-primary/80 transition-colors">
                    {t("common.verify")}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Market Insights Section */}
          <div className="bg-primary-container p-6 rounded-lg text-on-primary relative overflow-hidden group shadow-md">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="text-secondary" size={20} />
                <h5 className="font-title-lg text-lg font-bold">{t("dashboard.registryHealth")}</h5>
              </div>
              <p className="text-on-primary-container text-sm mb-6">
                Total network throughput and cryptographic integrity verification.
              </p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="font-label-caps uppercase font-semibold text-on-primary-container">Sync Status</span>
                    <span className="font-bold text-on-primary">100%</span>
                  </div>
                  <div className="w-full bg-on-primary-fixed-variant/50 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full w-full"></div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-xs">
                  <span className="font-label-caps uppercase font-semibold text-on-primary-container">Active Nodes</span>
                  <span className="font-bold text-on-primary">1,248</span>
                </div>
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -end-10 -bottom-10 w-40 h-40 bg-secondary opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
          </div>

          {/* System Status Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm">
            <p className="text-on-surface-variant font-label-caps text-xs uppercase font-semibold mb-4">
              {t("dashboard.platformIntelligence")}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary/10 dark:bg-secondary/20 rounded-lg flex items-center justify-center shrink-0">
                <Bot className="text-secondary" size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-primary">Auto-Reporting Active</p>
                <p className="text-xs text-on-surface-variant mt-0.5">Next regulatory filing in 4 days.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
