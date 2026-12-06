const nodemailer = require('nodemailer');

// Escape text before putting it inside HTML.
const escapeHtml = (text = '') =>
    String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

const isSmtpConfigured = () =>
    Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

const createTransporter = () => {
    const port = Number(process.env.SMTP_PORT) || 587;

    return nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465, // true for port 465, false for 587 (STARTTLS)
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
};

const sendPasswordResetEmail = async ({ to, name, resetToken }) => {
    const clientUrl = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, '');
    const resetLink = `${clientUrl}/reset-password?token=${resetToken}`;

    // Development fallback: no SMTP settings yet, so print the link in the
    // server console instead of failing. This is never used in production.
    if (!isSmtpConfigured()) {
        if (process.env.NODE_ENV === 'production') {
            throw new Error('SMTP is not configured');
        }
        console.log('\n[DEV] SMTP not configured. Password reset link for', to);
        console.log(resetLink, '\n');
        return;
    }

    const from = process.env.EMAIL_FROM || `AI Backend Time Machine <${process.env.SMTP_USER}>`;
    const safeName = escapeHtml(name || 'there');

    await createTransporter().sendMail({
        from,
        to,
        subject: 'Reset your AI Backend Time Machine password',
        text:
            `Hi ${name || 'there'},\n\n` +
            `We received a request to reset your password. Open this link to choose a new one:\n\n` +
            `${resetLink}\n\n` +
            `This link expires in 15 minutes. If you did not ask for this, you can ignore this email.`,
        html: `
<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1a1d26">
  <h2 style="margin:0 0 16px">Reset your password</h2>
  <p>Hi ${safeName},</p>
  <p>We received a request to reset your AI Backend Time Machine password. Click the button below to choose a new one.</p>
  <p style="margin:28px 0">
    <a href="${resetLink}" style="background:#7c7cff;color:#0c0d12;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px;display:inline-block">Choose a new password</a>
  </p>
  <p style="font-size:13px;color:#555">This link expires in 15 minutes. If you did not ask for this, you can ignore this email and your password will stay the same.</p>
  <p style="font-size:12px;color:#888;word-break:break-all">If the button does not work, copy this link into your browser:<br>${resetLink}</p>
</div>`
    });
};

module.exports = { sendPasswordResetEmail };
