import { calculateTotal, CURRENCY, products } from "../lib/products.js";

// Builds a readable list for the SumUp Dashboard, e.g. "2x Claro Mug, 1x Tote Bag (order-...)"
function itemsDescription(items, reference) {
  const list = items
    .map(({ id, qty }) => `${Number.parseInt(qty, 10)}x ${products.find((p) => p.id === id).name}`)
    .join(", ");
  const suffix = ` (${reference})`;
  const max = 255 - suffix.length; // keep it short so SumUp accepts it
  return (list.length > max ? list.slice(0, max - 1) + "…" : list) + suffix;
}

// Creates a SumUp checkout on the server, where the secret API key stays safe.
// The browser only receives the checkout id and gives it to the Payment Widget.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const { SUMUP_API_KEY, SUMUP_MERCHANT_CODE } = process.env;
  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    return res.status(500).json({ error: "SUMUP_API_KEY or SUMUP_MERCHANT_CODE is missing in the environment variables." });
  }

  let amount, items;
  try {
    items = Array.isArray(req.body?.items) ? req.body.items : [];
    if (items.length === 0) throw new Error("The cart is empty");
    amount = calculateTotal(items);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }

  const reference = `order-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const origin = `https://${req.headers["x-forwarded-host"] || req.headers.host}`;

  const response = await fetch("https://api.sumup.com/v0.1/checkouts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SUMUP_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      checkout_reference: reference,
      amount,
      currency: CURRENCY,
      merchant_code: SUMUP_MERCHANT_CODE,
      description: itemsDescription(items, reference),
      // If the bank's 3D Secure check redirects the customer, they come back here.
      redirect_url: `${origin}/checkout.html?ref=${reference}`
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("SumUp error", response.status, data);
    return res.status(502).json({ error: "SumUp did not create the checkout", details: data });
  }

  return res.status(200).json({ checkoutId: data.id, reference, amount, currency: CURRENCY });
}
