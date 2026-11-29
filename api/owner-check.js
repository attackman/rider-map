// TEMPORARY (removed straight after use): lets the owner read recent feedback and check the
// feedback email setting. Only answers on the deployment's own vercel.app address, which Vercel
// keeps behind the owner's login; riderkaki.sg and other public addresses get "Not found".
const { query } = require('./_db');

module.exports = async (req, res) => {
  const host = String((req.headers || {}).host || '');
  if (!/^rider-[a-z0-9]{6,12}-eddie-7619\.vercel\.app$/.test(host)) return res.status(404).json({ error: 'Not found' });
  const rows = await query('select created_at, message, contact, app_version from feedback order by created_at desc limit 50');
  const raw = String(process.env.FEEDBACK_EMAIL_TO || '');
  const found = raw.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
  const mask = (e) => e.replace(/^(.)[^@]*(@.*)$/, '$1•••$2');
  return res.status(200).json({
    feedback: rows,
    emailSetting: {
      apiKeySet: !!String(process.env.RESEND_API_KEY || '').trim(),
      apiKeyLooksRight: /^re_/.test(String(process.env.RESEND_API_KEY || '').trim()),
      toLength: raw.trim().length,
      toHasAt: raw.includes('@'),
      toFound: found ? mask(found[0]) : null,
      toStartsWithRe: /^\s*re_/.test(raw)
    }
  });
};
