# KharchaLog — Local-First Expense & Budget Tracker (PWA)

KharchaLog is a zero-build, offline-first Progressive Web App (PWA) built with Vanilla HTML, CSS, and JavaScript for tracking daily expenses, income, fuel, itemized groceries, and monthly household rashan budgets in Indian Rupees (`₹`).

---

## 1. Tech Stack & File Structure

- **Zero-build Frontend:** Vanilla HTML5, CSS3 (CSS Variables, Flexbox/Grid, `100dvh`), and modular ES6+ JavaScript — no frameworks, bundlers, or external CDN dependencies.
- **PWA & Packaging Ready:** Configured for direct deployment on GitHub Pages / Vercel and Android APK/AAB packaging via PWABuilder or AppMint.

| File | Purpose |
| :--- | :--- |
| `index.html` | Semantic mobile-first layout, 5 navigation views, bottom-sheet modals, and confirmation dialog |
| `styles.css` | Light & Dark theme variables, responsive 480px app shell, safe-area padding, and component styles |
| `app.js` | Application state, `localStorage` persistence, `en-IN` formatting, SVG donut chart, and CSV/JSON import-export |
| `manifest.json` | PWA manifest (`display: standalone`, `theme_color`, `192x192` & `512x512` `any`/`maskable` icons) |
| `sw.js` | Offline-first Service Worker (`kharchalog-v1`) caching core assets and handling navigation fallbacks |
| `icon.png` | 512×512 PNG app icon featuring the `₹` symbol |

---

## 2. Screens & Features

The app uses a persistent top header (with **Month Switcher**) and a 5-tab bottom navigation bar: **Home**, **History**, **Rashan**, **Analytics**, and **Settings**, plus a Floating Action Button (`+`) to log transactions from anywhere.

### A. Home (Dashboard) — `#view-home`
- **Net Balance Card:** Displays `Total Income − Total Expense` for the selected month in Indian Rupee formatting (`en-IN`, e.g., `₹1,25,000`).
- **Summary Pills:** Quick totals for monthly **Income** and **Expense**.
- **Monthly Budget Progress Bar:**
  - Tracks spending against the user's monthly budget limit.
  - Shows normal accent color below `80%`, amber warning (`is-warning`) at `80%–99%`, and red alert (`is-danger`) at `100%+` with remaining or over-budget amounts.
- **Recent Activity:** Lists up to 5 latest transactions for the selected month, with a **See all** shortcut to History.

### B. History — `#view-history`
- **Smart Search Bar:** Filters transactions in real time by **Title/Note**, **Category**, **Payment Mode**, and **Itemized Breakdown item names** (e.g., searching `"Aloo"` finds a `"Sabzi"` transaction containing `"Aloo"`).
- **Filter Chips:** Horizontal scrollable chips for `All`, `Expense`, `Income`, and every category.
- **Date-Grouped List:** Groups transactions under `Today`, `Yesterday`, or formatted dates (`25 Dec 2026`), showing the net daily total on each group header.
- **Rich Transaction Cards:** Single clean card per transaction showing category icon, note, **12-hour time** (e.g. `8:45 PM`), category, payment mode badge (`UPI`, `Cash`, `Card`, `Bank`), optional **Fuel Litres** badge (`5.2 L`), and optional **Items count** badge (`3 items`).

### C. Rashan (Monthly Household Budget List) — `#view-rashan`
Designed for recurring monthly household essentials (`Atta`, `Refine Oil`, `Soap`, `Vim Bar`, etc.):
- **Summary Card:** Displays **Planned**, **Bought**, and **Remaining** amounts (`₹`), item completion badge (`bought/total`, e.g. `0/1`), and a progress bar for the selected month.
- **Quick Add Form:**
  - **Item Name** (e.g., `Refine Oil`)
  - **Size + Unit Dropdown** (`kg`, `g`, `L`, `ml`, `pcs`, `pkt`, `—`)
  - **× Pkts (Optional)** for multi-pack quantities (formats cleanly as `2 × 500 ml`)
  - **Estimated Amount (`₹`)**
- **Checklist Actions:**
  - Tick items as bought to update Bought/Remaining totals immediately.
  - **Copy Last Month:** Copies the previous month's rashan items (unchecked) into the current month so lists don't need to be re-entered.
  - **Log Bought as Expense:** One-tap converts all checked items into a single `Groceries / Sabzi` expense transaction with full itemized breakdown.

