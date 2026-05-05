import { Router } from "express";
import nodemailer from "nodemailer";
import { z } from "zod";

const router = Router();

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(10),
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

router.post("/contact", async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid form data", details: parsed.error.flatten() });
    return;
  }

  const { name, email, subject, message } = parsed.data;

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; padding: 24px; background: #0a0a0a; color: #f5f5f5; border: 1px solid #1e1e1e;">
          <h2 style="color: #ff6600; margin: 0 0 24px; letter-spacing: -1px;">NEW MESSAGE — PORTFOLIO</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #888; width: 80px;">FROM</td><td style="padding: 8px 0;">${name}</td></tr>
            <tr><td style="padding: 8px 0; color: #888;">EMAIL</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #ff6600;">${email}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #888;">SUBJECT</td><td style="padding: 8px 0;">${subject}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #1e1e1e; margin: 24px 0;" />
          <p style="color: #888; margin: 0 0 8px;">MESSAGE</p>
          <p style="white-space: pre-wrap; line-height: 1.7; margin: 0;">${message}</p>
        </div>
      `,
    });

    req.log.info({ from: email }, "Contact form email sent");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to send contact email");
    res.status(500).json({ error: "Failed to send message. Please try again." });
  }
});

export default router;
