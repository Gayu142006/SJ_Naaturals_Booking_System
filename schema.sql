-- SJ Naaturals Cloudflare D1 Database Schema & Seed Data

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  duration_min INTEGER NOT NULL,
  price REAL NOT NULL,
  is_popular INTEGER DEFAULT 0,
  is_bridal INTEGER DEFAULT 0,
  image_tag TEXT,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS stylists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  rating REAL DEFAULT 4.9,
  experience_years INTEGER NOT NULL,
  specialty TEXT NOT NULL,
  avatar_initials TEXT NOT NULL,
  is_active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS packages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  badge TEXT,
  original_price REAL NOT NULL,
  offer_price REAL NOT NULL,
  discount_pct INTEGER NOT NULL,
  description TEXT,
  includes_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_code TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  service_ids_json TEXT NOT NULL,
  service_names_text TEXT NOT NULL,
  total_amount REAL NOT NULL,
  total_duration_min INTEGER NOT NULL,
  stylist_id INTEGER,
  booking_date TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  notes TEXT,
  status TEXT DEFAULT 'CONFIRMED',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (stylist_id) REFERENCES stylists(id)
);

CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_name TEXT NOT NULL,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL,
  service_name TEXT,
  verified INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Seed Categories
INSERT OR IGNORE INTO categories (id, slug, name, icon, description) VALUES
(1, 'hair', 'Hair Studio', 'scissors', 'Expert cuts, smoothing, coloring & rejuvenating spas'),
(2, 'skin', 'Skin & Facials', 'sparkles', 'Organic botanicals, anti-tan & bridal radiance treatments'),
(3, 'nails', 'Hands & Feet', 'hand', 'Deluxe pedicures, manicures & trendy nail artistry'),
(4, 'bridal', 'Bridal & Groom', 'crown', 'Signature wedding makeovers, HD airbrush & pre-bridal rituals'),
(5, 'spa', 'Body Spa & Wellness', 'flower-2', 'Aromatherapy, destress massages & detoxifying body wraps');

-- Seed Stylists
INSERT OR IGNORE INTO stylists (id, name, title, rating, experience_years, specialty, avatar_initials) VALUES
(1, 'Ananya Sharma', 'Master Hair Stylist & Creative Director', 4.9, 9, 'Keratin, Balayage & Precision Cuts', 'AS'),
(2, 'Priya Nair', 'Lead Bridal Aesthetician', 5.0, 11, 'HD Airbrush Makeup & Saree Draping', 'PN'),
(3, 'Rajesh Kumar', 'Senior Hair & Beard Specialist', 4.8, 7, 'Men''s Styling, Scalp Therapy & Fades', 'RK'),
(4, 'Meera Krishnan', 'Certified Skin & Holistic Spa Therapist', 4.9, 8, 'Hydra Facials, Reflexology & Swedish Spa', 'MK');

