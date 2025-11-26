"use client";

import Image from "next/image";
import Link from "next/link";

export default function MarsProject() {
  const screenshots = [
    {
      title: "Landing Page",
      description: "Clean, professional interface for crypto tax analysis",
      image: "/mars-landing.png",
    },
    {
      title: "Dashboard Overview",
      description: "Comprehensive tax analysis dashboard with SARS compliance scoring and detailed reporting",
      image: "/mars-dashboard.png",
    },
    {
      title: "Wallet Analysis",
      description: "Connect wallets and configure analysis parameters for accurate tax calculations",
      image: "/mars-analysis.png",
    },
    {
      title: "Tax Configuration",
      description: "Flexible tax classification options and valuation methods for South African compliance",
      image: "/mars-config.png",
    },
    {
      title: "Pricing Tiers",
      description: "Explorer tier with wallet analysis, tax calculations, and compliance alerts",
      image: "/mars-pricing.png",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 sticky top-0 bg-black/80 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Portfolio
          </Link>
          <h1 className="text-xl font-bold">MARS.ai</h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-sm text-red-400 backdrop-blur-sm">
              AI-Powered Tax Analysis
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              MARS.ai
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your Crypto Tax Companion on Mars
          </p>

          <p className="text-lg text-zinc-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Navigate South African cryptocurrency tax laws with confidence using AI-powered 
            analysis and personalized recommendations. Comprehensive wallet analysis, SARS-compliant 
            tax calculations, and intelligent suggestions for tax optimization.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <div className="px-6 py-3 bg-zinc-800/50 border border-zinc-700 rounded-full">
              <span className="text-zinc-400 text-sm">Stack:</span>
              <span className="ml-2 text-white font-medium">AI/ML</span>
            </div>
            <div className="px-6 py-3 bg-zinc-800/50 border border-zinc-700 rounded-full">
              <span className="text-zinc-400 text-sm">Blockchain:</span>
              <span className="ml-2 text-white font-medium">Multi-Chain</span>
            </div>
            <div className="px-6 py-3 bg-zinc-800/50 border border-zinc-700 rounded-full">
              <span className="text-zinc-400 text-sm">Region:</span>
              <span className="ml-2 text-white font-medium">South Africa</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Key Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Wallet Analysis</h3>
              <p className="text-zinc-400">
                Comprehensive analysis of cryptocurrency transactions across multiple chains including Ethereum and Arbitrum
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">SARS Compliance</h3>
              <p className="text-zinc-400">
                Automated tax calculations following South African Revenue Service regulations with compliance scoring
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Suggestions</h3>
              <p className="text-zinc-400">
                AI-powered recommendations for tax optimization and compliance improvements
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Tax Classification</h3>
              <p className="text-zinc-400">
                Flexible classification options for revenue income, capital gains, or mixed-purpose trading
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Detailed Reporting</h3>
              <p className="text-zinc-400">
                Export comprehensive SARS reports with transaction breakdowns and tax calculations
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Multiple Tax Years</h3>
              <p className="text-zinc-400">
                Analyze and compare data across different tax years with annual and custom views
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Platform Screenshots
          </h2>
          <p className="text-center text-zinc-400 mb-12 max-w-2xl mx-auto">
            Explore the intuitive interface designed for South African crypto tax compliance
          </p>
          
          <div className="grid grid-cols-1 gap-12">
            {screenshots.map((screenshot, index) => (
              <div key={index} className="group">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2">{screenshot.title}</h3>
                    <p className="text-zinc-400">{screenshot.description}</p>
                  </div>
                  <div className="relative aspect-video bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800">
                    <Image
                      src={screenshot.image}
                      alt={screenshot.title}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
}

