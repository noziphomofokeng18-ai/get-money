
import React from 'react';

export const Pricing: React.FC = () => {
  const checkoutUrl = "https://www.paypal.com/ncp/payment/89DAAZE3F758N";

  return (
    <section id="join" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Choose Your Level</h2>
          <p className="text-slate-400">Join the movement. No excuses.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Pro Tier */}
          <div className="glass p-10 rounded-3xl relative overflow-hidden group">
            <h3 className="text-2xl font-bold mb-2">Pro Member</h3>
            <p className="text-slate-400 mb-8">Perfect for those starting their AI journey.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold">$97</span>
              <span className="text-slate-500">/month</span>
            </div>
            <ul className="space-y-4 mb-10">
              {['Full Course Access', 'Community Discord', 'Weekly Group Calls', 'Basic Prompt Library'].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-3 text-slate-300">
                  <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a 
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 glass border-orange-500/30 text-orange-400 font-bold rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-all text-center"
            >
              Claim Pro Access
            </a>
          </div>

          {/* Elite Tier */}
          <div className="relative p-10 rounded-3xl bg-slate-800/50 border-2 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.15)] overflow-hidden">
            <div className="absolute top-0 right-0 px-4 py-1 bg-orange-500 text-white text-xs font-bold rounded-bl-xl uppercase tracking-widest">
              Most Aggressive
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Elite Executive</h3>
            <p className="text-orange-400/80 mb-8 font-medium">For high-performers ready to scale to $20k+.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">$297</span>
              <span className="text-slate-400">/month</span>
            </div>
            <ul className="space-y-4 mb-10">
              {[
                'Everything in Pro', 
                'Direct DM with Mentors', 
                'In-Person Meetups', 
                'Advanced SaaS Source Code', 
                'Priority Partnership Deals'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-3 text-slate-100">
                  <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a 
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all shadow-lg text-center"
            >
              Unlock Elite Status
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
