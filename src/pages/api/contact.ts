import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import { LRUCache } from "lru-cache";

import { profile } from "@/data/home";

type Data = { message: string; success: boolean };

// shortcut: per-instance memory, so the limit resets on cold starts; use a shared store (e.g. Upstash) if spam gets through.
const rateLimit = new LRUCache<string, number>({ max: 500, ttl: 1000 * 60 * 60 });

const field = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed.", success: false });
  }

  const forwarded = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0].trim() || req.socket.remoteAddress || "unknown";
  const used = rateLimit.get(ip) ?? 0;
  if (used >= 10) {
    return res.status(429).json({ message: "Too many messages. Please try again in an hour.", success: false });
  }
  rateLimit.set(ip, used + 1);

  const name = field(req.body?.name, 100);
  const email = field(req.body?.email, 200);
  const phone = field(req.body?.phone, 30);
  const company = field(req.body?.company, 200);
  const subject = field(req.body?.subject, 200);
  const message = field(req.body?.message, 5000);

  if (!name) return res.status(400).json({ message: "Please provide your name.", success: false });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Please provide a valid email address.", success: false });
  }
  if (phone && !/^\+?[\d\s().-]{7,20}$/.test(phone)) {
    return res.status(400).json({ message: "Please enter a valid phone number, or leave it blank.", success: false });
  }
  if (!subject) return res.status(400).json({ message: "Please provide a subject.", success: false });
  if (!message) return res.status(400).json({ message: "Please enter your message.", success: false });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP_HOST, SMTP_USER or SMTP_PASS is not set.");
    return res.status(500).json({ message: `Couldn't send the message. Please email ${profile.email} instead.`, success: false });
  }

  try {
    const port = Number(SMTP_PORT) || 587;
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    // Plain text, so nothing the visitor types can inject HTML into the email.
    await transporter.sendMail({
      from: `"${name.replace(/"/g, "")} (Portfolio)" <${FROM_EMAIL || SMTP_USER}>`,
      replyTo: email,
      to: profile.email,
      subject: `Portfolio Contact: ${subject}`,
      text: [
        `From: ${name} <${email}>`,
        `Mobile: ${phone || "not given"}`,
        `Company: ${company || "not given"}`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
    });

    return res.status(200).json({ message: "Thanks for reaching out. I'll reply soon.", success: true });
  } catch (error) {
    console.error("Contact form: sending failed:", error);
    return res.status(500).json({ message: `Couldn't send the message. Please email ${profile.email} instead.`, success: false });
  }
}
