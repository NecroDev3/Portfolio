"use client";

import Image from "next/image";
import Link from "next/link";

export default function DiveSpotProject() {
  const screenshots = [
    {
      title: "Splash Screen",
      description: "Beautiful sea creature branding on ocean blue background",
      image: "/divespot-splash.png",
    },
    {
      title: "Sign In",
      description: "Clean authentication interface with underwater imagery",
      image: "/divespot-signin.png",
    },
    {
      title: "Share Your Dive",
      description: "Easy dive logging with photo upload, location tagging, and dive story",
      image: "/divespot-share.png",
    },
    {
      title: "Dive Feed",
      description: "Social feed showcasing dive posts with detailed metrics and marine species tracking",
      image: "/divespot-feed.png",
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
          <h1 className="text-xl font-bold">DiveSpot</h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-sm text-cyan-400 backdrop-blur-sm">
              Social Diving Platform
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              DiveSpot
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover Cape Town's Underwater Adventures
          </p>

          <p className="text-lg text-zinc-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            A social platform connecting divers in Cape Town to share their underwater experiences. 
            Log your dives, track marine species, share stunning underwater photos, and discover 
            the best dive spots with detailed dive metrics including depth, duration, visibility, 
            and temperature.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <div className="px-6 py-3 bg-zinc-800/50 border border-zinc-700 rounded-full">
              <span className="text-zinc-400 text-sm">Platform:</span>
              <span className="ml-2 text-white font-medium">Mobile App</span>
            </div>
            <div className="px-6 py-3 bg-zinc-800/50 border border-zinc-700 rounded-full">
              <span className="text-zinc-400 text-sm">Stack:</span>
              <span className="ml-2 text-white font-medium">React Native</span>
            </div>
            <div className="px-6 py-3 bg-zinc-800/50 border border-zinc-700 rounded-full">
              <span className="text-zinc-400 text-sm">Location:</span>
              <span className="ml-2 text-white font-medium">Cape Town, South Africa</span>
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
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Dive Logging</h3>
              <p className="text-zinc-400">
                Comprehensive dive logs with depth, duration, visibility, temperature, and location data for every dive
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Photo Sharing</h3>
              <p className="text-zinc-400">
                Capture and share stunning underwater photography from your dives with the community
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Marine Species Tracking</h3>
              <p className="text-zinc-400">
                Log and track marine species encounters on your dives to contribute to ocean conservation
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Location Discovery</h3>
              <p className="text-zinc-400">
                Discover and explore the best dive spots in Cape Town with community recommendations
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Social Feed</h3>
              <p className="text-zinc-400">
                Engage with the diving community through likes, comments, and sharing dive experiences
              </p>
            </div>

            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Google Authentication</h3>
              <p className="text-zinc-400">
                Secure and seamless sign-in with Google integration for quick access to your dive logs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            App Screenshots
          </h2>
          <p className="text-center text-zinc-400 mb-12 max-w-2xl mx-auto">
            Explore the beautiful mobile interface designed for Cape Town's diving community
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {screenshots.map((screenshot, index) => (
              <div key={index} className="group">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold mb-2">{screenshot.title}</h3>
                    <p className="text-zinc-400 text-sm">{screenshot.description}</p>
                  </div>
                  <div className="relative aspect-[9/19.5] bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
                    <Image
                      src={screenshot.image}
                      alt={screenshot.title}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Details Section */}
      <section className="py-20 px-6 bg-zinc-900/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Technical Highlights
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <h4 className="font-bold text-lg mb-3 text-cyan-400">Mobile-First Design</h4>
              <p className="text-zinc-400">
                Built with React Native for seamless iOS and Android experience with native performance
              </p>
            </div>
            
            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <h4 className="font-bold text-lg mb-3 text-cyan-400">Image Management</h4>
              <p className="text-zinc-400">
                Advanced photo upload and gallery functionality for underwater photography
              </p>
            </div>
            
            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <h4 className="font-bold text-lg mb-3 text-cyan-400">Location Services</h4>
              <p className="text-zinc-400">
                GPS integration for accurate dive site mapping and discovery features
              </p>
            </div>
            
            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <h4 className="font-bold text-lg mb-3 text-cyan-400">Social Features</h4>
              <p className="text-zinc-400">
                Complete social platform with feeds, profiles, likes, comments, and sharing
              </p>
            </div>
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


