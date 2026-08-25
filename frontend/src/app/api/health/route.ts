import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    platform: "KAKSHA AI (Vercel Serverless Edge)",
    timestamp: new Date().toISOString(),
    demo_mode: true
  });
}