-- Seed Services
INSERT OR IGNORE INTO services (id, category_id, name, description, duration_min, price, is_popular, is_bridal) VALUES
(1, 1, 'Precision Haircut & Blowdry', 'Customized face-framing cut with deep conditioning wash & signature blowout styling', 45, 650, 1, 0),
(2, 1, 'Botoplex Hair Spa & Repair', 'Advanced protein restoration formula that eliminates frizz and restores silky shine', 60, 1499, 1, 0),
(3, 1, 'Keratin Ultra Smoothening', 'Long-lasting frizz control, mirror-like gloss and manageable silk hair for 6 months', 150, 4499, 1, 0),
(4, 1, 'Balayage & Global Fashion Color', 'Seamless sun-kissed gradient or rich tone-on-tone ammonia-free L''Oreal coloring', 120, 3299, 0, 0),
(5, 1, 'Root Touch-Up & Scalp Nourish', '100% grey coverage with organic argan oil scalp barrier protection', 50, 899, 0, 0),
(6, 1, 'Anti-Dandruff Intensive Treatment', 'Zinc-pyrithione therapeutic wash with purifying scrub and calming steam', 45, 999, 0, 0),
(7, 2, 'Hydra Dew Instant Glow Facial', '9-step deep pore cleansing, oxygen water peel, ultrasound serum infusion & cooling mask', 60, 1899, 1, 0),
(8, 2, 'O3+ Bridal Radiance Facial', 'Whitening and brightening oxygen-infused luxury facial for luminous, flawless glass skin', 75, 2499, 1, 1),
(9, 2, 'Organic D-Tan & Deep Cleanup', 'Natural fruit acid and milk peptide formula to remove sun tan and extract blackheads', 40, 799, 1, 0),
(10, 2, 'Gold Collagen Anti-Aging Facial', '24K bio-gold leaves with tightening peptide peel-off mask for fine lines & firming', 65, 2199, 0, 0),
(11, 2, 'Full Face Threading & Brow Shaping', 'Painless threading technique with organic cotton thread and soothing aloe vera ice rub', 20, 180, 0, 0),
(12, 3, 'Rose Petal Aroma Spa Pedicure', 'Warm Epsom salt bubble soak, exfoliating rose scrub, callus buffing & lavender massage', 50, 899, 1, 0),
(13, 3, 'Classic Hydrating Manicure', 'Cuticle detailing, botanical cream massage, nail shaping and high-gloss gel finish', 40, 599, 0, 0),
(14, 3, 'Gel Nail Extensions & Custom Art', 'Sculpted acrylic/gel tips with ombre chrome or hand-painted botanical motifs', 90, 1799, 1, 0),
(15, 4, 'Signature South Indian Bridal Makeover', 'Flawless HD makeup, traditional silk saree draping, authentic floral veni styling & jewelry setting', 180, 11999, 1, 1),
(16, 4, 'Modern Reception Glam & Hair Updo', 'Waterproof airbrush makeup, Hollywood glam curls, lashes and shimmering contouring', 150, 9999, 1, 1),
(17, 4, 'Groom Dapper Makeover & Styling', 'Beard contouring, beard spa, face brighten-up, hair styling and matte complexion finishing', 90, 3999, 1, 0),
(18, 5, 'Swedish Relaxation Full Body Massage', 'Long fluid strokes with warm sweet almond oil to release muscular stress and improve sleep', 60, 1999, 1, 0),
(19, 5, 'Deep Tissue Therapeutic Massage', 'Firm targeted pressure on trigger points to eliminate chronic neck, back and shoulder knots', 60, 2299, 0, 0);

-- Seed Packages
INSERT OR IGNORE INTO packages (id, title, badge, original_price, offer_price, discount_pct, description, includes_json) VALUES
(1, 'Festive Glow & Pamper Combo', 'Best Seller', 3400, 1999, 41, 'Our most loved seasonal combination for head-to-toe instant rejuvenation before any celebration.', '["Hydra Dew Instant Glow Facial", "Rose Petal Aroma Spa Pedicure", "Organic D-Tan & Deep Cleanup", "Relaxing Head, Neck & Shoulder Massage"]'),
(2, 'Silky Hair Revitalize Pack', 'Trending', 4200, 2599, 38, 'Revive lifeless, chemically damaged hair into liquid silk with deep nutrition and mirror shine.', '["Botoplex Intense Hair Spa", "Precision Cut & Blowdry", "Argan Oil Steam Therapy", "Split End Seal & Gloss Serum"]'),
(3, 'Weekend Royal Spa Indulgence', 'Ultimate Relaxation', 4600, 2999, 35, 'A 2-hour sensory retreat that melts away tension and leaves your skin glowing and nourished.', '["60-Min Swedish Full Body Massage", "Aroma Steam Bath & Herbal Scrub", "Classic Hydrating Manicure", "Cooling Cucumber Eye Mask"]');

-- Seed Initial Reviews
INSERT OR IGNORE INTO reviews (id, customer_name, rating, comment, service_name) VALUES
(1, 'Divya Ramachandran', 5, 'SJ Naaturals gave me the bridal makeup of my dreams at Sundarapuram! Everyone at the wedding kept complimenting my skin glow.', 'Signature South Indian Bridal Makeover'),
(2, 'Karthik Venkat', 5, 'Best salon in Coimbatore. Very hygienic salon, single-use towels, and courteous staff.', 'Precision Haircut & Blowdry'),
(3, 'Sneha Patel', 5, 'Their Hydra Dew Facial gave me instant glass skin! 10/10 quality.', 'Hydra Dew Instant Glow Facial');
