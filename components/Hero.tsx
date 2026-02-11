import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows matching the community feed atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-orange-500/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="container mx-auto px-6 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-8 animate-bounce">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
          </span>
          <span>Access Restricted to 20 New Spots This Month</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          Unlock Your AI <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-400">
            Income Potential
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-12">
          Join the world's most aggressive community of builders and entrepreneurs using Artificial Intelligence to reclaim their time and scale their wealth.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="https://www.paypal.com/ncp/payment/89DAAZE3F758N" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] text-center"
          >
            Join the Community
          </a>
          <a href="#roadmap" className="w-full sm:w-auto px-10 py-4 glass hover:bg-white/5 text-white font-semibold rounded-xl transition-all text-center">
            Generate Free Roadmap
          </a>
        </div>
      </div>
    </section>
  );
};