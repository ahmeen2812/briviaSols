import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONTACT } from "@/config/siteContact";

const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  email: z.string().trim().email("Valid email address is required.").max(160),
  projectType: z.string().trim().min(2, "Project type is required.").max(120),
  message: z.string().trim().min(5, "Message details are required.").max(4000),
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = inquirySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid inquiry data." },
        { status: 400 }
      );
    }

    const { fullName, email, projectType, message } = parsed.data;
    const recipientEmail = SITE_CONTACT.channels.email;
    const subject = `New Project Inquiry (${projectType}) — ${fullName}`;

    // Option 1: Direct delivery via Resend REST API (if real RESEND_API_KEY is configured)
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey && resendKey !== "re_123456789") {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL?.trim() ||
            "Brivya Inquiries <onboarding@resend.dev>",
          to: [recipientEmail],
          reply_to: email,
          subject,
          html: `
            <div style="font-family: sans-serif; color: #06162C; line-height: 1.6;">
              <h2 style="margin-bottom: 12px;">New Project Inquiry — Brivya Solutions</h2>
              <p><strong>Client Name:</strong> ${escapeHtml(fullName)}</p>
              <p><strong>Client Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Project Category:</strong> ${escapeHtml(projectType)}</p>
              <hr style="border: 0; border-top: 1px solid #DCE5F2; margin: 16px 0;" />
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          delivered: true,
          provider: "resend",
          to: recipientEmail,
        });
      }
    }

    // Option 2: Direct delivery via Formspree endpoint
    const formspreeUrl = SITE_CONTACT.channels.formspreeEndpoint;
    if (formspreeUrl) {
      const fsRes = await fetch(formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email,
          projectType,
          _subject: subject,
          message,
        }),
      });

      if (fsRes.ok) {
        return NextResponse.json({
          delivered: true,
          provider: "formspree",
          to: recipientEmail,
        });
      }
    }

    // Option 3: Validated handoff so visitor can launch pre-filled mailto to company email immediately
    return NextResponse.json({
      delivered: false,
      provider: "mailto-handoff",
      to: recipientEmail,
      mailtoUrl: `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(
        `Name: ${fullName}\nEmail: ${email}\nProject Type: ${projectType}\n\n${message}`
      )}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process project inquiry right now." },
      { status: 500 }
    );
  }
}
