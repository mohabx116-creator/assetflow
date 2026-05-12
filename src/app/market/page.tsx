"use client";

import React, { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { marketAssets } from "@/data/market";
import Link from "next/link";
import { 
  TrendingUp, 
  TrendingDown, 
  BookOpen, 
  Briefcase, 
  Activity, 
  ArrowRightLeft, 
  CheckCircle2, 
  Building2, 
  Ship, 
  Factory, 
  Gem,
  ShoppingCart
} from "lucide-react";

export default function MarketPage() {
  const { t, locale } = useLanguage();
  const [tradeMode, setTradeMode] = useState<"buy" | "sell">("buy");
  const [selectedAsset, setSelectedAsset] = useState(marketAssets[0]);
  const [amount, setAmount] = useState("");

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
      case "Real Estate": return <Building2 size={24} />;
      case "Private Equity": return <Ship size={24} />;
      case "Debt": return <Factory size={24} />;
      default: return <Gem size={24} />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header with Mode Indicator */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-headline-md text-2xl md:text-3xl font-bold text-primary mb-2 flex items-center gap-3">
            {t("market.availableAssets")}
            <span className="px-2 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded text-[10px] uppercase tracking-widest font-bold">
              {t("market.modeIndicator")}
            </span>
          </h3>
          <p className="text-on-surface-variant font-body-md text-sm md:text-base">
            Trade and settle institutional tokenized assets in real-time.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Left Column: Asset Cards & Activity */}
        <div className="xl:col-span-8 space-y-8">
          
          {/* Asset Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {marketAssets.map((asset) => (
              <div 
                key={asset.id} 
                className={`bg-surface-container-lowest border rounded-lg p-5 cursor-pointer transition-all hover:shadow-md ${selectedAsset.id === asset.id ? 'border-secondary ring-1 ring-secondary' : 'border-outline-variant hover:border-outline'}`}
                onClick={() => setSelectedAsset(asset)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-secondary/10 text-secondary flex items-center justify-center">
                      {getAssetIcon(asset.type)}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-sm line-clamp-1" title={asset.name}>{asset.name}</h4>
                      <p className="text-[10px] font-label-caps uppercase text-on-surface-variant font-bold tracking-wider">{asset.type}</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold ${asset.change24h >= 0 ? 'text-green-600' : 'text-error'}`}>
                    {asset.change24h >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(asset.change24h)}%
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-[10px] font-label-caps uppercase text-on-surface-variant mb-1">Price / Unit</p>
                    <p className="font-data-mono font-bold text-primary">{formatCurrency(asset.pricePerUnit)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-label-caps uppercase text-on-surface-variant mb-1">Available Yield</p>
                    <p className="font-data-mono font-bold text-primary">{asset.yield > 0 ? `${asset.yield}%` : 'N/A'}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-outline-variant">
                  <div className="text-xs text-on-surface-variant">
                    <span className="font-bold text-primary">{asset.availableUnits.toLocaleString()}</span> units available
                  </div>
                  <Link href={`/holdings/${asset.id}`} className="text-secondary hover:text-secondary-container font-label-caps text-[10px] uppercase font-bold flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <BookOpen size={14} /> Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Market Activity */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            <div className="p-4 md:p-6 border-b border-outline-variant flex items-center gap-2">
              <Activity className="text-secondary" size={20} />
              <h5 className="font-title-lg text-lg font-bold text-primary">{t("market.recentActivity")}</h5>
            </div>
            <div className="p-0">
              <table className="w-full text-start text-sm">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-start">Asset</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-start">Type</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-end">Amount</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-end">Price</th>
                    <th className="px-6 py-3 font-label-caps text-xs font-bold text-on-surface-variant uppercase text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {[1, 2, 3].map((i) => (
                    <tr key={i} className="hover:bg-surface-bright transition-colors">
                      <td className="px-6 py-3 font-medium text-primary">London Commercial Prime</td>
                      <td className="px-6 py-3 text-green-600 font-bold uppercase text-[10px]">Buy</td>
                      <td className="px-6 py-3 text-end font-data-mono">250 Units</td>
                      <td className="px-6 py-3 text-end font-data-mono">{formatCurrency(25125.00)}</td>
                      <td className="px-6 py-3 text-center">
                        <span className="flex items-center justify-center gap-1 text-on-surface-variant text-xs">
                          <CheckCircle2 size={14} className="text-green-500" /> Settled
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Trade Module & Portfolio */}
        <div className="xl:col-span-4 space-y-8">
          
          {/* Trade Module */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low">
              <h5 className="font-title-lg text-lg font-bold text-primary flex items-center gap-2">
                <ArrowRightLeft size={20} className="text-secondary" />
                {t("market.tradeModule")}
              </h5>
            </div>
            <div className="p-6 space-y-6">
              
              <div className="flex bg-surface-container p-1 rounded-lg">
                <button 
                  className={`flex-1 py-2 font-label-caps text-xs uppercase font-bold rounded ${tradeMode === 'buy' ? 'bg-surface-container-lowest text-green-600 shadow-sm' : 'text-on-surface-variant hover:text-primary'}`}
                  onClick={() => setTradeMode('buy')}
                >
                  {t("market.buy")}
                </button>
                <button 
                  className={`flex-1 py-2 font-label-caps text-xs uppercase font-bold rounded ${tradeMode === 'sell' ? 'bg-surface-container-lowest text-error shadow-sm' : 'text-on-surface-variant hover:text-primary'}`}
                  onClick={() => setTradeMode('sell')}
                >
                  {t("market.sell")}
                </button>
              </div>

              <div>
                <p className="text-xs text-on-surface-variant font-label-caps uppercase font-bold mb-2">Selected Asset</p>
                <div className="p-3 border border-outline-variant rounded flex justify-between items-center bg-surface-container-low">
                  <span className="font-bold text-sm truncate pe-2">{selectedAsset.name}</span>
                  <span className="font-data-mono text-sm shrink-0">{formatCurrency(selectedAsset.pricePerUnit)}</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-on-surface-variant font-label-caps uppercase font-bold">Amount (Units)</span>
                  <span className="text-on-surface-variant">Available: {tradeMode === 'buy' ? selectedAsset.availableUnits : '0'}</span>
                </div>
                <div className="relative">
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="w-full p-3 bg-surface-container border border-outline-variant rounded font-data-mono text-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none"
                  />
                  <button className="absolute end-3 top-1/2 -translate-y-1/2 text-xs font-bold text-secondary uppercase hover:underline">Max</button>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Est. Value</span>
                  <span className="font-data-mono font-bold text-primary">{formatCurrency((parseFloat(amount || "0") * selectedAsset.pricePerUnit))}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Settlement Fee</span>
                  <span className="font-data-mono font-bold text-primary">{formatCurrency(15.00)}</span>
                </div>
                <div className="flex justify-between text-base pt-2">
                  <span className="font-bold text-primary">Total</span>
                  <span className="font-data-mono font-bold text-primary">{formatCurrency((parseFloat(amount || "0") * selectedAsset.pricePerUnit) + 15)}</span>
                </div>
              </div>

              <button className={`w-full py-3 rounded font-label-caps text-xs uppercase font-bold text-white transition-colors flex items-center justify-center gap-2 ${tradeMode === 'buy' ? 'bg-green-600 hover:bg-green-700' : 'bg-error hover:bg-error/90'}`}>
                <ShoppingCart size={16} />
                {tradeMode === 'buy' ? 'Submit Buy Order' : 'Submit Sell Order'}
              </button>
            </div>
          </div>

          {/* Portfolio Summary */}
          <div className="bg-primary-container border border-outline-variant rounded-lg p-6 text-on-primary shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="text-secondary" size={20} />
              <h5 className="font-title-lg text-lg font-bold">{t("market.portfolioSummary")}</h5>
            </div>
            
            <div className="mb-6">
              <p className="text-[10px] text-on-primary-container font-label-caps uppercase font-bold mb-1">Available Liquidity</p>
              <p className="font-data-mono text-2xl font-bold">{formatCurrency(4500250.00)}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-on-primary-container">Real Estate Allocation</span>
                <span className="font-bold">45%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-on-primary-container">Settlement Status</span>
                <span className="flex items-center gap-1 text-green-400 text-xs font-bold uppercase"><CheckCircle2 size={14} /> Ready</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
