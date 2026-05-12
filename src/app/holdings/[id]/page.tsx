"use client";

import React, { use } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { marketAssets } from "@/data/market";
import Link from "next/link";
import { 
  ArrowLeft,
  ArrowRight,
  Building2,
  Ship,
  Factory,
  Gem,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  FileText,
  History,
  Scale,
  ArrowRightLeft
} from "lucide-react";

export default function HoldingDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = use(props.params);
  const { id } = params;
  const { t, locale } = useLanguage();
  const isRtl = locale === "ar";
  
  // Find from market assets or fallback
  const asset = marketAssets.find((a) => a.id === id) || marketAssets[0];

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
      case "Real Estate": return <Building2 size={32} />;
      case "Private Equity": return <Ship size={32} />;
      case "Debt": return <Factory size={32} />;
      default: return <Gem size={32} />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <Link href="/market" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 font-medium">
            {isRtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            Back to Market
          </Link>
          <span className="text-outline-variant">/</span>
          <span className="text-primary font-bold">{asset.id}</span>
        </div>
        <button className="px-6 py-2 bg-secondary text-on-secondary rounded font-label-caps text-xs font-bold hover:bg-secondary/90 transition-colors flex items-center gap-2 shadow-sm">
          <ArrowRightLeft size={16} />
          {t("common.requestTransfer")}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Info Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm flex flex-col sm:flex-row gap-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-surface-container flex items-center justify-center shrink-0 border border-outline-variant text-secondary relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400&auto=format&fit=crop`} alt={asset.name} className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
              <div className="relative z-10 p-4 bg-surface-container-lowest/80 backdrop-blur-sm rounded shadow-sm">
                {getAssetIcon(asset.type)}
              </div>
            </div>
            
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-secondary/10 text-secondary border border-secondary/20 rounded font-label-caps text-[10px] uppercase font-bold tracking-widest">
                  {asset.type}
                </span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 border border-green-200 rounded font-label-caps text-[10px] uppercase font-bold tracking-widest flex items-center gap-1">
                  <CheckCircle2 size={12} /> Eligible
                </span>
              </div>
              <h1 className="font-headline-sm text-2xl sm:text-3xl font-bold text-primary mb-2">{asset.name}</h1>
              <p className="text-sm text-on-surface-variant font-data-mono">Registry ID: {asset.id}</p>
            </div>
          </div>

          {/* NAV & Details */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low flex items-center gap-2">
              <TrendingUp className="text-secondary" size={20} />
              <h3 className="font-title-lg text-lg font-bold text-primary">{t("holdings.navPerformance")}</h3>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-outline-variant border-b border-outline-variant bg-surface-bright">
              <div className="p-4">
                <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">Price per Unit</p>
                <p className="font-data-mono font-bold text-lg text-primary">{formatCurrency(asset.pricePerUnit)}</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">24h Change</p>
                <p className={`font-bold text-lg flex items-center gap-1 ${asset.change24h >= 0 ? 'text-green-600' : 'text-error'}`}>
                  {asset.change24h >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {Math.abs(asset.change24h)}%
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">Available Units</p>
                <p className="font-data-mono font-bold text-lg text-primary">{asset.availableUnits.toLocaleString()}</p>
              </div>
              <div className="p-4">
                <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">Total NAV</p>
                <p className="font-data-mono font-bold text-lg text-primary">{formatCurrency(asset.nav)}</p>
              </div>
            </div>

            <div className="p-6">
              <h4 className="font-bold text-sm text-primary mb-2">{t("holdings.assetDescription")}</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                Institutional grade tokenized real-world asset representing direct ownership units in {asset.name}. 
                The asset is fully registered and managed within the AssetFlow platform, ensuring compliance with 
                global AML/KYC standards and real-time settlement capabilities on the distributed ledger. 
                Yields are distributed quarterly directly to registered wallet addresses.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-surface-container p-4 rounded border border-outline-variant">
                  <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">Risk Rating</p>
                  <p className="font-bold text-primary">{asset.riskRating}</p>
                </div>
                <div className="bg-surface-container p-4 rounded border border-outline-variant">
                  <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">Expected Yield</p>
                  <p className="font-bold text-primary">{asset.yield}% APY</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Recent Registry Activity */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low flex items-center gap-2">
              <History className="text-secondary" size={20} />
              <h3 className="font-title-lg text-lg font-bold text-primary">{t("holdings.recentActivity")}</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-start text-sm">
                <thead className="bg-surface-container border-b border-outline-variant">
                  <tr>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-start">Event</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-start">Date</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-start">Tx Hash</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr className="hover:bg-surface-bright">
                    <td className="px-6 py-3 font-medium text-primary">Yield Distribution Q2</td>
                    <td className="px-6 py-3 text-on-surface-variant">Oct 15, 2024</td>
                    <td className="px-6 py-3 font-data-mono text-xs text-secondary">0x7f2...a9b</td>
                  </tr>
                  <tr className="hover:bg-surface-bright">
                    <td className="px-6 py-3 font-medium text-primary">NAV Update (Audit)</td>
                    <td className="px-6 py-3 text-on-surface-variant">Sep 30, 2024</td>
                    <td className="px-6 py-3 font-data-mono text-xs text-secondary">0x1c4...3f2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          
          {/* Compliance & Governance */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h3 className="font-title-lg text-base font-bold text-primary flex items-center gap-2">
                <ShieldCheck size={18} className="text-secondary" />
                {t("holdings.complianceStatus")}
              </h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                <span className="text-sm text-on-surface-variant font-medium">Jurisdiction</span>
                <span className="text-sm font-bold text-primary">Switzerland (FINMA)</span>
              </div>
              <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                <span className="text-sm text-on-surface-variant font-medium">KYC Requirement</span>
                <span className="text-sm font-bold text-primary">Level 3 (Corporate)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant font-medium">Lock-up Period</span>
                <span className="text-sm font-bold text-primary">None</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h3 className="font-title-lg text-base font-bold text-primary flex items-center gap-2">
                <Scale size={18} className="text-secondary" />
                {t("holdings.governanceRights")}
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3 p-3 bg-surface-container-low rounded border border-outline-variant">
                <CheckCircle2 size={16} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-primary">Voting Rights</p>
                  <p className="text-xs text-on-surface-variant">Pro-rata voting on major asset decisions.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-surface-container-low rounded border border-outline-variant">
                <CheckCircle2 size={16} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-primary">Yield Entitlement</p>
                  <p className="text-xs text-on-surface-variant">Direct stablecoin payouts to registered wallet.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h3 className="font-title-lg text-base font-bold text-primary flex items-center gap-2">
                <FileText size={18} className="text-secondary" />
                Legal Documents
              </h3>
            </div>
            <div className="p-4 space-y-2">
              <button className="w-full flex items-center justify-between p-3 border border-outline-variant rounded hover:bg-surface-container transition-colors text-start">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-on-surface-variant" />
                  <span className="text-sm font-medium text-primary">Prospectus</span>
                </div>
                <span className="text-xs text-on-surface-variant">PDF</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 border border-outline-variant rounded hover:bg-surface-container transition-colors text-start">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-on-surface-variant" />
                  <span className="text-sm font-medium text-primary">Smart Contract Audit</span>
                </div>
                <span className="text-xs text-on-surface-variant">PDF</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
