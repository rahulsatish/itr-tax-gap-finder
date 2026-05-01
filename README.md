# ITR Tax Gap Finder

> Discover tax-saving opportunities in your Indian Income Tax Return using AI-powered analysis powered by GitHub Copilot.

![Next.js](https://img.shields.io/badge/Next.js-16+-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-38B2AC?logo=tailwind-css)
![GitHub Copilot](https://img.shields.io/badge/GitHub%20Copilot-Powered-black?logo=github)

## 🎯 Overview

ITR Tax Gap Finder is a web application that analyzes your filed Indian Income Tax Returns (ITR) to identify tax-saving opportunities you may have missed. It leverages GitHub Copilot's Claude AI to provide intelligent, personalized tax recommendations.

### Key Features

- 📄 **Multi-Format Support** — Supports ITR-1, ITR-2, ITR-3, ITR-4 JSON exports from incometax.gov.in
- 🤖 **AI-Powered Analysis** — Uses GitHub Copilot (Claude) to analyze deductions and identify opportunities
- 💰 **Savings Calculation** — Estimates annual tax savings for each opportunity
- 📊 **Regime Comparison** — Analyzes old vs. new tax regime and recommends the better option
- 🔐 **Privacy First** — No data stored permanently; analysis happens in real-time with sessionStorage
- 📱 **Responsive Design** — Works on desktop, tablet, and mobile devices
- ✨ **Beautiful UI** — Modern interface built with Tailwind CSS and React

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ and npm
- GitHub account with Copilot subscription
- GitHub personal access token

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/rahulsatish/itr-tax-gap-finder.git
   cd itr-tax-gap-finder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```

4. **Add your GitHub token to `.env.local`:**
   ```
   GITHUB_TOKEN=your_github_personal_access_token
   ```

   Get your token: [GitHub Settings → Developer Settings → Personal Access Tokens](https://github.com/settings/tokens)

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📖 How to Use

1. **Get your ITR JSON:**
   - Visit [incometax.gov.in](https://incometax.gov.in)
   - Login to your e-Filing account
   - Go to "e-File" → "View Filed Returns"
   - Select your assessment year
   - Click "Download JSON"

2. **Upload your ITR:**
   - On the home page, drag and drop your ITR JSON file (or click to browse)
   - The app will validate and parse your ITR

3. **Analyze:**
   - Wait 30-60 seconds for GitHub Copilot to analyze your ITR
   - You'll see a detailed results dashboard

4. **Review Results:**
   - **Summary Cards** — Key metrics at a glance
   - **Tax Regime Comparison** — Old vs. new regime analysis
   - **Tax-Saving Opportunities** — Sorted by potential savings (HIGH, MEDIUM, LOW priority)
   - **Action Steps** — Specific recommendations for each deduction

## 🏗️ Project Structure

```
itr-tax-gap-finder/
├── src/
│   ├── app/
│   │   ├── api/analyze/
│   │   │   └── route.ts           # API endpoint for analysis
│   │   ├── results/
│   │   │   └── page.tsx           # Results dashboard page
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx               # Home page with upload
│   │   └── globals.css            # Global styles
│   │
│   ├── components/
│   │   ├── upload/
│   │   │   └── UploadZone.tsx     # File upload component
│   │   ├── results/
│   │   │   ├── ResultsDashboard.tsx
│   │   │   ├── TaxRegimeComparison.tsx
│   │   │   ├── SavingsOpportunities.tsx
│   │   │   └── SkeletonLoader.tsx
│   │   └── ui/
│   │       ├── Badge.tsx          # Priority badges
│   │       ├── ProgressBar.tsx    # Deduction utilization
│   │       ├── ErrorAlert.tsx
│   │       └── SummaryCard.tsx
│   │
│   ├── lib/
│   │   ├── types.ts               # TypeScript interfaces
│   │   ├── itr-parser.ts          # ITR JSON parsing
│   │   ├── prompt-builder.ts      # Claude prompt construction
│   │   └── claude-client.ts       # Copilot SDK wrapper
│   │
│   └── hooks/
│       └── useFileUpload.ts       # Upload state management
│
├── public/                        # Static assets
├── .env.example                   # Environment template
├── next.config.ts                 # Next.js config
├── tailwind.config.ts             # Tailwind CSS config
├── tsconfig.json                  # TypeScript config
└── package.json
```

## 🔑 Key Technologies

- **Next.js 14+** — React framework with App Router
- **TypeScript** — Type-safe development
- **Tailwind CSS 3** — Utility-first styling
- **GitHub Copilot SDK** — AI integration via Copilot
- **React Hooks** — State management

## 📊 Supported Deductions (Section-wise)

The app analyzes the following tax-saving opportunities:

- **Section 80C** — Life Insurance, PPF, NSC, ELSS (Limit: ₹1.5 lakhs)
- **Section 80CCD(1B)** — NPS (Limit: ₹50k)
- **Section 80D** — Medical Insurance (Limit: ₹25k/₹50k)
- **Section 80E** — Education Loan Interest (No limit)
- **Section 80EE** — First-Time Home Buyer (Limit: ₹1.5 lakhs)
- **Section 80EEA** — Affordable Housing (Limit: ₹1.5 lakhs)
- **Section 80G** — Charitable Donations (Varies by type)
- **Section 80U** — Persons with Disabilities (Limit: ₹75k)

## 🔒 Privacy & Security

- **No Data Storage** — Your ITR data is never saved to our servers
- **Temporary Processing** — Data is processed in real-time and stored only in browser sessionStorage
- **PAN Masking** — Your PAN is masked (showing only first 3 + last 1 characters) in analysis
- **API Key Security** — GitHub token is server-side only, never exposed to client
- **HTTPS Ready** — Secure transmission of data

## ⚖️ Legal Disclaimer

This tool provides **general guidance only** and should **not replace professional tax advice**. Always consult with a qualified CA or tax advisor before making any tax-related decisions. The app's analysis is based on:

- Current Income Tax rules as of the analysis date
- Information provided in your ITR file
- Estimated marginal tax rates for your income slab

Tax laws change frequently. Verify all recommendations with your tax professional.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub** (already done ✓)

2. **Import to Vercel:**
   - Visit [vercel.com/new](https://vercel.com/new)
   - Select this repository
   - Add environment variable: `GITHUB_TOKEN`
   - Deploy

3. **Set Environment Variables:**
   - Go to Vercel Dashboard → Settings → Environment Variables
   - Add `GITHUB_TOKEN` with your GitHub personal access token

## 📝 Development

### Build for production:
```bash
npm run build
npm start
```

### Run linter:
```bash
npm run lint
```

### Format code:
```bash
npx prettier --write src/
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "GITHUB_TOKEN not found" | Add your GitHub token to `.env.local` |
| "No response from Copilot" | Ensure your Copilot subscription is active |
| "Cannot parse ITR" | Ensure the JSON is downloaded directly from incometax.gov.in, not exported via other tools |
| "Timeout during analysis" | Analysis can take 30-60 seconds; wait longer or check server logs |

## 📧 Support

For issues, questions, or feature requests, please:
1. Check existing [GitHub Issues](https://github.com/rahulsatish/itr-tax-gap-finder/issues)
2. Create a new issue with detailed information
3. Include your ITR type (ITR-1, 2, 3, or 4) and any error messages

## 📄 License

MIT © 2024 ITR Tax Gap Finder

---

**⚠️ Remember:** This tool is a guide. Always verify recommendations with a qualified tax professional before taking action. Tax planning should be done with proper legal and financial advice.

**Made with ❤️ using GitHub Copilot**
