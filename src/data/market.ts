export interface MarketAsset {
  id: string;
  name: string;
  type: string;
  nav: number;
  availableUnits: number;
  totalUnits: number;
  pricePerUnit: number;
  change24h: number;
  riskRating: string;
  yield: number;
}

export const marketAssets: MarketAsset[] = [
  {
    id: "MKT-101",
    name: "London Commercial Prime",
    type: "Real Estate",
    nav: 45000000,
    availableUnits: 15000,
    totalUnits: 450000,
    pricePerUnit: 100.50,
    change24h: 1.2,
    riskRating: "Low",
    yield: 4.5
  },
  {
    id: "MKT-102",
    name: "Tech Growth Fund V",
    type: "Private Equity",
    nav: 120000000,
    availableUnits: 5000,
    totalUnits: 100000,
    pricePerUnit: 1200.00,
    change24h: 2.8,
    riskRating: "High",
    yield: 0
  },
  {
    id: "MKT-103",
    name: "Green Infra Bond Series A",
    type: "Debt",
    nav: 25000000,
    availableUnits: 80000,
    totalUnits: 250000,
    pricePerUnit: 100.00,
    change24h: -0.5,
    riskRating: "Medium",
    yield: 6.2
  },
  {
    id: "MKT-104",
    name: "Global Logistics Hub",
    type: "Real Estate",
    nav: 85000000,
    availableUnits: 0,
    totalUnits: 850000,
    pricePerUnit: 102.30,
    change24h: 0.4,
    riskRating: "Low",
    yield: 5.1
  }
];
