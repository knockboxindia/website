# Google Sheets Order Storage Setup (2 Minutes)

Every order placed on **winkbox** (from both the Quick Checkout modal and `/checkout`) automatically sends complete order, customer, IP, geo, device, browser, and ad-attribution data to `/api/checkout`, which inserts the new order into **Row 2** of your Google Sheet (shifting all previous orders downwards).

## Steps to Connect Your Google Sheet

1. Create a new Google Sheet (e.g., **winkbox Orders**) and optionally rename the first tab to `Orders`.
2. In the menu bar, click **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs` and paste the entire contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
4. *(Recommended)* In Apps Script, go to **Project Settings (gear icon) → Script Properties → Add script property**:
   - **Property:** `WEBHOOK_SECRET`
   - **Value:** any random secret string (e.g., `wb_live_9f8a7c6b`)
5. Click **Deploy → New deployment**:
   - **Select type:** `Web app`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Click **Deploy**, authorize permissions, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Add these two lines to your `.env.local` (and Vercel / hosting environment variables):
   ```env
   GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   GOOGLE_SHEETS_SECRET=wb_live_9f8a7c6b
   ```
7. Place a test order on the site — Row 1 will auto-populate with all 69 headers, and every new order will be inserted at **Row 2**!
