import { products, CURRENCY } from "../lib/products.js";

export default function handler(req, res) {
  res.status(200).json({ currency: CURRENCY, products });
}

