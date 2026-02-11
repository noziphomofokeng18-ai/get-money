
import React from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { RoadmapGenerator } from './components/RoadmapGenerator';
import { Pricing } from './components/Pricing';

const App: React.FC = () => {
  const checkoutUrl = "https://www.paypal.com/ncp/payment/89DAAZE3F758N";

  return (
    <div className="min-h-screen bg-[#0b0f1a]">
      {/* Navigation matching the feed sidebar/header style */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 bg-[#0b0f1a]/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center font-black text-white italic shadow-lg shadow-orange-500/20">
              AT
            </div>
            <span className="text-xl font-black tracking-tighter text-white">ACTION TAKERS</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-400">
            <a href="#features" className="hover:text-orange-400 transition-colors">Methodology</a>
            <a href="#roadmap" className="hover:text-orange-400 transition-colors">Custom Roadmap</a>
            <a 
              href={checkoutUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-orange-500 text-white rounded-xl font-bold hover:scale-105 transition-all shadow-md shadow-orange-500/10"
            >
              Join Now
            </a>
          </div>
          <button className="md:hidden text-slate-400">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        
        <div id="features">
          <Features />
        </div>

        <RoadmapGenerator />

        <Pricing />

        {/* Closing CTA */}
        <section className="py-24 relative overflow-hidden bg-orange-500/5">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-8">The AI wave is already here.<br />Will you ride it or get washed away?</h2>
            <p className="text-slate-400 mb-12 max-w-xl mx-auto leading-relaxed">
              There is no middle ground. The earners of the future are taking action today. Don't be left behind in the old world.
            </p>
            <div className="flex flex-col items-center">
              <a 
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-14 py-5 bg-orange-500 text-white font-black rounded-2xl hover:bg-orange-600 transition-all uppercase tracking-widest text-lg shadow-xl shadow-orange-500/20"
              >
                Enter the Inner Circle
              </a>
              <div className="mt-6 flex items-center space-x-2 text-slate-500 text-xs">
                <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Verified Secure Checkout • No Contract • Cancel Anytime</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer matching the dark dashboard sidebar style */}
      <footer className="py-12 border-t border-white/5 bg-[#0b0f1a]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-2 text-slate-500 text-sm">
            <div className="w-6 h-6 bg-orange-500/20 rounded flex items-center justify-center text-[10px] font-bold text-orange-500">AT</div>
            <span>© 2024 Private Action-Takers Community.</span>
          </div>
          <div className="flex space-x-8 text-slate-500 text-sm font-medium">
            <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
