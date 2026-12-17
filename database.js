const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'sj_naaturals.db');
const db = new DatabaseSync(dbPath);

// Enable WAL mode for high performance
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

// Initialize Tables
function initSchema() {
  db.exec(`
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
      includes_json TEXT NOT NULL,
      image_url TEXT,
      category TEXT DEFAULT 'general'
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
      status TEXT DEFAULT 'PENDING',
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
  `);

  migratePackages();
  seedInitialData();
}

function migratePackages() {
  try { db.exec("ALTER TABLE packages ADD COLUMN image_url TEXT;"); } catch (e) {}
  try { db.exec("ALTER TABLE packages ADD COLUMN category TEXT DEFAULT 'general';"); } catch (e) {}

  const hasOffer = db.prepare("SELECT COUNT(*) as count FROM packages WHERE image_url IS NOT NULL").get().count;
  if (hasOffer >= 6) return;

  console.log("⚡ Refreshing packages with authentic salon flyers...");
  db.exec("DELETE FROM packages");

  const insertPackage = db.prepare(`
    INSERT INTO packages (title, badge, original_price, offer_price, discount_pct, description, includes_json, image_url, category)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertPackage.run(
    'Gents Hair Cut (Ad Special)',
    'Show Ad & Claim ₹150',
    350,
    150,
    57,
    'Show this advertisement poster at our Sundarapuram salon reception and get your precision haircut for just ₹150.',
    JSON.stringify([
      'Precision Men\'s Haircut',
      'Beard Line & Neck Shave',
      'Show Ad at Reception to Claim',
      'Valid at Sundarapuram Branch'
    ]),
    'offers/gents-haircut-150.jpg',
    'mens'
  );

  insertPackage.run(
    'Men\'s Combo 01: Cut + Head Massage',
    'Mon to Fri Offer',
    1100,
    599,
    45,
    'Look sharp and feel refreshed with a master haircut paired with our deep herbal head massage.',
    JSON.stringify([
      'Precision Hair Cut & Style',
      'Relaxing Head Massage (20 mins)',
      'Conditioning Hair Wash & Blowdry',
      'Valid Monday to Friday'
    ]),
    'offers/mens-combos.jpg',
    'mens'
  );

  insertPackage.run(
    'Men\'s Combo 02: Cut + Beard + Fruit Facial',
    'Best Value Combo',
    1800,
    999,
    44,
    'The ultimate grooming trio for gentlemen. Complete haircut, sharp beard trim, and revitalizing fruit glow facial.',
    JSON.stringify([
      'Precision Hair Cut',
      'Beard Trim & Shape Contouring',
      'Skin Refreshing Fruit Facial',
      'Deep Cleansing & Steam'
    ]),
    'offers/mens-combos.jpg',
    'mens'
  );

  insertPackage.run(
    'Hydra Facial Festival Special',
    'Save ₹1,500',
    3500,
    1999,
    43,
    'This festival, your skin deserves more love. Deep cleanse, ultrasound hydration, and healthy radiant glow.',
    JSON.stringify([
      'Deep Cleanses Pores & Blackheads',
      'Removes Dead Skin Cells',
      'Hydrates & Nourishes with Bio Serums',
      'Healthy Glowing Glass Skin Finish'
    ]),
    'offers/hydra-facial-1999.jpg',
    'skin'
  );

  insertPackage.run(
    'Botox Youth Treatment Festival Offer',
    'Youthful Radiance',
    6500,
    3999,
    38,
    'Choose a younger, fresher you this festive season. Rejuvenating therapy that smoothens fine lines and restores youth.',
    JSON.stringify([
      'Reduces Expression Fine Lines',
      'Smoothens Wrinkles & Texture',
      'Gives a Youthful Lifted Look',
      'Natural & Refreshed Complexion'
    ]),
    'offers/botox-offer-3999.jpg',
    'skin'
  );

  insertPackage.run(
    'Women\'s Festival Care & Free Add-Ons',
    'Free Add-on Deals',
    2800,
    1499,
    46,
    'Pamper yourself this festive season with exclusive complimentary services with every service booked.',
    JSON.stringify([
      'Hair Spa (Free U Cut Included)',
      'Layer Cut (Free Head Massage)',
      'Facial ₹1500+ (Free Face De-Tan)',
      'Wax Full Arms/Legs (Free Eyebrows)'
    ]),
    'offers/festival-combos.jpg',
    'womens'
  );

  insertPackage.run(
    'Kids Hair Cut & Gentle Styling',
    'Happy Kids, Happy Hair',
    400,
    250,
    37,
    'Stylish looks for little smiles. Safe, sanitized, and gentle haircuts in a fun, tear-free environment.',
    JSON.stringify([
      'Trendy Kids Haircuts',
      'Safe & 100% Sanitized Tools',
      'Comfortable Patient Stylists',
      'Gentle Baby Wash & Fun Style'
    ]),
    'offers/kids-haircut.jpg',
    'kids'
  );
}

function seedInitialData() {
  const catCount = db.prepare('SELECT COUNT(*) as count FROM categories').get().count;
  if (catCount > 0) return; // already seeded

  console.log('🌱 Seeding initial data for SJ Naaturals...');

  // 1. Categories
  const insertCat = db.prepare('INSERT INTO categories (slug, name, icon, description) VALUES (?, ?, ?, ?)');
  insertCat.run('hair', 'Hair Studio', 'scissors', 'Expert cuts, smoothing, coloring & rejuvenating spas');
  insertCat.run('skin', 'Skin & Facials', 'sparkles', 'Organic botanicals, anti-tan & bridal radiance treatments');
  insertCat.run('nails', 'Hands & Feet', 'hand', 'Deluxe pedicures, manicures & trendy nail artistry');
  insertCat.run('bridal', 'Bridal & Groom', 'crown', 'Signature wedding makeovers, HD airbrush & pre-bridal rituals');
  insertCat.run('spa', 'Body Spa & Wellness', 'flower-2', 'Aromatherapy, destress massages & detoxifying body wraps');

  // Map category slugs to IDs
  const cats = db.prepare('SELECT id, slug FROM categories').all();
  const catMap = {};
  cats.forEach(c => { catMap[c.slug] = c.id; });

  // 2. Services
  const insertService = db.prepare(`
    INSERT INTO services (category_id, name, description, duration_min, price, is_popular, is_bridal, image_tag)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Hair Studio
  insertService.run(catMap['hair'], 'Precision Haircut & Blowdry', 'Customized face-framing cut with deep conditioning wash & signature blowout styling', 45, 650, 1, 0, 'hair_cut');
  insertService.run(catMap['hair'], 'Botoplex Hair Spa & Repair', 'Advanced protein restoration formula that eliminates frizz and restores silky shine', 60, 1499, 1, 0, 'hair_spa');
  insertService.run(catMap['hair'], 'Keratin Ultra Smoothening', 'Long-lasting frizz control, mirror-like gloss and manageable silk hair for 6 months', 150, 4499, 1, 0, 'keratin');
  insertService.run(catMap['hair'], 'Balayage & Global Fashion Color', 'Seamless sun-kissed gradient or rich tone-on-tone ammonia-free L\'Oreal coloring', 120, 3299, 0, 0, 'hair_color');
  insertService.run(catMap['hair'], 'Root Touch-Up & Scalp Nourish', '100% grey coverage with organic argan oil scalp barrier protection', 50, 899, 0, 0, 'hair_roots');
  insertService.run(catMap['hair'], 'Anti-Dandruff Intensive Treatment', 'Zinc-pyrithione therapeutic wash with purifying scrub and calming steam', 45, 999, 0, 0, 'scalp_care');

  // Skin & Facials
  insertService.run(catMap['skin'], 'Hydra Dew Instant Glow Facial', '9-step deep pore cleansing, oxygen water peel, ultrasound serum infusion & cooling mask', 60, 1899, 1, 0, 'hydra_facial');
  insertService.run(catMap['skin'], 'O3+ Bridal Radiance Facial', 'Whitening and brightening oxygen-infused luxury facial for luminous, flawless glass skin', 75, 2499, 1, 1, 'o3_facial');
  insertService.run(catMap['skin'], 'Organic D-Tan & Deep Cleanup', 'Natural fruit acid and milk peptide formula to remove sun tan and extract blackheads', 40, 799, 1, 0, 'dtan_cleanup');
  insertService.run(catMap['skin'], 'Gold Collagen Anti-Aging Facial', '24K bio-gold leaves with tightening peptide peel-off mask for fine lines & firming', 65, 2199, 0, 0, 'gold_facial');
  insertService.run(catMap['skin'], 'Charcoal Detox Pore Purifier', 'Activated bamboo charcoal mask for oily, pollution-stressed, acne-prone skin', 45, 1199, 0, 0, 'charcoal_facial');
  insertService.run(catMap['skin'], 'Full Face Threading & Brow Shaping', 'Painless threading technique with organic cotton thread and soothing aloe vera ice rub', 20, 180, 0, 0, 'threading');

  // Hands & Feet (Nails)
  insertService.run(catMap['nails'], 'Rose Petal Aroma Spa Pedicure', 'Warm Epsom salt bubble soak, exfoliating rose scrub, callus buffing & lavender massage', 50, 899, 1, 0, 'spa_pedicure');
  insertService.run(catMap['nails'], 'Classic Hydrating Manicure', 'Cuticle detailing, botanical cream massage, nail shaping and high-gloss gel finish', 40, 599, 0, 0, 'classic_manicure');
  insertService.run(catMap['nails'], 'Gel Nail Extensions & Custom Art', 'Sculpted acrylic/gel tips with ombre chrome or hand-painted botanical motifs', 90, 1799, 1, 0, 'gel_nails');
  insertService.run(catMap['nails'], 'Warm Paraffin Wax Foot Therapy', 'Deep moisture thermal bootie treatment that soothes cracked heels and dry feet', 35, 699, 0, 0, 'paraffin');

  // Bridal & Groom
  insertService.run(catMap['bridal'], 'Signature South Indian Bridal Makeover', 'Flawless HD makeup, traditional silk saree draping, authentic floral veni styling & jewelry setting', 180, 11999, 1, 1, 'bridal_south');
  insertService.run(catMap['bridal'], 'Modern Reception Glam & Hair Updo', 'Waterproof airbrush makeup, Hollywood glam curls, lashes and shimmering contouring', 150, 9999, 1, 1, 'reception_glam');
  insertService.run(catMap['bridal'], 'Groom Dapper Makeover & Styling', 'Beard contouring, beard spa, face brighten-up, hair styling and matte complexion finishing', 90, 3999, 1, 0, 'groom_makeover');
  insertService.run(catMap['bridal'], 'Complete 30-Day Pre-Bridal Countdown', 'Comprehensive package: 3 facials, full body polish, Brazilian waxing, hair spa & nail studio', 360, 15999, 1, 1, 'prebridal_30');

  // Body Spa & Wellness
  insertService.run(catMap['spa'], 'Swedish Relaxation Full Body Massage', 'Long fluid strokes with warm sweet almond oil to release muscular stress and improve sleep', 60, 1999, 1, 0, 'swedish_spa');
  insertService.run(catMap['spa'], 'Deep Tissue Therapeutic Massage', 'Firm targeted pressure on trigger points to eliminate chronic neck, back and shoulder knots', 60, 2299, 0, 0, 'deep_tissue');
  insertService.run(catMap['spa'], 'Herbal Body Scrub & Glow Polish', 'Walnut shell & sandalwood exfoliation followed by floral steam and moisturizing milk veil', 50, 1699, 0, 0, 'body_polish');

  // 3. Stylists
  const insertStylist = db.prepare(`
    INSERT INTO stylists (name, title, rating, experience_years, specialty, avatar_initials)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  insertStylist.run('Ananya Sharma', 'Master Hair Stylist & Creative Director', 4.9, 9, 'Keratin, Balayage & Precision Cuts', 'AS');
  insertStylist.run('Priya Nair', 'Lead Bridal Aesthetician', 5.0, 11, 'HD Airbrush Makeup & Saree Draping', 'PN');
  insertStylist.run('Rajesh Kumar', 'Senior Hair & Beard Specialist', 4.8, 7, 'Men\'s Styling, Scalp Therapy & Fades', 'RK');
  insertStylist.run('Meera Krishnan', 'Certified Skin & Holistic Spa Therapist', 4.9, 8, 'Hydra Facials, Reflexology & Swedish Spa', 'MK');

  // 4. Real Promotional Offers & Combos from Salon Flyers
  try { db.exec("ALTER TABLE packages ADD COLUMN image_url TEXT;"); } catch (e) {}
  try { db.exec("ALTER TABLE packages ADD COLUMN category TEXT DEFAULT 'general';"); } catch (e) {}

  db.exec("DELETE FROM packages"); // Refresh packages to match real flyers

  const insertPackage = db.prepare(`
    INSERT INTO packages (title, badge, original_price, offer_price, discount_pct, description, includes_json, image_url, category)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertPackage.run(
    'Gents Hair Cut (Ad Offer)',
    'Show Ad & Claim ₹150',
    350,
    150,
    57,
    'Show this advertisement poster at our Sundarapuram salon reception and get your precision haircut for just ₹150.',
    JSON.stringify([
      'Precision Men\'s Haircut',
      'Beard Line & Neck Shave',
      'Show Ad at Reception to Claim',
      'Valid at Sundarapuram Branch'
    ]),
    'offers/gents-haircut-150.jpg',
    'mens'
  );

  insertPackage.run(
    'Men\'s Combo 01: Cut + Head Massage',
    'Mon to Fri Offer',
    1100,
    599,
    45,
    'Look sharp and feel refreshed with a master haircut paired with our deep herbal head massage.',
    JSON.stringify([
      'Precision Hair Cut & Style',
      'Relaxing Head Massage (20 mins)',
      'Conditioning Hair Wash & Blowdry',
      'Valid Monday to Friday'
    ]),
    'offers/mens-combos.jpg',
    'mens'
  );

  insertPackage.run(
    'Men\'s Combo 02: Cut + Beard + Fruit Facial',
    'Best Value Combo',
    1800,
    999,
    44,
    'The ultimate grooming trio for gentlemen. Complete haircut, sharp beard trim, and revitalizing fruit glow facial.',
    JSON.stringify([
      'Precision Hair Cut',
      'Beard Trim & Shape Contouring',
      'Skin Refreshing Fruit Facial',
      'Deep Cleansing & Steam'
    ]),
    'offers/mens-combos.jpg',
    'mens'
  );

  insertPackage.run(
    'Hydra Facial Festival Special',
    'Save ₹1,500',
    3500,
    1999,
    43,
    'This festival, your skin deserves more love. Deep cleanse, ultrasound hydration, and healthy radiant glow.',
    JSON.stringify([
      'Deep Cleanses Pores & Blackheads',
      'Removes Dead Skin Cells',
      'Hydrates & Nourishes with Bio Serums',
      'Healthy Glowing Glass Skin Finish'
    ]),
    'offers/hydra-facial-1999.jpg',
    'skin'
  );

  insertPackage.run(
    'Botox Youth Treatment Festival Offer',
    'Youthful Radiance',
    6500,
    3999,
    38,
    'Choose a younger, fresher you this festive season. Rejuvenating therapy that smoothens fine lines and restores youth.',
    JSON.stringify([
      'Reduces Expression Fine Lines',
      'Smoothens Wrinkles & Texture',
      'Gives a Youthful Lifted Look',
      'Natural & Refreshed Complexion'
    ]),
    'offers/botox-offer-3999.jpg',
    'skin'
  );

  insertPackage.run(
    'Women\'s Festival Care & Free Add-Ons',
    'Free Add-on Deals',
    2800,
    1499,
    46,
    'Pamper yourself this festive season with exclusive complimentary services with every service booked.',
    JSON.stringify([
      'Hair Spa (Free U Cut Included)',
      'Layer Cut (Free Head Massage)',
      'Facial ₹1500+ (Free Face De-Tan)',
      'Wax Full Arms/Legs (Free Eyebrows)'
    ]),
    'offers/festival-combos.jpg',
    'womens'
  );

  insertPackage.run(
    'Kids Hair Cut & Gentle Styling',
    'Happy Kids, Happy Hair',
    400,
    250,
    37,
    'Stylish looks for little smiles. Safe, sanitized, and gentle haircuts in a fun, tear-free environment.',
    JSON.stringify([
      'Trendy Kids Haircuts',
      'Safe & 100% Sanitized Tools',
      'Comfortable Patient Stylists',
      'Gentle Baby Wash & Fun Style'
    ]),
    'offers/kids-haircut.jpg',
    'kids'
  );

  // 5. Reviews
  const insertReview = db.prepare(`
    INSERT INTO reviews (customer_name, rating, comment, service_name)
    VALUES (?, ?, ?, ?)
  `);
  insertReview.run('Divya Ramachandran', 5, 'SJ Naaturals gave me the bridal makeup of my dreams! Priya Nair was so patient and matched my South Indian silk saree colors perfectly. Everyone at the wedding kept complimenting my skin glow.', 'Signature South Indian Bridal Makeover');
  insertReview.run('Karthik Venkat', 5, 'Best hair salon experience in the city. Ananya did my haircut and beard contouring with extreme attention to detail. Super hygienic salon, single-use towels, and very courteous staff.', 'Precision Haircut & Blowdry');
  insertReview.run('Sneha Patel', 5, 'Their Hydra Dew Facial gave me instant glass skin! No redness at all. The price is much more reasonable than other high-end salons, but the quality is 10/10.', 'Hydra Dew Instant Glow Facial');
  insertReview.run('Pooja Sundaram', 5, 'I took the Festive Glow Combo yesterday. The Rose Petal pedicure and hair spa was so relaxing. Booking through their website was seamless and I got a WhatsApp confirmation within seconds!', 'Festive Glow & Pamper Combo');

  console.log('✅ Seeding completed successfully!');
}

// Data Queries
const queries = {
  getCategories: () => db.prepare('SELECT * FROM categories ORDER BY id ASC').all(),
  
  getServices: (categorySlug = null, search = null) => {
    let sql = `
      SELECT s.*, c.name as category_name, c.slug as category_slug
      FROM services s
      JOIN categories c ON s.category_id = c.id
      WHERE 1=1
    `;
    const params = [];
    if (categorySlug && categorySlug !== 'all') {
      sql += ' AND c.slug = ?';
      params.push(categorySlug);
    }
    if (search) {
      sql += ' AND (s.name LIKE ? OR s.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    sql += ' ORDER BY s.is_popular DESC, s.price ASC';
    return db.prepare(sql).all(...params);
  },

  getStylists: () => db.prepare('SELECT * FROM stylists WHERE is_active = 1').all(),

  getPackages: () => {
    const list = db.prepare('SELECT * FROM packages ORDER BY id ASC').all();
    return list.map(p => ({
      ...p,
      includes: JSON.parse(p.includes_json || '[]')
    }));
  },

  getReviews: () => db.prepare('SELECT * FROM reviews ORDER BY id DESC LIMIT 15').all(),

  addReview: (customer_name, rating, comment, service_name) => {
    const stmt = db.prepare(`
      INSERT INTO reviews (customer_name, rating, comment, service_name)
      VALUES (?, ?, ?, ?)
    `);
    const res = stmt.run(customer_name, rating, comment, service_name || 'Salon Experience');
    return { id: res.lastInsertRowid };
  },

  createBooking: (bookingData) => {
    const {
      customer_name,
      customer_phone,
      customer_email,
      service_ids,
      stylist_id,
      booking_date,
      time_slot,
      notes
    } = bookingData;

    // Fetch services to calculate amount and duration
    const placeholders = service_ids.map(() => '?').join(',');
    const services = db.prepare(`SELECT id, name, price, duration_min FROM services WHERE id IN (${placeholders})`).all(...service_ids);

    const total_amount = services.reduce((sum, s) => sum + s.price, 0);
    const total_duration_min = services.reduce((sum, s) => sum + s.duration_min, 0);
    const service_names_text = services.map(s => s.name).join(', ');

    // Generate readable code e.g. SJN-2026-4821
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const booking_code = `SJN-${new Date().getFullYear()}-${randomSuffix}`;

    const stmt = db.prepare(`
      INSERT INTO bookings (
        booking_code, customer_name, customer_phone, customer_email,
        service_ids_json, service_names_text, total_amount, total_duration_min,
        stylist_id, booking_date, time_slot, notes, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'CONFIRMED')
    `);

    const result = stmt.run(
      booking_code,
      customer_name,
      customer_phone,
      customer_email || '',
      JSON.stringify(service_ids),
      service_names_text,
      total_amount,
      total_duration_min,
      stylist_id || null,
      booking_date,
      time_slot,
      notes || ''
    );

    return {
      id: result.lastInsertRowid,
      booking_code,
      customer_name,
      customer_phone,
      services,
      total_amount,
      total_duration_min,
      booking_date,
      time_slot,
      status: 'CONFIRMED'
    };
  },

  getAllBookings: (statusFilter = null) => {
    let sql = `
      SELECT b.*, st.name as stylist_name
      FROM bookings b
      LEFT JOIN stylists st ON b.stylist_id = st.id
      WHERE 1=1
    `;
    const params = [];
    if (statusFilter && statusFilter !== 'ALL') {
      sql += ' AND b.status = ?';
      params.push(statusFilter);
    }
    sql += ' ORDER BY b.id DESC';
    return db.prepare(sql).all(...params);
  },

  updateBookingStatus: (id, newStatus) => {
    const valid = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];
    if (!valid.includes(newStatus)) {
      throw new Error('Invalid status');
    }
    const stmt = db.prepare('UPDATE bookings SET status = ? WHERE id = ?');
    stmt.run(newStatus, id);
    return { success: true, id, status: newStatus };
  },

  deleteBooking: (id) => {
    db.prepare('DELETE FROM bookings WHERE id = ?').run(id);
    return { success: true, id };
  },

  resetAllBookings: () => {
    db.prepare('DELETE FROM bookings').run();
    try {
      db.prepare("DELETE FROM sqlite_sequence WHERE name = 'bookings'").run();
    } catch(e) {}
    return { success: true };
  },

  getStats: () => {
    const totalBookings = db.prepare('SELECT COUNT(*) as count FROM bookings').get().count;
    const confirmedCount = db.prepare("SELECT COUNT(*) as count FROM bookings WHERE status = 'CONFIRMED'").get().count;
    const completedCount = db.prepare("SELECT COUNT(*) as count FROM bookings WHERE status = 'COMPLETED'").get().count;
    const revenue = db.prepare("SELECT SUM(total_amount) as total FROM bookings WHERE status != 'CANCELLED'").get().total || 0;
    const serviceCount = db.prepare('SELECT COUNT(*) as count FROM services').get().count;

    return {
      totalBookings,
      confirmedCount,
      completedCount,
      revenue,
      serviceCount
    };
  }
};

// Auto-run schema
initSchema();

module.exports = {
  db,
  queries
};
