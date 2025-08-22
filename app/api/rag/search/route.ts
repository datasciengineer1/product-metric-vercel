import { NextRequest, NextResponse } from 'next/server';
import { searchRAG } from '@/lib/server/rag';

export async function POST(req: NextRequest) {
  const { query, k } = await req.json();
  const results = searchRAG(String(query ?? ''), Number(k ?? 5));
  return NextResponse.json({ results });
}