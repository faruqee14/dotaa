
export async function fetchOpenDotaHeroes() {
    const res = await fetch('https://api.opendota.com/api/heroStats');
    if (!res.ok) throw new Error('OpenDota Heroes Failed');
    const data = await res.json();
    return data.map((h: any) => ({
        id: h.id,
        name: h.name,
        displayName: h.localized_name,
        shortName: h.name.replace('npc_dota_hero_', ''),
        attributePrimary: h.primary_attr,
        attackType: h.attack_type,
        roles: h.roles,
        stats: {
            base_health: h.base_health,
            base_health_regen: h.base_health_regen,
            base_mana: h.base_mana,
            base_mana_regen: h.base_mana_regen,
            base_armor: h.base_armor,
            base_mr: h.base_mr,
            base_attack_min: h.base_attack_min,
            base_attack_max: h.base_attack_max,
            base_str: h.base_str,
            base_agi: h.base_agi,
            base_int: h.base_int,
            str_gain: h.str_gain,
            agi_gain: h.agi_gain,
            int_gain: h.int_gain,
            attack_range: h.attack_range,
            move_speed: h.move_speed,
            attack_rate: h.attack_rate,
            legs: h.legs
        }
    }));
}

export async function fetchOpenDotaCounters(heroId: number) {
    const res = await fetch(`https://api.opendota.com/api/heroes/${heroId}/matchups`);
    if (!res.ok) throw new Error('OpenDota Matchups Failed');
    const data = await res.json();

    // OpenDota returns: { hero_id, games_played, wins }
    // We calculate advantage as (wins / games_played) 
    // and filter for heroes with enough games to be statistically significant.
    return data
        .filter((m: any) => m.games_played > 10)
        .map((m: any) => {
            const winRate = m.wins / m.games_played;
            return {
                heroId: m.hero_id,
                winRate: winRate,
                matchCount: m.games_played,
                // Calculate a simple advantage score (winRate - 0.5) * 10 
                // to fit our existing UI's expectation of a percentage-like number
                advantage: (winRate - 0.5) * 100
            };
        })
        .sort((a: any, b: any) => b.winRate - a.winRate); // Sort by highest win rate vs target
}

export async function fetchOpenDotaBuild(heroId: number) {
    const [popRes, itemsRes, idsRes, heroAbilitiesRes, allAbilitiesRes, heroesRes] = await Promise.all([
        fetch(`https://api.opendota.com/api/heroes/${heroId}/itemPopularity`),
        fetch('https://api.opendota.com/api/constants/items'),
        fetch('https://api.opendota.com/api/constants/item_ids'),
        fetch('https://api.opendota.com/api/constants/hero_abilities'),
        fetch('https://api.opendota.com/api/constants/abilities'),
        fetch('https://api.opendota.com/api/heroes')
    ]);

    if (!popRes.ok || !itemsRes.ok || !idsRes.ok || !heroAbilitiesRes.ok || !allAbilitiesRes.ok || !heroesRes.ok)
        throw new Error('OpenDota Build Data Failed');

    const popularity = await popRes.json();
    const allItems = await itemsRes.json();
    const itemIds = await idsRes.json();
    const heroAbilities = await heroAbilitiesRes.json();
    const allAbilities = await allAbilitiesRes.json();
    const heroes = await heroesRes.json();

    const hero = heroes.find((h: any) => h.id === heroId);
    const heroInternalName = hero?.name || '';

    // Get abilities for this hero
    const abilityNames = heroAbilities[heroInternalName]?.abilities || [];
    const enrichedAbilities = abilityNames.map((name: string) => ({
        name,
        ...allAbilities[name]
    })).filter((a: any) => a.dname && !a.name.includes('empty'));

    // Function to map item IDs to display data
    const enrichItems = (itemMap: Record<string, number>, isStarting = false, timeOffset = 0) => {
        if (!itemMap) return [];
        return Object.entries(itemMap)
            .sort((a, b) => b[1] - a[1]) // Sort by frequency
            .slice(0, 10)
            .map(([id]) => {
                const itemName = itemIds[id];
                const item = allItems[itemName];

                let shortName = itemName || '';
                if (item?.img) {
                    const filename = item.img.split('/').pop()?.split('?')[0] || '';
                    shortName = filename.replace('_lg.png', '').replace('.png', '');
                }

                return {
                    itemId: parseInt(id),
                    displayName: item?.dname || itemName || 'Unknown',
                    shortName: shortName,
                    isStartingItem: isStarting,
                    purchaseTime: isStarting ? 0 : timeOffset,
                    cost: item?.cost || 0
                };
            })
            .filter(i => i.displayName !== 'Unknown' && i.shortName);
    };

    // Refined groupings
    const starting = enrichItems(popularity.start_game_items, true);
    const earlyMid = enrichItems(popularity.early_game_items, false, 600);
    const late = enrichItems(popularity.mid_game_items, false, 1800)
        .concat(enrichItems(popularity.late_game_items, false, 2400))
        .filter((item, index, self) => index === self.findIndex((t) => t.itemId === item.itemId))
        .sort((a, b) => b.cost - a.cost);

    return {
        items: [...starting, ...earlyMid, ...late],
        abilities: enrichedAbilities,
        suggestedSequence: [1, 2, 1, 3, 1, 4, 1, 2, 2, 2, 5, 4, 3, 3, 5, 4, 6]
    };
}
