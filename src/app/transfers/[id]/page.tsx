"use client";

import React, { use } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { recentTransfers } from "@/data/transfers";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import Link from "next/link";
import { 
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  ShieldCheck,
  FileText,
  History,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  MessageSquare,
  Ban,
  Building2,
  Download,
  Eye
} from "lucide-react";

export default function TransferCasePage(props: { params: Promise<{ id: string }> }) {
  const params = use(props.params);
  const { id } = params;
  const { t, locale } = useLanguage();
  const isRtl = locale === "ar";
  
  const transfer = recentTransfers.find((t) => t.id === id) || recentTransfers[0];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
      {/* Top Navigation */}
      <div className="flex items-center gap-2 text-sm">
        <Link href="/transfers" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 font-medium">
          {isRtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
          Back to Transfers
        </Link>
        <span className="text-outline-variant">/</span>
        <span className="text-primary font-bold">{transfer.id}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="font-headline-sm text-2xl font-bold text-primary">{t("transfers.caseDetail")}: {transfer.id}</h2>
            <StatusBadge status={transfer.status} />
            <PriorityBadge priority={transfer.priority} />
          </div>
          <p className="text-on-surface-variant text-sm">
            Initiated on {new Date(transfer.date).toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}
          </p>
        </div>

        {/* Decision Panel (Only show if pending) */}
        {transfer.status === "pending" && (
          <div className="flex flex-wrap gap-2 md:justify-end">
            <button className="px-4 py-2 border border-outline-variant rounded text-on-surface font-label-caps text-xs font-bold hover:bg-surface-container transition-colors flex items-center gap-2">
              <MessageSquare size={16} /> {t("common.requestInformation")}
            </button>
            <button className="px-4 py-2 bg-error/10 text-error rounded font-label-caps text-xs font-bold hover:bg-error/20 transition-colors flex items-center gap-2">
              <XCircle size={16} /> {t("common.reject")}
            </button>
            <button className="px-4 py-2 bg-primary text-on-primary rounded font-label-caps text-xs font-bold hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-sm">
              <CheckCircle2 size={16} /> {t("common.approveTransfer")}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Details */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Transfer Summary */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h3 className="font-title-lg text-base font-bold text-primary flex items-center gap-2">
                <ArrowRightLeft size={18} className="text-secondary" />
                Transfer Details
              </h3>
            </div>
            <div className="p-0">
              <table className="w-full text-sm text-start">
                <tbody className="divide-y divide-outline-variant">
                  <tr>
                    <td className="py-3 px-4 text-on-surface-variant font-medium w-1/3">{t("transfers.assetUnderReview")}</td>
                    <td className="py-3 px-4 font-bold text-primary flex items-center gap-2">
                      <Building2 size={16} className="text-secondary" />
                      {transfer.assetName}
                      <span className="text-xs font-normal text-on-surface-variant ms-2">({transfer.assetType})</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-on-surface-variant font-medium">{t("transfers.transferValue")}</td>
                    <td className="py-3 px-4 font-data-mono font-bold text-primary text-lg">{formatCurrency(transfer.value)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-on-surface-variant font-medium">{t("transfers.settlementMethod")}</td>
                    <td className="py-3 px-4 text-primary">{transfer.settlementMethod}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-surface-container border-t border-outline-variant">
              <div className="flex flex-col sm:flex-row items-center gap-4 relative">
                {/* Seller */}
                <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded p-4 w-full text-center sm:text-start">
                  <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">{t("common.seller")}</p>
                  <p className="font-bold text-primary">{transfer.seller}</p>
                  <p className="text-xs text-on-surface-variant mt-1">Verified Entity #884-A</p>
                </div>
                
                {/* Arrow */}
                <div className="text-outline shrink-0">
                  {isRtl ? <ArrowLeft size={24} /> : <ArrowRight size={24} />}
                </div>

                {/* Buyer */}
                <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded p-4 w-full text-center sm:text-start">
                  <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-1">{t("common.buyer")}</p>
                  <p className="font-bold text-primary">{transfer.buyer}</p>
                  <p className="text-xs text-on-surface-variant mt-1">Pending KYC Review</p>
                </div>
              </div>
            </div>
          </div>

          {/* Compliance Checklist */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h3 className="font-title-lg text-base font-bold text-primary flex items-center gap-2">
                <ShieldCheck size={18} className="text-secondary" />
                {t("transfers.complianceChecklist")}
              </h3>
            </div>
            <div className="p-4 space-y-3">
              {[
                { label: "Seller AML/KYC Status", status: "pass" },
                { label: "Buyer AML/KYC Status", status: transfer.status === "pending" ? "pending" : transfer.status === "blocked" ? "fail" : "pass" },
                { label: "Asset Transfer Eligibility", status: "pass" },
                { label: "Jurisdictional Restrictions", status: "pass" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-outline-variant rounded bg-surface-container-low/50">
                  <span className="text-sm font-medium text-primary">{item.label}</span>
                  {item.status === "pass" && <span className="flex items-center gap-1 text-green-600 text-xs font-bold uppercase"><CheckCircle2 size={14} /> Passed</span>}
                  {item.status === "pending" && <span className="flex items-center gap-1 text-orange-600 text-xs font-bold uppercase"><AlertTriangle size={14} /> Review Required</span>}
                  {item.status === "fail" && <span className="flex items-center gap-1 text-error text-xs font-bold uppercase"><XCircle size={14} /> Failed</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Docs & Audit */}
        <div className="space-y-6">
          
          {/* Documents */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h3 className="font-title-lg text-base font-bold text-primary flex items-center gap-2">
                <FileText size={18} className="text-secondary" />
                {t("transfers.documents")}
              </h3>
            </div>
            <div className="p-0">
              <ul className="divide-y divide-outline-variant">
                {[
                  { name: "Transfer_Agreement.pdf", size: "2.4 MB" },
                  { name: "Buyer_KYC_Pack.zip", size: "14.1 MB" },
                  { name: "Asset_Valuation_Q3.pdf", size: "1.1 MB" }
                ].map((doc, idx) => (
                  <li key={idx} className="p-4 flex items-center justify-between hover:bg-surface-bright transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="bg-surface-container rounded p-2 text-on-surface-variant">
                        <FileText size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-primary truncate max-w-[120px]" title={doc.name}>{doc.name}</p>
                        <p className="text-[10px] text-on-surface-variant">{doc.size}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-on-surface-variant hover:text-primary"><Eye size={16} /></button>
                      <button className="text-on-surface-variant hover:text-primary"><Download size={16} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Audit Trail */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h3 className="font-title-lg text-base font-bold text-primary flex items-center gap-2">
                <History size={18} className="text-secondary" />
                {t("transfers.auditTrail")}
              </h3>
            </div>
            <div className="p-6 relative">
              <div className="absolute top-6 bottom-6 start-[27px] w-px bg-outline-variant"></div>
              <div className="space-y-6 relative">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 z-10 border-2 border-surface-container-lowest">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">Transfer Initiated</p>
                    <p className="text-xs text-on-surface-variant">{new Date(transfer.date).toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 z-10 border-2 border-surface-container-lowest">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">Automated Screening</p>
                    <p className="text-xs text-on-surface-variant">System check passed.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant flex items-center justify-center shrink-0 z-10">
                    <AlertTriangle size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">Pending Manual Review</p>
                    <p className="text-xs text-on-surface-variant">Awaiting compliance officer.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block Action (Danger Zone) */}
          {transfer.status !== "completed" && transfer.status !== "blocked" && (
            <div className="border border-error-container bg-error/5 rounded-lg p-4">
              <h4 className="text-error font-bold text-sm mb-1 flex items-center gap-2">
                <Ban size={16} /> Danger Zone
              </h4>
              <p className="text-xs text-on-surface-variant mb-3">Freeze this asset to prevent any unauthorized movement across the registry.</p>
              <button className="w-full py-2 bg-error text-white rounded font-label-caps text-xs font-bold hover:bg-error/90 transition-colors">
                {t("common.blockAsset")}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
