
import React, { useState } from 'react';
import { generateIncomeRoadmap } from '../services/gemini';
import { RoadmapResponse } from '../types';

export const RoadmapGenerator: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [background, setBackground] = useState('');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<RoadmapResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal || !background) return;
    setLoading(true);
    try {
      const result = await generateIncomeRoadmap(goal, background);
      setRoadmap(result);
    } catch (err) {
      alert("Failed to reach the mentor. Try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="roadmap" className="py-24 bg-slate-950/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Your Custom AI Strategy</h2>
            <p className="text-slate-400">Tell our AI Mentor where you are and where you want to go.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="glass p-8 rounded-3xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">My current background is...</label>
                  <textarea 
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    placeholder="e.g. Sales professional, developer, student with no tech skills..."
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 min-h-[100px] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">My monthly income goal is...</label>
                  <input 
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g. $5,000/month"
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  />
                </div>
                <button 
                  disabled={loading}
                  type="submit"
                  className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all disabled:opacity-50"
                >
                  {loading ? 'Consulting Mentors...' : 'Generate Roadmap'}
                </button>
              </form>
            </div>

            <div className="relative">
              {!roadmap && !loading && (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-800 rounded-3xl opacity-50">
                  <div className="w-16 h-16 rounded-full bg-slate-800 mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  </div>
                  <p className="text-slate-500 italic">Fill out the form to unlock your path.</p>
                </div>
              )}

              {loading && (
                <div className="h-full flex flex-col items-center justify-center space-y-4">
                  <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-orange-400 font-medium">Analyzing market trends...</p>
                </div>
              )}

              {roadmap && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
                  <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                    <h3 className="text-orange-400 font-bold mb-1">Strategist Summary:</h3>
                    <p className="text-slate-300 italic">"{roadmap.summary}"</p>
                  </div>
                  <div className="space-y-4">
                    {roadmap.steps.map((step, idx) => (
                      <div key={idx} className="glass p-5 rounded-2xl relative pl-12 hover:border-orange-500/30 transition-all">
                        <span className="absolute left-4 top-5 w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        <h4 className="font-bold text-white mb-1">{step.title}</h4>
                        <p className="text-sm text-slate-400 mb-2">{step.description}</p>
                        <p className="text-xs text-orange-500 font-mono font-bold tracking-wider uppercase">ACTION: {step.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