### D. Analytics — `#view-analytics`
- **SVG Donut Chart:** Lightweight, dependency-free SVG donut chart visualizing category-wise expense distribution for the selected month, with total spending centered inside the ring.
- **Ranked Category List:** Lists spending categories sorted highest-to-lowest with category color dot, icon, formatted `₹` amount, percentage of total spend, and proportional progress bar.

### E. Settings & Data Safety — `#view-settings`
- **Dark / Light Mode Toggle:** Switches `data-theme` (`light` / `dark`) and updates the browser `<meta name="theme-color">`.
- **Monthly Budget Limit:** Set, update, or clear the monthly spending budget.
- **Export JSON Backup:** Downloads a complete backup (`kharchalog-backup-YYYY-MM-DD.json`) containing transactions, monthly budget, theme, and rashan lists.
- **Import JSON Backup:** Validates and restores transactions (including `time`, `fuelLitres`, and `items`), monthly budget, and rashan lists.
- **Export CSV Report:** Downloads a spreadsheet-ready CSV (`kharchalog-report-YYYY-MM-DD.csv`) with columns:
  `Date, Time, Type, Category, Payment Mode, Note, Amount (INR), Items`.
- **Clear All Data:** Resets transactions, rashan lists, and budget after a custom confirmation dialog.

---

## 3. Modals & Transaction Workflows

### Add / Edit Transaction Bottom Sheet (`#tx-modal`)
- **Type Toggle:** Switches between **Expense** and **Income** and dynamically filters available categories:
  - **Expense Categories:** `Food`, `Groceries / Sabzi`, `Travel/Fuel`, `Shopping`, `Bills`, `Recharge`, `Health`, `Entertainment`, `Other`
  - **Income Categories:** `Salary`, `Freelance`, `Other`
- **Amount, Note, Date & Time:**
  - Date defaults to today (`YYYY-MM-DD`); Time defaults to current local time (`HH:MM`).
  - Number inputs hide default browser up/down spinner arrows.
- **Conditional Fuel Quantity (`Travel/Fuel`):**
  - Selecting `Travel/Fuel` reveals an optional **Fuel Quantity (`Litres (L)`)** input (e.g., `5.2 L`).
- **Collapsible Itemized Breakdown (`+ Add Item Details (Optional)`):**
  - Add multiple item rows with **Item Name**, **Size + Unit** (`kg`, `g`, `L`, `ml`, `pcs`, `pkt`), **× Pkts**, and **Price (`₹`)**.
  - Entering item prices automatically calculates and updates the main **Amount** field.

### Transaction Detail Modal (`#tx-detail-modal`)
- Tapping any transaction card opens a clean detail sheet showing category icon, title/note, date & time, fuel litres (if present), full itemized breakdown list, and **Edit Transaction** / **Delete** buttons.

---

## 4. Local Storage Data Model

All data is stored locally on the device under four `localStorage` keys:

1. `kharchalog_transactions` — JSON array of transaction objects:
   ```json
   {
     "id": "1766676000000-ab12cd",
     "type": "expense",
     "amount": 180,
     "note": "Sabzi",
     "date": "2026-12-25",
     "time": "20:55",
     "mode": "UPI",
     "category": "Groceries / Sabzi",
     "fuelLitres": 5.2,
     "items": [
       { "name": "Aloo", "qty": "2 kg", "price": 60 },
       { "name": "Refine", "qty": "2 × 500 ml", "price": 120 }
     ],
     "createdAt": 1766676000000
   }
   ```
   *(Note: `time`, `fuelLitres`, and `items` are optional and backward-compatible with older transactions.)*
2. `kharchalog_rashan` — Object keyed by `YYYY-MM` (e.g. `"2026-12"`):
   ```json
   {
     "2026-12": [
       { "id": "...", "name": "Atta", "qty": "10 kg", "amount": 410, "bought": false }
     ]
   }
   ```
3. `kharchalog_budget` — Numeric string for the monthly budget limit in `₹`.
4. `kharchalog_theme` — `"light"` or `"dark"`.

---

## 5. Offline & PWA Behavior

- `sw.js` caches `./`, `./index.html`, `./styles.css`, `./app.js`, `./manifest.json`, and `./icon.png` during installation (`kharchalog-v1`).
- Same-origin `GET` requests use a cache-first strategy with network fallback, and navigation requests fall back to `./index.html` when offline.
