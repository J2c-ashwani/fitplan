
import crypto from 'crypto';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, name, email, mobile, condition, message } = req.body || {};
    const secret = process.env.RAZORPAY_KEY_SECRET;
    const resendKey = process.env.RESEND_API_KEY;
    const toAdmin = process.env.CONTACT_TO_EMAIL || 'hello@fitplanindia.in';
    if (!secret) return res.status(500).json({ error: 'Missing Razorpay secret' });
    if (!resendKey) return res.status(500).json({ error: 'Missing RESEND_API_KEY' });

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expected = crypto.createHmac('sha256', secret).update(body).digest('hex');
    const verified = expected === razorpay_signature;
    if (verified) {
      // customer email
      await fetch('https://api.resend.com/emails', { method:'POST', headers:{ 'Authorization':'Bearer '+resendKey, 'Content-Type':'application/json' },
        body: JSON.stringify({ from:'FitPlan India <no-reply@fitplanindia.in>', to:[email], subject:'Consultation Confirmed - FitPlan India',
          html:`<h2>Hi ${name},</h2><p>Your payment was successful and your consultation is confirmed.</p><p>Condition: <b>${condition||''}</b></p><p>We will contact you on ${mobile} soon.</p>` })
      });
      // admin email
      await fetch('https://api.resend.com/emails', { method:'POST', headers:{ 'Authorization':'Bearer '+resendKey, 'Content-Type':'application/json' },
        body: JSON.stringify({ from:'FitPlan India <no-reply@fitplanindia.in>', to:[toAdmin], subject:'Payment Verified - Consultation',
          html:`<h3>Payment Verified</h3><p>Name: ${name} (${email}, ${mobile})</p><p>Order: ${razorpay_order_id}<br/>Payment: ${razorpay_payment_id}</p><p>Condition: ${condition||''}</p><p>Message: ${message||''}</p>` })
      });
      return res.status(200).json({ ok:true, message:'Payment verified & confirmation sent' });
    } else {
      return res.status(400).json({ ok:false, message:'Invalid signature' });
    }
  } catch(e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
