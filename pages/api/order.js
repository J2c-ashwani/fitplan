
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  try {
    const { amount, name, email, mobile } = req.body || {};
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) return res.status(500).json({ error: 'Razorpay keys missing' });

    const payload = { amount: Math.round(Number(amount) * 100), currency: 'INR', receipt: 'fitplan_' + Date.now(), notes: { name, email, mobile } };
    const auth = Buffer.from(keyId + ':' + keySecret).toString('base64');
    const resp = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Basic ' + auth },
      body: JSON.stringify(payload)
    });
    const data = await resp.json();
    if (!resp.ok) return res.status(resp.status).json(data);
    res.status(200).json({ order: data, keyId });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
