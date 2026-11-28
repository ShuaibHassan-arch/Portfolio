
import { Resend } from 'resend';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  category: z.enum([
    'AI & Automation',
    'Software Development',
    'Web Development',
    'Vibe Coding',
    'DevOps Engineer',
    'Other',
  ]),
  subject: z.string().trim().min(3).max(180),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional().default(''),
  formLoadedAt: z.number().optional(),
});

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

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

    if (website) {
      return res.status(400).json({
        error: 'Invalid submission detected.',
      });
    }

    if (formLoadedAt && Date.now() - formLoadedAt < 1200) {
      return res.status(400).json({
        error: 'Submission was too fast. Please try again.',
      });
    }

    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) {
      console.error('Email configuration is missing.');
      return res.status(500).json({
        error: 'Email service is not configured.',
      });
    }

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
      return res.status(500).json({
        error: 'Unable to send your message right now.',
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Your inquiry has been successfully submitted.',
    });
  } catch (err) {
    console.error('Contact API error:', err);

    return res.status(500).json({
      error: 'Unable to send your message right now.',
    });
  }
}

