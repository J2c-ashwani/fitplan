
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  try {
    const { name, email, mobile, condition, message } = req.body || {};
    const resendKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL || 'hello@fitplanindia.in';
    if (!resendKey) return res.status(500).json({ error: 'Missing RESEND_API_KEY' });

    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + resendKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'FitPlan India <no-reply@fitplanindia.in>',
        to: [to],
        subject: 'New Lead - Consultation Request',
        html: `<h2>Lead Captured</h2><p><b>Name:</b> ${name}<br/><b>Email:</b> ${email}<br/><b>Mobile:</b> ${mobile}<br/><b>Condition:</b> ${condition}<br/><b>Message:</b> ${message||''}</p>`
      })
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json(data);
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
