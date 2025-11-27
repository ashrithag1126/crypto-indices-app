import { NextResponse } from "next/server";

function generateHistory() {
  const arr: any[] = [];
  for (let i = 0; i < 30; i++) {
    arr.push({
      day: i + 1,
      value: Math.floor(Math.random() * 1000) + 100,
    });
  }
  return arr;
}

let historyCache: Record<string, any> = {};
let historyCacheTimestamp: Record<string, number> = {};

const CACHE_TTL = 60 * 1000;

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const now = Date.now();

  if (
    historyCache[id] &&
    now - historyCacheTimestamp[id] < CACHE_TTL
  ) {
    return NextResponse.json({
      source: "cache",
      data: historyCache[id],
    });
  }

  const freshData = {
    id,
    history: generateHistory(),
  };

  historyCache[id] = freshData;
  historyCacheTimestamp[id] = now;

  return NextResponse.json({
    source: "fresh",
    data: freshData,
  });
}
