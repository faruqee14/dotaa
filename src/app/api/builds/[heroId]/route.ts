import { NextResponse } from 'next/server';
import { fetchOpenDotaBuild } from '@/lib/opendota';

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
        const build = await fetchOpenDotaBuild(heroId);
        return NextResponse.json(build);
    } catch (error: any) {
        console.error('API Error in /api/builds:', error.message);
        return NextResponse.json({ error: 'Failed to access OpenDota build data' }, { status: 500 });
    }
}
