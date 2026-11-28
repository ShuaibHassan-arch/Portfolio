import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { Resend } from 'resend';

const app = express();
const PORT = Number(process.env.PORT || 3001);

const resend = new Resend(process.env.RESEND_API_KEY);

// Ensure data directory exists
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new DatabaseSync(path.join(dataDir, 'portfolio.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    category TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    ip_hash TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(cors());
app.use(express.json({ limit: '32kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many inquiries sent from this IP. Please wait 15 minutes and try again.',
  },
});

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  category: z.enum([
    'AI & Automation',
    'Software Development',
    'Web Development',
    'Vibe Coding',
    'DevOps Engineer',
    'Other',
  ]),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters').max(180),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000),
  // Honeypot field - must remain empty
  website: z.string().max(0).optional().default(''),
  // Form load timestamp for basic bot-timing check
  formLoadedAt: z.number().optional(),
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});


app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const parsed = contactSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const {
      name,
      email,
      category,
      subject,
      message,
      website,
      formLoadedAt,
    } = parsed.data;

    // Honeypot check
    if (website && website.length > 0) {
      return res.status(400).json({
        error: 'Invalid submission detected.',
      });
    }

    // Anti-bot minimum fill time
    if (formLoadedAt && Date.now() - formLoadedAt < 1200) {
      return res.status(400).json({
        error: 'Submission was too fast. Please try again.',
      });
    }

    // Save inquiry to SQLite first
    const stmt = db.prepare(`
      INSERT INTO contact_messages
      (name, email, category, subject, message, ip_hash)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const forwarded = req.headers['x-forwarded-for'];
    const rawIp = Array.isArray(forwarded)
      ? forwarded[0]
      : forwarded || req.ip || 'unknown';

    const result = stmt.run(
      name,
      email,
      category,
      subject,
      message,
      String(rawIp).slice(0, 64)
    );

    // Send email notification
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      try {
        const { error } = await resend.emails.send({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [process.env.CONTACT_EMAIL],
          replyTo: email,
          subject: `New Portfolio Inquiry: ${subject}`,
          text: `
New contact form submission!

Name: ${name}
Email: ${email}
Inquiry: ${category}
Subject: ${subject}

Message:
${message}
          `,
        });

        if (error) {
          console.error('Resend email error:', error);
        } else {
          console.log('Contact notification email sent.');
        }
      } catch (emailError) {
        console.error('Email notification failed:', emailError);
      }
    } else {
      console.error('Email configuration is missing.');
    }

    return res.status(201).json({
      success: true,
      id: Number(result.lastInsertRowid),
      message: 'Your inquiry has been successfully submitted.',
    });

  } catch (err) {
    console.error('Contact API error:', err);

    return res.status(500).json({
      error: 'Unable to save your message right now. Please try again later.',
    });
  }
});


// Serve production build if available
const distDir = path.join(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Portfolio API server running on http://localhost:${PORT}`);
});
