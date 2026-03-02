'use client';

import { useState, useEffect } from "react";
import HeroSearch from "@/components/HeroSearch";
import CounterDisplay from "@/components/CounterDisplay";
import BuildDisplay from "@/components/BuildDisplay";
import HeroHeader from "@/components/HeroHeader";
import { Hero, CounterAdvantage } from "@/lib/types";

export default function Home() {
  const [allHeroes, setAllHeroes] = useState<Hero[]>([]);
  const [selectedHero, setSelectedHero] = useState<Hero | null>(null);
  const [counters, setCounters] = useState<CounterAdvantage[]>([]);
  const [build, setBuild] = useState<{ items: any[], abilities: any[], suggestedSequence?: number[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/heroes')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAllHeroes(data);
        }
      })
      .catch(err => {
        console.error('Hero Load Error:', err);
        setError('Failed to load hero list');
      });
  }, []);

  const handleHeroSelect = async (hero: Hero) => {
    setSelectedHero(hero);
    setLoading(true);
    setError(null);
    setCounters([]);
    setBuild(null);

    try {
      const [counterRes, buildRes] = await Promise.all([
        fetch(`/api/counters/${hero.id}`),
        fetch(`/api/builds/${hero.id}`)
      ]);

      const counterData = await counterRes.json();
      const buildData = await buildRes.json();

      if (counterData.error) throw new Error(counterData.error);
      if (buildData.error) throw new Error(buildData.error);

      if (Array.isArray(counterData)) setCounters(counterData);
      if (buildData) setBuild(buildData);

      if (Array.isArray(counterData) && counterData.length === 0) {
        setError('No counter data available for this hero yet.');
      }

    } catch (err: any) {
      console.error('Data Load Error:', err);
      setError(err.message || 'Failed to analyze hero data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={`relative flex min-h-screen flex-col items-center overflow-hidden px-4 py-20 transition-all duration-1000 ${selectedHero ? 'justify-start' : 'justify-center'}`}>
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />

      <div className={`z-10 w-full max-w-4xl text-center transition-all duration-700 ${selectedHero ? 'scale-75 mb-0' : 'scale-100 mb-12'}`}>
        <h1 className="mb-2 text-6xl font-black tracking-tighter uppercase sm:text-8xl italic">
          <span className="text-white">Dota</span>
          <span className="text-accent neon-glow">Blast</span>
        </h1>
        {!selectedHero && (
          <p className="mb-12 text-lg font-medium tracking-widest text-slate-400 uppercase animate-in fade-in slide-in-from-top-4 duration-1000">
            Competitive Counter Pick & Meta Suggestions
          </p>
        )}
      </div>

      <HeroSearch onSelect={handleHeroSelect} />

      {error && (
        <div className="mt-8 rounded-xl border border-red-500/50 bg-red-500/10 px-6 py-4 text-sm font-bold text-red-400 animate-in fade-in slide-in-from-top-2">
          {error}
        </div>
      )}

      {loading && (
        <div className="mt-20 flex flex-col items-center gap-4 animate-in fade-in duration-300">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-accent border-t-transparent shadow-[0_0_15px_rgba(34,211,238,0.3)]" />
          <span className="text-xs font-black uppercase tracking-widest text-accent animate-pulse">Analyzing Meta Data...</span>
        </div>
      )}

      {selectedHero && !loading && (
        <div className="w-full flex flex-col items-center">
          <HeroHeader hero={selectedHero} />

          <div className="w-full max-w-4xl space-y-12">
            {counters.length > 0 && (
              <CounterDisplay
                counters={counters}
                allHeroes={allHeroes}
                targetHero={selectedHero}
              />
            )}

            {build && (
              <BuildDisplay
                items={build.items}
                abilities={build.abilities}
                suggestedSequence={build.suggestedSequence}
              />
            )}
          </div>
        </div>
      )}

      {!selectedHero && (
        <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-50 transition-opacity hover:opacity-100">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Powered By</span>
            <div className="flex gap-4 font-black">
              <span className="text-white tracking-tighter">STRATZ</span>
              <span className="text-white tracking-tighter opacity-50">Firebase</span>
            </div>
          </div>
        </div>
      )}

      {/* Hero Accent (Abstract) */}
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
      <div className={`absolute top-1/4 -left-24 h-96 w-96 rounded-full transition-colors duration-1000 ${selectedHero ? 'bg-accent/10' : 'bg-cyan-500/10'} blur-[120px]`} />
    </main>
  );
}
