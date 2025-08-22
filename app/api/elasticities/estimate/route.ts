import { NextRequest, NextResponse } from 'next/server';
import { propagateElasticity } from '@/lib/server/elasticities';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const out = propagateElasticity(body);
  return NextResponse.json(out);
}