import { Hero } from '@/lib/types';

interface HeroHeaderProps {
    hero: Hero;
}

export default function HeroHeader({ hero }: HeroHeaderProps) {
    if (!hero) return null;

    const stats = hero.stats;
    const primaryAttr = hero.attributePrimary;

    if (!stats) return null;

    const getAttrColor = (attr: string) => {
        switch (attr) {
            case 'str': return 'text-red-500';
            case 'agi': return 'text-green-500';
            case 'int': return 'text-blue-500';
            case 'all': return 'text-yellow-500';
            default: return 'text-slate-400';
        }
    };

    return (
        <div className="w-full max-w-5xl mt-8 animate-in fade-in slide-in-from-top-4 duration-1000">
            {/* Main Header Card */}
            <div className="glass-panel relative overflow-hidden rounded-3xl p-8 border border-white/10 shadow-3xl bg-gradient-to-br from-slate-900/80 to-slate-950/90">
                <div className="flex flex-col md:flex-row gap-10 items-start md:items-center">
                    {/* Hero Portrait */}
                    <div className="relative shrink-0">
                        <div className="h-32 w-52 overflow-hidden rounded-2xl border-2 border-white/20 shadow-2xl relative z-10">
                            <img
                                src={`https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${hero.shortName}.png`}
                                alt={hero.displayName}
                                className="h-full w-full object-cover scale-105"
                            />
                        </div>
                        <div className={`absolute -inset-4 blur-2xl opacity-20 z-0 ${getAttrColor(primaryAttr).replace('text-', 'bg-')}`} />
                    </div>

                    {/* Basic Info */}
                    <div className="flex-1 space-y-4">
                        <div>
                            <h1 className="text-6xl font-black italic uppercase tracking-tighter text-white drop-shadow-lg">
                                {hero.displayName}
                            </h1>
                            <div className="mt-2 flex flex-wrap gap-2 items-center">
                                <span className="text-xs font-black uppercase tracking-widest text-accent shrink-0">
                                    {hero.attackType}
                                </span>
                                <span className="text-slate-600 font-bold">•</span>
                                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">
                                    {hero.roles?.join(', ')}
                                </span>
                            </div>
                        </div>

                        {/* Top Stats Bar */}
                        <div className="flex flex-wrap gap-6 pt-2">
                            <StatBadge icon="🔴" value={stats.base_str} gain={stats.str_gain} active={primaryAttr === 'str'} />
                            <StatBadge icon="🟢" value={stats.base_agi} gain={stats.agi_gain} active={primaryAttr === 'agi'} />
                            <StatBadge icon="🔵" value={stats.base_int} gain={stats.int_gain} active={primaryAttr === 'int'} />
                        </div>
                    </div>
                </div>

                {/* Bottom Stats Grid */}
                <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-12 border-t border-white/5 pt-8">
                    <DetailedStat label="Base Attack" value={`${stats.base_attack_min + (hero.base_attack_range || 0)} - ${stats.base_attack_max + (hero.base_attack_range || 0)}`} />
                    <DetailedStat label="Attack Range" value={stats.attack_range} />
                    <DetailedStat label="Attack Speed" value={(100 / stats.attack_rate).toFixed(0)} />
                    <DetailedStat label="Movement Speed" value={stats.move_speed} />

                    <DetailedStat label="Health" value={stats.base_health + (stats.base_str * 22)} subValue={`+${(stats.base_health_regen + (stats.base_str * 0.1)).toFixed(2)}`} />
                    <DetailedStat label="Mana" value={stats.base_mana + (stats.base_int * 12)} subValue={`+${(stats.base_mana_regen + (stats.base_int * 0.05)).toFixed(2)}`} />
                    <DetailedStat label="Base Armor" value={(stats.base_armor + (stats.base_agi * 0.167)).toFixed(1)} />
                    <DetailedStat label="Magic Res" value={`${stats.base_mr}%`} />
                </div>
            </div>
        </div>
    );
}

function StatBadge({ icon, value, gain, active }: { icon: string, value: number, gain: number, active: boolean }) {
    return (
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${active ? 'bg-white/10 border-white/20 shadow-lg scale-105' : 'bg-white/5 border-white/5 opacity-60'}`}>
            <span className="text-xs">{icon}</span>
            <span className="text-sm font-black text-white">{value}</span>
            <span className="text-[10px] font-bold text-slate-500">+{gain}</span>
        </div>
    );
}

function DetailedStat({ label, value, subValue }: { label: string, value: any, subValue?: string }) {
    return (
        <div className="flex justify-between items-center group">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-400 transition-colors">
                {label}:
            </span>
            <div className="text-right">
                <span className="text-sm font-bold text-slate-200">{value}</span>
                {subValue && <span className="ml-2 text-[10px] font-bold text-accent shrink-0">{subValue}</span>}
            </div>
        </div>
    );
}
