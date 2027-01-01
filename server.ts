import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const PROGRAM_LABELS: Record<string, string> = {
  'statistics-grad-pg': 'Statistics (Graduation & Post Graduation) — 12 weeks',
  'data-science': 'Data Science (Online 1:1) — 12 weeks',
  'ai-ml': 'Artificial Intelligence (Online 1:1) — 12 weeks',
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress ?? 'unknown';
}

function createTransporter() {
  const user = process.env.SMTP_USER?.trim();
  const rawPass = process.env.SMTP_PASS?.trim();
  if (!user || !rawPass) {
    return null;
  }

  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const pass = host.toLowerCase().includes('gmail.com')
    ? rawPass.replace(/\s+/g, '')
    : rawPass;
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));
  app.use(
    (
      err: { status?: number; type?: string },
      _req: Request,
      res: Response,
      next: express.NextFunction,
    ) => {
      if (err && (err.status === 400 || err.status === 413 || err.type === 'entity.parse.failed')) {
        res.status(err.status === 413 ? 413 : 400).json({
          ok: false,
          error:
            err.status === 413
              ? 'Your message is too large to send. Please shorten it and try again.'
              : 'Could not read your enquiry details. Please refresh the page and try again.',
        });
        return;
      }
      next(err);
    },
  );

  app.post('/api/enquiry', async (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;

    // Honeypot check to quietly ignore automated spam submissions.
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true, emailed: false, reason: 'ignored' });
      return;
    }

    const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
    const phone = typeof body.phone === 'string' ? stripHeaderBreaks(body.phone) : '';
    const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
    const program = typeof body.program === 'string' ? body.program.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter a valid full name.' });
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8 || phone.length > 40) {
      res.status(400).json({ ok: false, error: 'Please enter a valid contact number.' });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email) || email.length > 200) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    const programLabel = PROGRAM_LABELS[program];
    if (!programLabel) {
      res.status(400).json({ ok: false, error: 'Please select a valid course.' });
      return;
    }

    if (message.length > 2000) {
      res.status(400).json({ ok: false, error: 'Message must be under 2,000 characters.' });
      return;
    }

    const submittedAt = new Date().toUTCString();
    const toEmail =
      stripHeaderBreaks(process.env.ENQUIRY_TO_EMAIL || '') || 'studywalk@gmail.com';
    const smtpUser = process.env.SMTP_USER?.trim() || '';
    const fromEmail = stripHeaderBreaks(process.env.SMTP_FROM || '') || smtpUser;

    const transporter = createTransporter();
    if (!transporter || !fromEmail) {
      res.status(200).json({
        ok: true,
        emailed: false,
        reason: 'smtp_not_configured',
        submittedAt,
      });
      return;
    }

    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email);
    const safeProgram = escapeHtml(programLabel);
    const safeMessage = message ? escapeHtml(message).replace(/\n/g, '<br />') : '—';

    try {
      await Promise.all([
        transporter.sendMail({
          from: `"Studywalk Website" <${fromEmail}>`,
          to: toEmail,
          replyTo: email,
          subject: `New Studywalk Enquiry: ${programLabel} — ${name}`,
          text: [
            'New enquiry received from the Studywalk website:',
            '',
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Email: ${email}`,
            `Course: ${programLabel}`,
            `Message: ${message || '—'}`,
            `Submitted: ${submittedAt}`,
          ].join('\n'),
          html: `
            <div style="font-family: Arial, sans-serif; color: #14235e; max-width: 600px; line-height: 1.6;">
              <h2 style="margin: 0 0 12px; color: #14235e;">New Studywalk Enquiry</h2>
              <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
                <tr><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5; font-weight: bold; width: 120px;">Name</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5;">${safeName}</td></tr>
                <tr><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5; font-weight: bold;">Phone</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5;">${safePhone}</td></tr>
                <tr><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5; font-weight: bold;">Email</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5;">${safeEmail}</td></tr>
                <tr><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5; font-weight: bold;">Course</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5;">${safeProgram}</td></tr>
                <tr><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5; font-weight: bold; vertical-align: top;">Message</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e9f5;">${safeMessage}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Submitted</td><td style="padding: 8px 0;">${escapeHtml(submittedAt)}</td></tr>
              </table>
            </div>
          `,
        }),
        transporter.sendMail({
          from: `"Studywalk" <${fromEmail}>`,
          to: email,
          replyTo: toEmail,
          subject: 'We received your enquiry — Studywalk',
          text: [
            `Hi ${name},`,
            '',
            'Thank you for reaching out to Studywalk. We have received your enquiry and will get back to you shortly to schedule your free 30-minute demo class.',
            '',
            'Summary of your enquiry:',
            `Course: ${programLabel}`,
            `Phone: ${phone}`,
            `Message: ${message || '—'}`,
            '',
            'Warm regards,',
            'Pooja Jain',
            'Founder & Lead Tutor, Studywalk',
            'studywalk.com | studywalk@gmail.com | +91 98188 18440',
          ].join('\n'),
          html: `
            <div style="font-family: Arial, sans-serif; color: #14235e; max-width: 600px; line-height: 1.6;">
              <h2 style="margin: 0 0 12px; color: #14235e;">Thank you for contacting Studywalk</h2>
              <p>Hi ${safeName},</p>
              <p>We have received your enquiry and will get back to you shortly to schedule your free 30-minute demo class.</p>
              <div style="background: #f6f8ff; border: 1px solid #dde3f5; border-radius: 10px; padding: 14px 18px; margin: 16px 0;">
                <p style="margin: 4px 0;"><strong>Course:</strong> ${safeProgram}</p>
                <p style="margin: 4px 0;"><strong>Phone:</strong> ${safePhone}</p>
                <p style="margin: 4px 0;"><strong>Message:</strong> ${safeMessage}</p>
              </div>
              <p style="margin-top: 20px;">Warm regards,<br /><strong>Pooja Jain</strong><br />Founder &amp; Lead Tutor, Studywalk<br />studywalk.com · studywalk@gmail.com · +91 98188 18440</p>
            </div>
          `,
        }),
      ]);

      res.status(200).json({ ok: true, emailed: true, submittedAt });
    } catch (error) {
      console.error('Failed to send enquiry email:', error);
      res.status(502).json({
        ok: false,
        error: 'Could not send email right now. Please try emailing studywalk@gmail.com directly.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Studywalk server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
