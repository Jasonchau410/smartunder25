import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: unknown;
      printableId?: unknown;
    };

    const rawEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const printableId =
      typeof body.printableId === "string" ? body.printableId.slice(0, 64) : "all";

    if (!rawEmail || rawEmail.length > 120 || !EMAIL_RE.test(rawEmail)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const leadPayload = {
      event: "SMARTUNDER25_PRINTABLE_UNLOCK",
      email: rawEmail,
      printableId,
      source: "smartunder25.com/printables",
      timestamp: new Date().toISOString(),
    };

    // Structured log visible in Vercel Dashboard Runtime Logs
    console.log(JSON.stringify(leadPayload));

    // Optional forwarding to Formspree / MailerLite / Google Sheets / Zapier webhook
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(leadPayload),
          signal: controller.signal,
        });
      } catch (err) {
        console.warn("Lead webhook forward failed:", err);
      } finally {
        clearTimeout(timer);
      }
    }

    return NextResponse.json({
      ok: true,
      unlocked: true,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process request. Please try again." },
      { status: 400 }
    );
  }
}
