# AssetFlow Registry

AssetFlow Registry is a professional, institutional-grade Real-World Asset (RWA) registry and tokenization platform dashboard. It serves as a comprehensive frontend case study demonstrating modern web design principles tailored for enterprise fintech and compliance applications.

## 🚀 Features

- **Institutional Design Language**: Clean, data-dense, and highly legible UI emphasizing trust and stability.
- **Bilingual Support (English/Arabic)**: Full i18n support with Context-based localization.
- **Native RTL Layout**: Seamless bidirectional layout adapting automatically when Arabic is selected.
- **Dark/Light Mode**: Persisted theme preferences adapting cleanly between soft grays and deep navy/charcoal for all surfaces, components, and data tables.
- **Responsive Architecture**: Built to adapt flawlessly across desktop, tablet, and mobile devices using Next.js App Router and Tailwind CSS grid layouts.
- **Complex UI Workflows**: Features detailed multi-step data presentations like compliance checklists, audit trails, and tokenized trading modules.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: `next-themes`
- **i18n**: Custom Context-based Language Provider for high performance and zero configuration overhead.

## 🗺️ Pages / Routes

- `/` - Root redirect to Dashboard.
- `/dashboard` - **Portfolio Overview**: High-level KPIs, asset allocation charts, recent transfers, and compliance alerts.
- `/transfers` - **Registry Transfer Hub**: Centralized view of pending and historical institutional transfers with powerful mock filters.
- `/transfers/[id]` - **Transfer Case Detail**: Deep dive into specific transfers, including settlement status, buyer/seller KYC, documentation, and compliance auditing.
- `/holdings/[id]` - **Holding Detail**: Detailed view of specific tokenized assets, including NAV performance, governance rights, and related documents.
- `/market` - **Tokenized Market Mode**: An environment to view available tokenized assets and simulate trade execution (buy/sell).

## 🌍 Bilingual and RTL Support

This application features a fully integrated bilingual experience:
- English (LTR) with modern institutional typography (`Inter` & `Manrope`).
- Arabic (RTL) using translated financial and compliance terminology tailored for institutional MENA clients.
- The UI automatically flips layout alignments, spacing, and icon orientations using Tailwind's native RTL support (`rtl:` and logical properties like `ms-`, `ps-`).

## 🌗 Dark / Light Mode Support

Powered by `next-themes`, AssetFlow supports a seamless toggle between:
- **Light Mode**: Crisp white surfaces with soft gray borders, mimicking physical paper ledgers.
- **Dark Mode**: Deep navy and charcoal surfaces reducing eye strain for long-session analysts while preserving high contrast for critical data.

## 💻 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd assetflow
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **View the application:**
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🚀 How to Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Sign in to Vercel and click **Add New... > Project**.
3. Import your Git repository.
4. Vercel will automatically detect the Next.js framework and configure the build settings (`npm run build`).
5. Click **Deploy**. Your app will be live with a generated URL.

---

### ⚠️ Disclaimer

*This is a self-initiated frontend case study demo built to demonstrate registry transfer and tokenized asset UI workflows. It is intended for portfolio and demonstration purposes only and does not contain real backend integration, cryptographic tokenization, or actual financial data.*
