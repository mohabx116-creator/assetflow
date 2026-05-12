export type TransferStatus = "pending" | "approved" | "rejected" | "blocked" | "expired" | "completed";
export type TransferPriority = "critical" | "high" | "medium" | "low" | "info";

export interface Transfer {
  id: string;
  assetName: string;
  assetType: string;
  value: number;
  status: TransferStatus;
  priority?: TransferPriority;
  timeAgo: string;
  date: string;
  seller: string;
  buyer: string;
  settlementMethod: string;
}

export const recentTransfers: Transfer[] = [
  {
    id: "TRX-001",
    assetName: "Manhattan Sky Tower B-4",
    assetType: "Real Estate",
    value: 12450000,
    status: "completed",
    timeAgo: "2m ago",
    date: "2024-05-12T10:30:00Z",
    seller: "Oaktree Capital Group",
    buyer: "Vanguard Properties",
    settlementMethod: "USDC On-Chain Delivery vs Payment"
  },
  {
    id: "TRX-002",
    assetName: "Growth Alpha Fund III",
    assetType: "Private Equity",
    value: 4200000,
    status: "pending",
    priority: "medium",
    timeAgo: "45m ago",
    date: "2024-05-12T09:45:00Z",
    seller: "Alpha Holdings Ltd",
    buyer: "State Street Global",
    settlementMethod: "Wire Transfer (T+1)"
  },
  {
    id: "TRX-003",
    assetName: "Corporate Series B Debt",
    assetType: "Debt",
    value: 1850000,
    status: "blocked",
    priority: "high",
    timeAgo: "1h ago",
    date: "2024-05-12T09:00:00Z",
    seller: "Nexus Financial",
    buyer: "Unknown Entity (Flagged)",
    settlementMethod: "Pending AML Clearance"
  },
  {
    id: "TRX-004",
    assetName: "Zurich Commercial Hub",
    assetType: "Real Estate",
    value: 28000000,
    status: "completed",
    timeAgo: "3h ago",
    date: "2024-05-12T07:15:00Z",
    seller: "Swiss Real Estate Trust",
    buyer: "Global Infrastructure Partners",
    settlementMethod: "Digital Euro DVP"
  },
  {
    id: "TRX-005",
    assetName: "Tech Ventures Seed Portfolio",
    assetType: "Venture Capital",
    value: 5500000,
    status: "approved",
    priority: "low",
    timeAgo: "5h ago",
    date: "2024-05-12T05:30:00Z",
    seller: "Innovation Partners",
    buyer: "Endowment Fund A",
    settlementMethod: "USDC On-Chain Delivery vs Payment"
  }
];
