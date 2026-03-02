'use client';

import { CounterAdvantage, Hero } from '@/lib/types';

interface CounterDisplayProps {
    counters: CounterAdvantage[];
    allHeroes: Hero[];
    targetHero: Hero;
}

export default function CounterDisplay({ counters, allHeroes, targetHero }: CounterDisplayProps) {
    const richCounters = counters
        .map(c => ({
            ...c,
            hero: allHeroes.find(h => h.id === c.heroId)
        }))
        .filter(c => c.hero);

    // Best counters to pick (Highest Advantage)
    const bestVersus = [...richCounters].sort((a, b) => b.advantage - a.advantage).slice(0, 10);

    // Heroes the target is strongest against (Lowest Advantage / Highest Disadvantage)
    const worstVersus = [...richCounters].sort((a, b) => a.advantage - b.advantage).slice(0, 10);

    return (
        <div className="mt-12 w-full max-w-5xl space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <VersusTable
                title="Best Versus"
                subtitle="Top 10 Counter Picks"
                data={bestVersus}
                isBest={true}
                targetHero={targetHero}
            />

            <VersusTable
                title="Worst Versus"
                subtitle="Avoid picking these into"
                data={worstVersus}
                isBest={false}
                targetHero={targetHero}
            />
        </div>
    );
}

function VersusTable({ title, subtitle, data, isBest, targetHero }: {
    title: string;
    subtitle: string;
    data: any[];
    isBest: boolean;
    targetHero: Hero;
}) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-end justify-between border-b border-white/10 pb-4">
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase mb-1">{subtitle} {targetHero.displayName}</span>
                    <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
                        {title} <span className="text-slate-500 font-medium text-lg ml-2 tracking-widest uppercase italic">This Week</span>
                    </h2>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-accent transition-colors">
                    + More
                </button>
            </div>

            <div className="glass-panel overflow-hidden rounded-2xl">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/2 text-[10px] font-black uppercase tracking-widest text-slate-500">
                            <th className="px-6 py-4">Hero</th>
                            <th className="px-6 py-4">{isBest ? 'Advantage' : 'Disadvantage'}</th>
                            <th className="px-6 py-4">Win Rate</th>
                            <th className="px-6 py-4 text-right">Matches</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {data.map((item) => {
                            const advValue = Math.abs(item.advantage);
                            const winRate = item.winRate * 100;

                            return (
                                <tr key={item.heroId} className="group hover:bg-white/[0.03] transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="h-8 w-14 overflow-hidden rounded border border-white/10 shadow-lg">
                                                <img
                                                    src={`https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${item.hero.shortName}.png`}
                                                    className="h-full w-full object-cover group-hover:scale-110 transition-transform"
                                                    alt={item.hero.displayName}
                                                />
                                            </div>
                                            <span className="text-sm font-bold text-white uppercase italic tracking-tighter">
                                                {item.hero.displayName}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1.5 w-40">
                                            <span className="text-xs font-black text-white">{advValue.toFixed(2)}%</span>
                                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${isBest ? 'bg-accent shadow-[0_0_8px_rgba(34,211,238,0.5)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'}`}
                                                    style={{ width: `${Math.min(100, advValue * 8)}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1.5 w-40">
                                            <span className="text-xs font-black text-white">{winRate.toFixed(2)}%</span>
                                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                                                    style={{ width: `${winRate}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-xs font-bold text-slate-400 tabular-nums">
                                            {item.matchCount.toLocaleString()}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
