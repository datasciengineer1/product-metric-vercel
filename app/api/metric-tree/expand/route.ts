import { NextRequest, NextResponse } from 'next/server';
import { expandTree } from '@/lib/server/expand';

export async function POST(req: NextRequest) {
  const body = await req.json();
  return NextResponse.json(expandTree(body ?? {}));
}