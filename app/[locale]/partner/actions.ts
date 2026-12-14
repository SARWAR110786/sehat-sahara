"use server";
import { headers } from "next/headers";
import { z } from "zod";
import nodemailer from "nodemailer";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export type ContactState = { status: "idle" | "ok" | "error"; message: string; fields?: Record<string, string> };

const Schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  org: z.string().trim().max(160).optional().default(""),
  interest: z.enum(["funding", "health", "research", "volunteer", "other"]),
  message: z.string().trim().min(10, "Please write a little more (at least 10 characters).").max(4000),
});

const clean = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 200);

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real people never see or fill this field
  if (String(form.get("website") ?? "").length > 0) return { status: "ok", message: "Thank you. Your message has been sent." };

  const h = await headers();
  const rl = rateLimit(`contact:${clientIp(h)}`, 4, 10 * 60_000);
  if (!rl.ok) return { status: "error", message: `Too many messages from this connection. Please try again in ${Math.ceil(rl.retryAfter / 60)} minutes.` };

  const parsed = Schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0])] ??= i.message;
    return { status: "error", message: "Please check the highlighted fields.", fields };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    // Never pretend: if email isn't connected, say so.
    return { status: "error", message: "Our contact inbox isn't connected yet, so this message was not sent. Please try again soon." };
  }

  const d = parsed.data;
  try {
    const port = Number(SMTP_PORT || 465);
    const tx = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await tx.sendMail({
      from: `"Sehat Sahara website" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: `"${clean(d.name)}" <${d.email}>`,
      subject: `Website enquiry (${d.interest}) from ${clean(d.name)}`,
      text: `Name: ${d.name}\nEmail: ${d.email}\nOrganisation: ${d.org || "-"}\nInterest: ${d.interest}\n\n${d.message}`,
    });
    return { status: "ok", message: "Thank you. Your message has been sent and we will reply by email." };
  } catch (e) {
    console.error("contact send failed", e instanceof Error ? e.message : e);
    return { status: "error", message: "Sorry, your message could not be sent right now. Please try again later." };
  }
}
