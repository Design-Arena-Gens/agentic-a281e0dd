import { NextRequest, NextResponse } from "next/server";
import { intakeSchema } from "@/lib/validation";
import { nanoid } from "nanoid";

// Naive in-memory rate limiter (per-instance)
const RATE_LIMIT = 8; // per 10 minutes per IP
const WINDOW_MS = 10 * 60 * 1000;
const rateMap = new Map<string, { count: number; start: number }>();

function getIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.ip ||
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  try {
    const ip = getIp(req);
    const now = Date.now();
    const e = rateMap.get(ip);
    if (!e || now - e.start > WINDOW_MS) {
      rateMap.set(ip, { count: 1, start: now });
    } else if (e.count >= RATE_LIMIT) {
      return new NextResponse("Rate limit", { status: 429 });
    } else {
      e.count += 1;
      rateMap.set(ip, e);
    }

    const json = await req.json().catch(() => null);
    if (!json) return new NextResponse("Bad request", { status: 400 });

    const parsed = intakeSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
    }

    // Honeypot check
    if (parsed.data.companyFax && parsed.data.companyFax.length > 0) {
      return new NextResponse("Detected automation", { status: 400 });
    }

    // Simulate acceptance pipeline
    const id = `AF-${nanoid(10).toUpperCase()}`;

    // No storage in this demo; in production, enqueue to durable queue

    return NextResponse.json({ id }, { status: 200, headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return new NextResponse("Server error", { status: 500 });
  }
}
