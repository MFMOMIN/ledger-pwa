# Ledger — Personal Finance Tracker

A small, responsive personal finance tracker. It is an installable Progressive Web App (PWA). After its first install from a secure HTTPS address, the app shell and all entered records work offline on the phone. Transactions, loans, cards, categories, and card payments are stored on the device. No computer or web server is needed while using the installed app.

## Install on a phone for offline use

The first installation needs internet access and a secure HTTPS address so the phone can cache the app. Publish the files in this folder to a static HTTPS host (for example, GitHub Pages, Cloudflare Pages, or Netlify), open the resulting address on the phone, then install it:

- **Android:** open the site in Chrome and choose **Install app** or **Add to Home screen** from the menu.
- **iPhone:** open the site in Safari, tap **Share**, then **Add to Home Screen**.

After installation, open Ledger from its home-screen icon. It runs offline and saves data on that phone. Google Sheets sync is optional and only works when the phone is online. Offline edits are saved locally and queued for upload when the connection returns. To keep using the same synced ledger on another device, connect that device to the same sheet too.

Use **Settings → Category master** to add or remove income and expense categories. The transaction form uses the selected type's current category list. The interface includes larger, higher contrast text and a phone-friendly bottom navigation and form layout.

## Google Sheets sync

The app can sync its data to a Google Sheet you own. The connection uses the included `Code.gs` Apps Script endpoint and JSONP so it can be called from a standalone browser page.

1. Create a new Google Sheet for your ledger.
2. In the sheet, choose **Extensions → Apps Script**. Replace the starter code with the contents of `Code.gs` and save.
3. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and access to **Anyone** (or **Anyone with the link**, if shown), then deploy and complete Google's authorization prompt.
4. Copy the deployment's web app URL ending in `/exec`.
5. In Ledger, open **Settings & sync**, paste the URL, check **Sync this device with Google Sheets**, and choose **Save & sync**.

When you connect a device, Ledger checks the sheet first and loads it if it already has data. If the sheet is empty, Ledger uploads the current device data. On later page loads, the sheet is loaded and changes sync automatically. Keep the deployment URL private: anyone who has it can read or change the ledger. Use **Download backup** in Settings or **Export CSV** on Transactions to keep an offline copy.

## Notes

- The charts and monthly totals use the current calendar month and INR.
- Add each credit card in **Credit cards**. Purchases paid with it remain normal expenses, grouped into that card's statement cycle. The default cycle is the 21st through the 20th, with payment due on the 5th of the month after the statement closes. Record a full or partial statement payment there; payments reduce the card balance and are not counted as expenses a second time.
- The dashboard's monthly balance and cash-flow chart subtract bank/cash expenses only. Card purchases remain included in the spending summary and appear as upcoming card statement payments on the dashboard, grouped by due date.
- Use **Mark paid** on an EMI to subtract one payment from its outstanding balance, reduce payments remaining, and move its due date forward by one month.
- This is a personal tracking tool, not an accounting or loan-servicing system. It does not calculate interest amortization; EMI payments reduce the entered outstanding balance by the entered EMI amount.



## Use Ledger fully offline on Android

1. Keep the GitHub Pages site published while installing and updating the app.
2. Open the site in Chrome while online, wait for it to finish loading, then tap **Install app** or use Chrome's menu and choose **Install app**.
3. Open Ledger from the new home-screen icon. After the first successful load, the app shell is cached on this phone and your records are stored in this browser's local storage.
4. To check offline mode, open Ledger from the icon, then turn on Airplane mode. Offline edits stay on this phone. Google Sheets sync needs internet.

If the site link shows 404, restore it under **Repository → Settings → Pages** by choosing **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**. If the site is unpublished, its web link returns 404 and a new phone cannot install it. An already installed app can still open its cached shell after it has received the offline update. Do not clear Chrome site data or uninstall Ledger if you need the locally stored records.
