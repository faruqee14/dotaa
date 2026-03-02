import { NextResponse } from 'next/server';
import { fetchOpenDotaHeroes } from '@/lib/opendota';

export async function GET() {
    try {
        const heroes = await fetchOpenDotaHeroes();
        return NextResponse.json(heroes);
    } catch (error: any) {
        const msg = error.message || String(error);
        console.error('API Error in /api/heroes:', msg);
        return NextResponse.json({ error: msg }, { status: 500 });
    }
}
