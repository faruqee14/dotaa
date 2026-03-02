export interface Hero {
    id: number;
    name: string;
    displayName: string;
    shortName: string;
    attributePrimary: string;
    attackType?: string;
    roles?: string[];
    base_attack_range?: number;
    stats?: {
        base_health: number;
        base_health_regen: number;
        base_mana: number;
        base_mana_regen: number;
        base_armor: number;
        base_mr: number;
        base_attack_min: number;
        base_attack_max: number;
        base_str: number;
        base_agi: number;
        base_int: number;
        str_gain: number;
        agi_gain: number;
        int_gain: number;
        attack_range: number;
        move_speed: number;
        attack_rate: number;
        legs: number;
    };
}

export interface CounterAdvantage {
    heroId: number;
    winRate: number;
    matchCount: number;
    advantage: number;
}
