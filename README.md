# SJ Naaturals - Premium Unisex Beauty Salon, Bridal Studio & Spa

An end-to-end, full-stack web platform built for **SJ Naaturals**, modeled after India's premier salon chains like **Naturals Beauty Salon**.

---

## 🌐 Live Production URL (Cloudflare Edge)

👉 **[https://sj-naaturals.karthicktarun2.workers.dev](https://sj-naaturals.karthicktarun2.workers.dev)**

- **Hosting Platform:** Cloudflare Edge (Workers & CDN)
- **Database:** Cloudflare D1 SQL Database (`sj-naaturals-db`, APAC region)
- **Frontend Assets:** Embedded high-speed edge delivery with cached static assets
- **Subdomain:** `karthicktarun2.workers.dev`

---

## 🌟 Key Features

### 1. **Client Experience & Digital Storefront**
- **Brand Aesthetics:** Luxury emerald green and champagne gold palette evoking organic care and professional glamour.
- **Interactive Rate Card & Services Menu:** 
  - Dynamic categorization: *Hair Studio, Skin & Facials, Hands & Feet (Nails), Bridal & Groom Lounge, Body Spa & Wellness*.
  - Instant live search & real-time duration and pricing.
  - Interactive "+ Add to Booking" service cart calculation.
- **Exclusive Combos & Festive Offers:**
  - Curated bundles (e.g., *Festive Glow Combo*, *Silky Hair Revitalize*, *Pre-Bridal 30-Day Plan*).
- **Bridal & Groom Couture Lounge:**
  - Portfolio lookbooks for *South Indian Traditional*, *Reception Airbrush Glam*, and *Groom Styling*.
- **Master Stylist Profiles:** Team roster with credentials, experience years, and client ratings.
- **Client Testimonials & Review Portal:**
  - Verified 4.9★ star reviews with an interactive "Write a Review" submission form.
- **Instant WhatsApp Booking Integration:**
  - One-click redirection to WhatsApp with pre-filled booking details for instant salon reception confirmation.

### 2. **Real Database Layer (Zero External Dependencies)**
- Powered by Node.js native **SQLite (`node:sqlite`)** with WAL mode enabled.
- Persistent file database stored at `data/sj_naaturals.db`.
- Pre-seeded tables: `categories`, `services`, `stylists`, `packages`, `bookings`, `reviews`.

### 3. **Backend REST API**
- `GET /api/categories` — List all salon categories.
- `GET /api/services` — Filterable service catalog with search support.
- `GET /api/stylists` — Available stylists and aesthetic specialists.
- `GET /api/packages` — Discounted combos and packages.
- `POST /api/bookings` — Create appointments and generate unique booking codes (`SJN-YYYY-XXXX`).
- `GET /api/reviews` & `POST /api/reviews` — Fetch and post client ratings.
- `GET /api/admin/stats` — Salon KPIs (Total Bookings, Confirmed, Completed, Revenue).
- `GET /api/admin/bookings` — Filterable bookings table.
- `PATCH /api/admin/bookings/:id` — Real-time appointment status management (`CONFIRMED`, `COMPLETED`, `CANCELLED`).

### 4. **Manager & Admin Dashboard**
- Built right into the web app with a single click ("Admin" button in top navigation).
- Live metrics: Total appointments, today's schedule, estimated revenue.
- Appointment status management to update bookings in real-time.

---

## 🚀 How to Run

Start the server using Node.js:

```bash
npm start
```

Or for auto-reload during development:

```bash
npm run dev
```

Then open your browser at:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 📁 Project Structure

```
Sj Naaturals/
├── database.js          # SQLite database schema, seeding, and queries
├── server.js            # Node.js HTTP server, REST API router & static server
├── package.json         # Project metadata and start scripts
├── public/              # Frontend Web Application
│   ├── index.html       # Semantic HTML5 layout, booking wizard, & admin portal
│   ├── app.js           # Interactive state management, API client, & cart
│   ├── styles.css       # Luxury salon stylesheet, responsive UI & animations
│   └── favicon.svg      # Custom SJ Naaturals golden leaf brand emblem
└── data/
    └── sj_naaturals.db  # Persistent SQLite database file
```
