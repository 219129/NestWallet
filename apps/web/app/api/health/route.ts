import { NextResponse } from "next/server";

// 处理 GET /api/health
export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "web",
    time: Date.now(),
  });
}
