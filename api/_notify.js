// Emails each new "Send feedback" message to the owner, through Resend (free plan).
// Set in Vercel: RESEND_API_KEY (secret) and FEEDBACK_EMAIL_TO (the inbox to send to). Until then,
// or if sending fails, feedback is still saved in the database as before.

async function emailFeedback({ message, contact, version }) {
  const key = String(process.env.RESEND_API_KEY || '').trim();
  const to = String(process.env.FEEDBACK_EMAIL_TO || '').trim();
  if (!key || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    console.warn('feedback email off: ' + (!key ? 'RESEND_API_KEY missing' : 'FEEDBACK_EMAIL_TO is not an email address'));
    return false;
  }
  const when = new Date().toLocaleString('en-SG', { timeZone: 'Asia/Singapore', dateStyle: 'medium', timeStyle: 'short' });
  const body = {
    from: String(process.env.FEEDBACK_EMAIL_FROM || 'RiderKaki <onboarding@resend.dev>'),
    to: [to],
    subject: 'RiderKaki feedback: ' + message.replace(/\s+/g, ' ').slice(0, 60) + (message.length > 60 ? '…' : ''),
    text: message + '\n\n---\nReply to: ' + (contact || 'not given') + '\nApp version: ' + (version || 'unknown') + '\nSent: ' + when + ' (Singapore time)'
  };
  // Replying to the email goes straight to the rider when they left an email address
  if (contact && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) body.reply_to = contact;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: controller.signal,
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (resp.ok) console.log('feedback email sent');
    else console.error('feedback email failed', resp.status, (await resp.text().catch(() => '')).slice(0, 200));
    return resp.ok;
  } catch (e) {
    console.error('feedback email error', e && e.message);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { emailFeedback };
