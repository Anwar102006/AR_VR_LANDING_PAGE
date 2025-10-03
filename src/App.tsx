import { Eye, Sparkles, Layers, ArrowRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Hero Section */}
      <nav className="absolute top-0 w-full z-50 px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-8 h-8 text-cyan-400" />
            <span className="text-xl font-bold">VisionX</span>
          </div>
          <button className="px-6 py-2 bg-cyan-500 hover:bg-cyan-400 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105">
            Get Started
          </button>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center px-8">
          {/* Floating orbs effect */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-300">Next Generation Reality</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Experience the Future
              <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Beyond Reality
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Immerse yourself in breathtaking virtual worlds with our cutting-edge AR/VR technology. Where imagination meets reality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50 flex items-center gap-2">
                Explore Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-slate-600 hover:border-slate-500 rounded-full font-semibold transition-all duration-300 hover:bg-slate-800/50 backdrop-blur-sm">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Immersive Features
              </h2>
              <p className="text-slate-400 text-lg">
                Technology that transforms how you see the world
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Eye className="w-8 h-8" />}
                title="8K Resolution"
                description="Crystal-clear visuals with industry-leading 8K per eye resolution for unparalleled immersion."
              />
              <FeatureCard
                icon={<Layers className="w-8 h-8" />}
                title="Spatial Audio"
                description="360-degree spatial audio that adapts to your environment for a truly immersive experience."
              />
              <FeatureCard
                icon={<Sparkles className="w-8 h-8" />}
                title="Hand Tracking"
                description="Intuitive gesture controls with precision hand tracking. No controllers needed."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-32 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative p-12 rounded-3xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 backdrop-blur-xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Step Into the Future?
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                Join thousands of users already exploring new realities
              </p>
              <button className="px-10 py-5 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50">
                Pre-Order Now
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-8 px-8 mt-20">
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm">
          <p>&copy; 2025 VisionX. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}

export default App;
