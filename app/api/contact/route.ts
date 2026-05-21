import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let body: { name?: string; email?: string; message?: string; subject?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json(
      { ok: false, error: "Name, email and message are required." },
      { status: 400 }
    );
  }

  // In production, forward to Resend / Postmark / inbox.
  // For the landing build, just acknowledge.
  console.log("[contact]", { ...body, ts: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}
