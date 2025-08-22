import { NextRequest, NextResponse } from 'next/server';
import { explainNode } from '@/lib/server/explain';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const text = explainNode(body?.node ?? {});
  return NextResponse.json({ explanation: text });
}