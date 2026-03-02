'use client';

import { useState, useEffect } from 'react';
import { Hero } from '@/lib/types';

interface HeroSearchProps {
    onSelect: (hero: Hero) => void;
}

export default function HeroSearch({ onSelect }: HeroSearchProps) {
    const [query, setQuery] = useState('');
    const [heroes, setHeroes] = useState<Hero[]>([]);
    const [filtered, setFiltered] = useState<Hero[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        // Fetch heroes list on mount
        const loadHeroes = async () => {
            try {
                const res = await fetch('/api/heroes');
                const data = await res.json();
                if (Array.isArray(data)) {
                    setHeroes(data);
                } else {
                    console.error('Invalid heroes data:', data);
                }
            } catch (err) {
                console.error('Failed to load heroes:', err);
            }
        };
        loadHeroes();
    }, []);

    useEffect(() => {
        if (query.length > 1) {
            const results = heroes.filter(h =>
                h.displayName.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5);
            setFiltered(results);
            setShowDropdown(true);
        } else {
            setShowDropdown(false);
        }
    }, [query, heroes]);

    return (
        <div className="relative w-full max-w-2xl mx-auto">
            <div className="glass-panel flex items-center gap-4 rounded-2xl p-2 transition-all hover:ring-2 hover:ring-accent/50 focus-within:ring-2 focus-within:ring-accent">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query.length > 1 && setShowDropdown(true)}
                    placeholder="Search Hero (e.g. Anti-Mage)..."
                    className="w-full bg-transparent px-6 py-4 text-xl font-medium outline-none placeholder:text-slate-500"
                />
                <button
                    onClick={() => {
                        if (filtered.length > 0) {
                            onSelect(filtered[0]);
                            setQuery('');
                            setShowDropdown(false);
                        }
                    }}
                    className="rounded-xl bg-accent px-8 py-4 text-sm font-black uppercase tracking-widest text-background transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                    disabled={!query || filtered.length === 0}
                >
                    Analyze
                </button>
            </div>

            {showDropdown && filtered.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 z-50 glass-panel overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                    {filtered.map(hero => (
                        <div
                            key={hero.id}
                            onMouseDown={() => {
                                onSelect(hero);
                                setQuery('');
                                setShowDropdown(false);
                            }}
                            className="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-accent/10 hover:text-accent transition-colors border-b border-white/5 last:border-0"
                        >
                            <img
                                src={`https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${hero.shortName}.png`}
                                alt={hero.displayName}
                                className="w-12 h-7 rounded object-cover shadow-lg"
                            />
                            <span className="text-lg font-bold italic uppercase">{hero.displayName}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
