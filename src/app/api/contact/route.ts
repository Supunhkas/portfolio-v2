import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";
import { getResendClient } from "@/lib/resend";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission." },
      { status: 400 }
    );
  }

  const { name, email, message, company } = parsed.data;

  // Honeypot: bots that fill this hidden field get a fake success, no email sent.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const resend = getResendClient();
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!resend || !toEmail) {
    return NextResponse.json(
      { ok: false, error: "Email service is not configured yet. Please reach out directly via email." },
      { status: 503 }
    );
  }

  try {
    await resend.emails.send({
      from: `Portfolio Contact <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to send message." }, { status: 500 });
  }
}
