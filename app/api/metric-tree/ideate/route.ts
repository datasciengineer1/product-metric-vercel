import { NextRequest, NextResponse } from 'next/server';
import { ideateMetrics } from '@/lib/server/ideate';

export async function POST(req: NextRequest) {
  const body = await req.json();
  return NextResponse.json(ideateMetrics(body ?? {}));
}