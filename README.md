# Test Store — SumUp Sandbox

A mini shop for testing SumUp payments (Payment Widget) with a sandbox account.

## How it works
1. `index.html`: products. The cart is saved in the browser.
2. `checkout.html`: shows the cart. When you click "Go to payment", it calls `/api/create-checkout`.
3. `api/create-checkout.js`: (server) calculates the total using the server's prices and creates a checkout in SumUp with your secret API key.
4. The page shows SumUp's Payment Widget with that checkout id.
5. When the payment finishes, `api/checkout-status.js` asks SumUp for the real status (PAID / FAILED).

## 1. Get your sandbox details
- SumUp Dashboard → select the **sandbox** account in the account menu.
- Create an **API key** (Developer settings → API keys). It starts with `sup_sk_`.
- Copy the sandbox account's **merchant code** (shown in the profile/account menu, e.g. `MABC1234`).

## 2. Upload to GitHub
Create a new repo (e.g. `sumup-test-store`) and upload all these files.
`.env.local` must NOT be uploaded (`.gitignore` already excludes it).

## 3. Deploy on Vercel
- Vercel → Add New → Project → import the repo. Framework preset: **Other**. No build command is needed.
- Under **Environment Variables**, add:
  - `SUMUP_API_KEY` = your sandbox key
  - `SUMUP_MERCHANT_CODE` = your sandbox merchant code
- Deploy.

## 4. Test
| Card | Result |
|---|---|
| `4200 0000 0000 0091` | Successful payment |
| `4200 0000 0000 0042` | Asks for a 3D Secure check |
| `4012 0010 3746 1114` | 3D Secure technical error |
| Buy only "FAIL TEST" (11.00 €) | Failed payment |

Any future expiry date, any 3-digit CVV, any name.
Check the payments in the SumUp Dashboard (with the sandbox account selected).

## Change products
Edit `lib/products.js`.
