import { NextResponse } from "next/server";

const mockIndices = [
  { id: "btc", name: "Bitcoin Index", symbol: "BTC", price: 68000 },
  { id: "eth", name: "Ethereum Index", symbol: "ETH", price: 3200 },
  { id: "sol", name: "Solana Index", symbol: "SOL", price: 140 },
];

let cache: any = null;
let cacheTimestamp: number = 0;
const CACHE_TTL = 60 * 1000; 

export async function GET() {
  const now = Date.now();

  if (cache && now - cacheTimestamp < CACHE_TTL) {
    return NextResponse.json({
      source: "cache",
      data: cache,
    });
  }

  cache = mockIndices;
  cacheTimestamp = now;

  return NextResponse.json({
    source: "fresh",
    data: mockIndices,
  });
}
