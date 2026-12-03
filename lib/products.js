// The product catalogue. The server uses these prices to calculate the total,
// so a customer can't change the price in their browser.
export const products = [
  { id: "mug", name: "Claro Mug", price: 12.5, emoji: "☕", description: "Ceramic mug, 350 ml." },
  { id: "notebook", name: "Support Notebook", price: 8.9, emoji: "📓", description: "A5 dotted notebook." },
  { id: "tote", name: "Tote Bag", price: 15.0, emoji: "👜", description: "Organic cotton tote." },
  { id: "stickers", name: "Sticker Pack", price: 3.5, emoji: "✨", description: "6 vinyl stickers." },
  // Special test product: in the sandbox, a total of 11.00 always fails.
  { id: "fail-test", name: "FAIL TEST (11.00 €)", price: 11.0, emoji: "🧪", description: "Buy only this one item to simulate a failed payment." }
];

export const CURRENCY = "EUR";

export function calculateTotal(items) {
  let total = 0;
  for (const { id, qty } of items) {
    const product = products.find((p) => p.id === id);
    const n = Number.parseInt(qty, 10);
    if (!product || !Number.isInteger(n) || n < 1 || n > 20) {
      throw new Error(`Invalid cart item: ${id}`);
    }
    total += product.price * n;
  }
  return Math.round(total * 100) / 100;
}
