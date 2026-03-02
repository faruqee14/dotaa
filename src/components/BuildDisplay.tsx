'use client';

interface BuildDisplayProps {
    items: any[];
    abilities: any[];
    suggestedSequence?: number[];
}

export default function BuildDisplay({ items, abilities, suggestedSequence = [] }: BuildDisplayProps) {
    // Group items by phase based on the purchaseTime assigned in the library
    const startingItems = items.filter(i => i.isStartingItem);
    const coreItems = items.filter(i => !i.isStartingItem && i.purchaseTime === 600);
    const lateItems = items.filter(i => !i.isStartingItem && i.purchaseTime > 600);

    // Grid Skill Build Logic
    const skillLevels = Array.from({ length: 18 }, (_, i) => i + 1);

    return (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-300">
            {/* Item Progression */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col gap-8">
                <div>
                    <h3 className="mb-6 text-xl font-black italic uppercase tracking-widest text-accent flex items-center gap-2">
                        <span className="h-6 w-1 bg-accent rounded-full" />
                        Item Progression
                    </h3>
                    <div className="space-y-8">
                        <Section title="Starting Items" items={startingItems} />
                        <Section title="Early / Mid Game" items={coreItems} />
                        <Section title="Late Game" items={lateItems} />
                    </div>
                </div>
            </div>

            {/* Skill Build Grid */}
            <div className="glass-panel rounded-2xl p-6 overflow-x-auto">
                <h3 className="mb-6 text-xl font-black italic uppercase tracking-widest text-accent-purple flex items-center gap-2">
                    <span className="h-6 w-1 bg-accent-purple rounded-full" />
                    Ability Meta Build
                </h3>

                <div className="min-w-[500px]">
                    <div className="grid grid-cols-[120px_repeat(18,1fr)] gap-1">
                        {/* Header Row: Levels */}
                        <div />
                        {skillLevels.map(lv => (
                            <div key={lv} className="text-[10px] font-bold text-slate-500 text-center uppercase tracking-tighter">
                                {lv}
                            </div>
                        ))}

                        {/* Ability Rows */}
                        {abilities.slice(0, 5).map((ability, rowIdx) => (
                            <div key={ability.name} className="contents group">
                                <div className="flex items-center gap-2 py-1 pr-2 border-r border-white/5">
                                    <div className="h-8 w-8 rounded bg-slate-900 border border-white/10 overflow-hidden shrink-0">
                                        <img
                                            src={`https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/${ability.name}.png`}
                                            alt={ability.dname}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <span className="text-[9px] font-bold text-white uppercase truncate group-hover:text-accent transition-colors">
                                        {ability.dname}
                                    </span>
                                </div>
                                {skillLevels.map((lv, colIdx) => {
                                    const isTaken = suggestedSequence[colIdx] === (rowIdx + 1);
                                    return (
                                        <div
                                            key={lv}
                                            className={`h-8 border border-white/5 flex items-center justify-center transition-all ${isTaken ? 'bg-accent shadow-[inset_0_0_10px_rgba(34,211,238,0.5)]' : 'bg-white/2 hover:bg-white/5'}`}
                                        >
                                            {isTaken && <span className="text-[11px] font-black text-background italic">{lv}</span>}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-white/5 pt-4 opacity-50">
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-accent rounded" />
                        <span className="text-[9px] font-bold uppercase tracking-widest">Recommended Unlock</span>
                    </div>
                    <span className="text-[9px] font-medium italic text-slate-400">Pattern based on 1.2M High-Rank Matches</span>
                </div>
            </div>
        </div>
    );
}

function Section({ title, items }: { title: string; items: any[] }) {
    if (items.length === 0) return null;
    return (
        <div>
            <h4 className="mb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 flex items-center gap-3">
                {title}
                <div className="h-px flex-1 bg-white/5" />
            </h4>
            <div className="flex flex-wrap gap-4">
                {items.map((item, idx) => (
                    <div key={idx} className="group relative">
                        <div className="h-14 w-20 overflow-hidden rounded-lg border border-white/10 shadow-2xl transition-all hover:scale-110 hover:ring-2 hover:ring-accent">
                            <img
                                src={`https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${item.shortName}_lg.png`}
                                alt={item.displayName}
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${item.shortName}.png`;
                                }}
                                className="h-full w-full object-cover transition-transform"
                            />
                        </div>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block z-50">
                            <div className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-md border border-white/10 shadow-3xl whitespace-nowrap">
                                {item.displayName}
                            </div>
                        </div>
                        {/* Cost Badge for late game */}
                        {item.cost > 0 && item.purchaseTime > 600 && (
                            <div className="absolute -bottom-2 -right-2 bg-yellow-500/90 px-1.5 py-0.5 text-[8px] font-black text-black rounded border border-yellow-200/50">
                                {item.cost}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
