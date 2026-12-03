// Asks SumUp for the real payment status. The widget saying "success" isn't enough:
// always confirm on the server before treating an order as paid.
export default async function handler(req, res) {
  const { SUMUP_API_KEY } = process.env;
  const { id, ref } = req.query;
  if (!SUMUP_API_KEY) return res.status(500).json({ error: "SUMUP_API_KEY is missing" });

  const auth = { Authorization: `Bearer ${SUMUP_API_KEY}` };
  let checkout;

  if (id) {
    const r = await fetch(`https://api.sumup.com/v0.1/checkouts/${encodeURIComponent(id)}`, { headers: auth });
    checkout = await r.json().catch(() => null);
    if (!r.ok) return res.status(502).json({ error: "Could not read the checkout", details: checkout });
  } else if (ref) {
    const r = await fetch(`https://api.sumup.com/v0.1/checkouts?checkout_reference=${encodeURIComponent(ref)}`, { headers: auth });
    const list = await r.json().catch(() => null);
    if (!r.ok || !Array.isArray(list) || list.length === 0) {
      return res.status(404).json({ error: "Checkout not found", details: list });
    }
    checkout = list[0];
  } else {
    return res.status(400).json({ error: "Pass ?id= or ?ref=" });
  }

  return res.status(200).json({
    id: checkout.id,
    reference: checkout.checkout_reference,
    status: checkout.status, // PENDING | PAID | FAILED | EXPIRED
    amount: checkout.amount,
    currency: checkout.currency,
    transactions: (checkout.transactions || []).map((t) => ({
      code: t.transaction_code,
      status: t.status
    }))
  });
}
