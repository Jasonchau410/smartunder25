import { NextResponse } from "next/server";

/**
 * Newsletter signup API for SmartUnder25.com
 * Ready to connect to Beehiiv / Kit (ConvertKit) / Resend / Google Sheets.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; locale?: string };
    const email = body.email?.trim().toLowerCase() ?? "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Invalid email address." },
        { status: 400 }
      );
    }

    console.info(
      `[SmartUnder25 Subscribe] locale=${body.locale ?? "en"} email=${email}`
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process request." },
      { status: 500 }
    );
  }
}
