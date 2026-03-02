import { NextResponse } from 'next/server';
import { fetchOpenDotaCounters } from '@/lib/opendota';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ heroId: string }> }
) {
    const { heroId: rawHeroId } = await params;
    const heroId = parseInt(rawHeroId);

    if (isNaN(heroId)) {
        return NextResponse.json({ error: 'Invalid Hero ID' }, { status: 400 });
    }

    try {
        const counters = await fetchOpenDotaCounters(heroId);
        return NextResponse.json(counters || []);
    } catch (error: any) {
        console.error('API Error in /api/counters:', error.message);
        return NextResponse.json({ error: 'Failed to access OpenDota data' }, { status: 500 });
    }
}
