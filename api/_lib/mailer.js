import nodemailer from 'nodemailer';

let transporter = null;

/** Missing SMTP settings, or [] when email delivery is fully configured. */
export function missingMailConfig() {
  const missing = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'].filter((k) => !process.env[k]);
  // The default sender is SMTP_USER, which only works when it is an email address.
  if (!process.env.MAIL_FROM && process.env.SMTP_USER && !process.env.SMTP_USER.includes('@')) {
    missing.push('MAIL_FROM');
  }
  return missing;
}

function getTransporter() {
  if (transporter) return transporter;
  const port = Number(process.env.SMTP_PORT || 587);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
    auth: {
      user: process.env.SMTP_USER,
      // Gmail app passwords are often copied with spaces; strip them.
      pass: String(process.env.SMTP_PASS || '').replace(/\s+/g, ''),
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return transporter;
}

/** Send a notification email to the orphanage inbox (MAIL_TO). */
export async function sendMail({ subject, text, html, replyTo }) {
  const from = process.env.MAIL_FROM || `"Hibatullah Orphanage website" <${process.env.SMTP_USER}>`;
  return getTransporter().sendMail({
    from,
    to: process.env.MAIL_TO,
    replyTo,
    subject,
    text,
    html,
  });
}
