// The product catalogue. The server uses these prices to calculate the total,
// so a customer can't change the price in their browser.
//
// PHOTOS: put your images in the /images folder and give each product's file name
// in "image". If the image is missing or doesn't load, the emoji is shown instead.
// Tip: square photos (e.g. 1000x1000 px), JPG or WebP, under 300 KB.
export const products = [
  {
    id: "alternator", name: "American Crew Alternator Spray Bottle", price: 14.5, emoji: "",
    image: "/images/alternator.png", category: "Styling", badge: "Bestseller",
    description: "Alternator Hairspray for flexible hold and finish., 100 ml."
  },
  {
    id: "booster", name: "Boost Powder ", price: 15.3, emoji: "",
    image: "/images/booster-powder.png", category: "Hairstyle",
    description: "Los polvos voluminizadores Boost Powder de American Crew proporcionan un volumen y un acabado mate al cabello instantáneo."
  },
  {
    id: "defining", name: "Defining Paste", price: 12.25, emoji: "",
    image: "/images/defining-paste.png", category: "Styling", badge: "New",
    description: "Medium-Hold Pomade with High Shine is ideal for creating undone, retro styles or for taming any hair type."
  },
  {
    id: "forming", name: "Forming Cream", price: 9.95, emoji: "",
    image: "/images/forming-cream.png", category: "Styling",
    description: "American Crew's Forming Cream is a medium-hold styling wax with a medium shine."
  },
   {
    id: "grooming", name: "Fiber Grooming Foam", price: 16.35, emoji: "",
    image: "/images/grooming-cream.png", category: "Styling",
    description: "Get hair with more body, density, and movement with American Crew Fiber Grooming Foam."
  },
   {
    id: "moist", name: "Deep Moisturizing Shampoo", price: 11.95, emoji: "",
    image: "/images/moist-shampoo.png", category: "Shampoo",
    description: "American Crew's new and improved Daily Moisturizing Shampoo will provide a balance of moisture while cleansing and invigorating your hair and scalp."
  },
   {
    id: "molding", name: "Molding Clay", price: 16.95, emoji: "",
    image: "/images/molding-clay.png", category: "Styling",
    description: "American Crew's Molding Clay is made with natural extracts and beeswax, giving it a unique shape and texture compared to its competitors."
  },
     {
    id: "fiber", name: "Fiber Hold", price: 12.25, emoji: "",
    image: "/images/fiber-grooming.png", category: "Styling",
    description: "American Crew's Fiber Hold is a resin that helps thicken, texturize, and add volume to the hair."
  },
     {
    id: "firm", name: "Firm Hold Styling Cream", price: 14.8, emoji: "",
    image: "/images/firm-holding.png", category: "Styling",
    description: "Discover the secret to a flawless hairstyle with our state-of-the-art hair styling cream."
  },
     {
    id: "groom-spray", name: "Classic Grooming Hairspray", price: 12.95, emoji: "",
    image: "/images/grooming-spray.png", category: "Styling",
    description: "Classic Grooming Spray Fijador alisa y suaviza el cabello rizado u ondulado de forma natural gracias a sus ingredientes acondicionadores como el Aloe Vera."
  },
     {
    id: "styling", name: "Firm Hold Styling Cream", price: 14.8, emoji: "",
    image: "/images/styling-gel.png", category: "Styling",
    description: "Its exclusive anti-dandruff formula is enriched with natural extracts and Vitamin B5, making it ideal for giving your hair a fuller, thicker look with a radiant, healthy shine."
  },
  // Special test product: in the sandbox, a total of 11.00 always fails.
  {
    id: "teatree", name: "FAIL TEST (11.00 €)", price: 11.0, emoji: "",
    image: "/images/shampoo-teatree.png", category: "Testing", badge: "Test",
    description: "Buy only this one item to simulate a failed payment."
  }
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
