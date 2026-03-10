import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email(),
  businessType: z.string().min(1),
  agentInterest: z.string().min(1),
  message: z.string().optional(),
});

function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      // Dev fallback — no credentials configured yet
      console.log("📬 New lead (email not configured):", data);
      return NextResponse.json({
        success: true,
        message: "We'll contact you within 2 hours!",
      });
    }

    const transporter = createTransporter();

    // ── 1. Owner notification ─────────────────────────────────────────
    await transporter.sendMail({
      from: `"AgentWala Leads" <${emailUser}>`,
      to: "agentwala1@gmail.com",
      subject: `🔥 New Lead — ${data.name} interested in ${data.agentInterest}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 24px; border-radius: 16px;">
          <h2 style="color: #4f46e5; margin-bottom: 4px;">🔥 New Lead from AgentWala Website</h2>
          <p style="color: #64748b; margin-bottom: 24px; font-size: 14px;">Reply to this lead ASAP!</p>
          <table style="width: 100%; border-collapse: collapse;">
            ${[
              ["Name", data.name],
              ["Phone", data.phone],
              ["Email", data.email],
              ["Business Type", data.businessType],
              ["Agent Interest", data.agentInterest],
              ["Message", data.message || "—"],
            ]
              .map(
                ([label, value]) => `
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 10px 12px; font-weight: bold; color: #475569; font-size: 14px; white-space: nowrap;">${label}</td>
                <td style="padding: 10px 12px; color: #0f172a; font-size: 14px;">${value}</td>
              </tr>
            `
              )
              .join("")}
          </table>
          <div style="margin-top: 24px; text-align: center;">
            <a href="https://wa.me/91${data.phone}"
               style="display: inline-block; background: #25d366; color: white; font-weight: bold; padding: 12px 28px; border-radius: 100px; text-decoration: none; font-size: 15px;">
              📱 WhatsApp This Lead Now
            </a>
          </div>
          <p style="text-align: center; color: #94a3b8; font-size: 13px; margin-top: 20px;">
            Team AgentWala · +91 63616 64210 · agentwala1@gmail.com
          </p>
        </div>
      `,
    });

    // ── 2. Auto-reply to lead ─────────────────────────────────────────
    await transporter.sendMail({
      from: `"AgentWala" <${emailUser}>`,
      to: data.email,
      subject: "Thanks for reaching out to AgentWala! 🤖",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 32px; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #4f46e5; font-size: 28px; margin-bottom: 8px;">AgentWala 🤖</h1>
            <p style="color: #64748b;">AI Agents for Indian Businesses</p>
          </div>
          <div style="background: white; border-radius: 12px; padding: 28px; border: 1px solid #e2e8f0;">
            <h2 style="color: #0f172a; font-size: 20px; margin-bottom: 16px;">Hi ${data.name}! 👋</h2>
            <p style="color: #475569; line-height: 1.7; margin-bottom: 16px;">
              Thanks for your interest in AgentWala! We've received your message and will contact you
              <strong style="color: #4f46e5;">within 2 hours on WhatsApp</strong>.
            </p>
            <p style="color: #475569; line-height: 1.7; margin-bottom: 24px;">
              In the meantime, feel free to WhatsApp us directly — our team is ready to chat!
            </p>
            <div style="text-align: center;">
              <a href="https://wa.me/916361664210?text=Hi%20AgentWala!%20I%20just%20filled%20the%20contact%20form."
                 style="display: inline-block; background: #25d366; color: white; font-weight: bold; padding: 14px 32px; border-radius: 100px; text-decoration: none; font-size: 15px;">
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
          <p style="text-align: center; color: #94a3b8; font-size: 13px; margin-top: 20px;">
            Team AgentWala · +91 63616 64210 · agentwala1@gmail.com
          </p>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "We'll contact you within 2 hours!",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Invalid form data" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
