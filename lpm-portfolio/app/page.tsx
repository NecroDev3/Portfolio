"use client";

import Link from "next/link";

export default function Home() {
  const projects = [
    {
      title: "DiveSpot",
      description: "Discover Cape Town's underwater adventures. Social platform for divers to share dive logs, photos, and marine species discoveries with the community.",
      tags: ["Mobile", "Social", "React Native"],
      link: "/projects/divespot",
      status: "Live",
      gradient: "from-cyan-500/10 to-blue-500/10",
      borderGradient: "from-cyan-500 to-blue-500",
    },
    {
      title: "Flagship",
      description: "Next-generation platform for innovative solutions",
      tags: ["Web3", "Full Stack"],
      link: "https://flagship.fyi",
      status: "Live",
      gradient: "from-blue-500/10 to-cyan-500/10",
      borderGradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Yena",
      description: "Africa's premier prediction marketplace built on Solana. Bet on real-world events from sports to crypto, politics to weather with lightning-fast transactions.",
      tags: ["Solana", "DeFi", "Prediction Markets"],
      link: "https://www.yenapredict.com",
      status: "Live",
      gradient: "from-purple-500/10 to-pink-500/10",
      borderGradient: "from-purple-500 to-pink-500",
    },
    {
      title: "PsyDAO",
      description: "Decentralized funding platform promoting progress in psychedelic science and culture through collective ownership and distributed coordination.",
      tags: ["DeSci", "DAO", "Governance"],
      link: "https://www.psydao.io",
      status: "Live",
      gradient: "from-green-500/10 to-emerald-500/10",
      borderGradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Onyx",
      description: "Premium vacation property timeshares on Solana blockchain. Own, trade, and experience luxury through NFT technology with seamless trading.",
      tags: ["NFTs", "Real Estate", "Solana"],
      link: "https://onyx-frontend-mdur.vercel.app",
      status: "Live",
      gradient: "from-orange-500/10 to-red-500/10",
      borderGradient: "from-orange-500 to-red-500",
    },
    {
      title: "Mars.ai",
      description: "AI-powered crypto tax companion for South Africa. Navigate SARS cryptocurrency tax laws with intelligent wallet analysis, compliance scoring, and personalized recommendations.",
      tags: ["AI", "Tax Tech", "Multi-Chain"],
      link: "/projects/mars",
      status: "Live",
      gradient: "from-red-500/10 to-orange-500/10",
      borderGradient: "from-red-500 to-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        {/* Animated gradient background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-[10px] opacity-50">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center z-10">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700/50 text-sm text-zinc-300 backdrop-blur-sm">
              Building the Future on Web3
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            <span className="gradient-text">Liam McMaster</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Blockchain Developer & Web3 Innovator crafting decentralized experiences
            that push the boundaries of what's possible on-chain
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#projects"
              className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-all hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-zinc-800/50 border border-zinc-700 text-white rounded-full font-medium hover:bg-zinc-800 transition-all hover:scale-105 backdrop-blur-sm"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-zinc-500 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">
              Featured Projects
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              A collection of innovative blockchain projects spanning DeFi, NFTs, DAOs, and beyond
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const isExternal = project.link.startsWith('http');
              const Component = isExternal ? 'a' : Link;
              const linkProps = isExternal 
                ? { href: project.link, target: "_blank", rel: "noopener noreferrer" }
                : { href: project.link };
              
              return (
                <Component
                  key={index}
                  {...linkProps}
                  className={`project-card group relative p-8 rounded-2xl border border-zinc-800 bg-gradient-to-br ${project.gradient} hover:border-zinc-700 overflow-hidden`}
                >
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${project.borderGradient} p-[1px]`}>
                  <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${project.gradient} bg-black`}></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Live' 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <p className="text-zinc-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-zinc-800/50 border border-zinc-700/50 rounded-full text-sm text-zinc-300 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">View Project</span>
                    <svg
                      className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </Component>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm">
            © 2025 Liam McMaster. Building the decentralized future.
          </p>
          
          <div className="flex gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              Twitter
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
