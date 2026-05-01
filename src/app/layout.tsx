import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ITR Tax Gap Finder",
  description:
    "Analyze your ITR and discover tax-saving opportunities you may have missed using AI-powered insights.",
  keywords: ["ITR", "Income Tax", "Tax Saving", "India", "Tax Deductions"],
  openGraph: {
    title: "ITR Tax Gap Finder",
    description: "Discover tax-saving opportunities in your ITR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🧮</span>
                <h1 className="text-2xl font-bold text-gray-900">ITR Tax Gap Finder</h1>
              </div>
              <div className="text-sm text-gray-600">
                Powered by <span className="font-semibold">GitHub Copilot</span>
              </div>
            </nav>
          </header>

          {/* Main Content */}
          <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold text-white mb-3">About</h3>
                  <p className="text-sm">
                    ITR Tax Gap Finder helps Indian taxpayers identify tax-saving opportunities
                    using advanced AI analysis.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-3">Disclaimer</h3>
                  <p className="text-sm">
                    This tool provides general guidance and should not replace professional tax
                    advice. Always consult a qualified tax advisor.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-3">Privacy</h3>
                  <p className="text-sm">
                    Your ITR data is processed only for analysis and stored temporarily. No data
                    is permanently saved.
                  </p>
                </div>
              </div>
              <div className="border-t border-gray-800 pt-4 text-center text-xs text-gray-400">
                <p>
                  © 2024 ITR Tax Gap Finder • Not affiliated with Income Tax Department of India
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
