/**
 * Cloudflare Pages Function - Full-Stack Edge API for SJ Naaturals
 * Connected to Cloudflare D1 Database (SQLite at the Edge)
 */

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;
  const db = env.DB; // Cloudflare D1 Database binding

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8'
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders, status: 204 });
  }

  try {
    // 1. GET /api/categories
    if (pathname === '/api/categories' && request.method === 'GET') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);
      const { results } = await db.prepare('SELECT * FROM categories ORDER BY id ASC').all();
      return jsonResponse({ success: true, data: results }, corsHeaders);
    }

    // 2. GET /api/services
    if (pathname === '/api/services' && request.method === 'GET') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);
      const category = url.searchParams.get('category');
      const search = url.searchParams.get('search');

      let query = `
        SELECT s.*, c.name as category_name, c.slug as category_slug
        FROM services s
        JOIN categories c ON s.category_id = c.id
        WHERE 1=1
      `;
      const binds = [];
      if (category && category !== 'all') {
        query += ' AND c.slug = ?';
        binds.push(category);
      }
      if (search) {
        query += ' AND (s.name LIKE ? OR s.description LIKE ?)';
        binds.push(`%${search}%`, `%${search}%`);
      }
      query += ' ORDER BY s.is_popular DESC, s.price ASC';

      const { results } = await db.prepare(query).bind(...binds).all();
      return jsonResponse({ success: true, data: results }, corsHeaders);
    }

    // 3. GET /api/stylists
    if (pathname === '/api/stylists' && request.method === 'GET') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);
      const { results } = await db.prepare('SELECT * FROM stylists WHERE is_active = 1').all();
      return jsonResponse({ success: true, data: results }, corsHeaders);
    }

    // 4. GET /api/packages
    if (pathname === '/api/packages' && request.method === 'GET') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);
      const { results } = await db.prepare('SELECT * FROM packages ORDER BY id ASC').all();
      const mapped = results.map(p => ({
        ...p,
        includes: JSON.parse(p.includes_json || '[]')
      }));
      return jsonResponse({ success: true, data: mapped }, corsHeaders);
    }

    // 5. GET & POST /api/reviews
    if (pathname === '/api/reviews') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);

      if (request.method === 'GET') {
        const { results } = await db.prepare('SELECT * FROM reviews ORDER BY id DESC LIMIT 15').all();
        return jsonResponse({ success: true, data: results }, corsHeaders);
      }

      if (request.method === 'POST') {
        const body = await request.json();
        const { customer_name, rating, comment, service_name } = body;
        if (!customer_name || !rating || !comment) {
          return jsonResponse({ success: false, error: 'Missing required review fields' }, corsHeaders, 400);
        }

        await db.prepare(`
          INSERT INTO reviews (customer_name, rating, comment, service_name)
          VALUES (?, ?, ?, ?)
        `).bind(customer_name, Number(rating), comment, service_name || 'Salon Visit').run();

        return jsonResponse({ success: true, message: 'Review saved!' }, corsHeaders, 201);
      }
    }

    // 6. POST /api/bookings
    if (pathname === '/api/bookings' && request.method === 'POST') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);
      const body = await request.json();
      const { customer_name, customer_phone, customer_email, service_ids, stylist_id, booking_date, time_slot, notes } = body;

      if (!customer_name || !customer_phone || !service_ids || !service_ids.length || !booking_date || !time_slot) {
        return jsonResponse({ success: false, error: 'Missing booking details' }, corsHeaders, 400);
      }

      const placeholders = service_ids.map(() => '?').join(',');
      const { results: services } = await db.prepare(`SELECT id, name, price, duration_min FROM services WHERE id IN (${placeholders})`).bind(...service_ids).all();

      const total_amount = services.reduce((sum, s) => sum + s.price, 0);
      const total_duration_min = services.reduce((sum, s) => sum + s.duration_min, 0);
      const service_names_text = services.map(s => s.name).join(', ');

      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const booking_code = `SJN-${new Date().getFullYear()}-${randomSuffix}`;

      await db.prepare(`
        INSERT INTO bookings (
          booking_code, customer_name, customer_phone, customer_email,
          service_ids_json, service_names_text, total_amount, total_duration_min,
          stylist_id, booking_date, time_slot, notes, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'CONFIRMED')
      `).bind(
        booking_code, customer_name, customer_phone, customer_email || '',
        JSON.stringify(service_ids), service_names_text, total_amount, total_duration_min,
        stylist_id || null, booking_date, time_slot, notes || ''
      ).run();

      const salonPhone = '919876543210';
      const waText = encodeURIComponent(
        `✨ *SJ Naaturals - Essential Unisex Exclusive Salon*\n` +
        `📍 *Branch:* 154, Suguna Complex, Pollachi Main Rd, Sundarapuram, Coimbatore\n` +
        `━━━━━━━━━━━━━━━━━━\n` +
        `• *Booking ID:* ${booking_code}\n` +
        `• *Client Name:* ${customer_name}\n` +
        `• *Date & Time:* ${booking_date} at ${time_slot}\n` +
        `• *Services:* ${service_names_text}\n` +
        `• *Total Payable:* ₹${total_amount.toLocaleString('en-IN')}\n` +
        `• *Estimated Duration:* ${total_duration_min} mins\n` +
        `━━━━━━━━━━━━━━━━━━\n` +
        `Thank you for booking with SJ Naaturals!`
      );
      const whatsapp_url = `https://wa.me/${salonPhone}?text=${waText}`;

      return jsonResponse({
        success: true,
        message: 'Appointment booked successfully!',
        data: {
          booking_code,
          customer_name,
          customer_phone,
          services,
          total_amount,
          total_duration_min,
          booking_date,
          time_slot,
          whatsapp_url
        }
      }, corsHeaders, 201);
    }

    // 7. GET /api/admin/stats
    if (pathname === '/api/admin/stats' && request.method === 'GET') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);

      const totalBookings = (await db.prepare('SELECT COUNT(*) as count FROM bookings').first())?.count || 0;
      const confirmedCount = (await db.prepare("SELECT COUNT(*) as count FROM bookings WHERE status = 'CONFIRMED'").first())?.count || 0;
      const completedCount = (await db.prepare("SELECT COUNT(*) as count FROM bookings WHERE status = 'COMPLETED'").first())?.count || 0;
      const revenue = (await db.prepare("SELECT SUM(total_amount) as total FROM bookings WHERE status != 'CANCELLED'").first())?.total || 0;
      const serviceCount = (await db.prepare('SELECT COUNT(*) as count FROM services').first())?.count || 0;

      return jsonResponse({
        success: true,
        data: { totalBookings, confirmedCount, completedCount, revenue, serviceCount }
      }, corsHeaders);
    }

    // 8. GET /api/admin/bookings
    if (pathname === '/api/admin/bookings' && request.method === 'GET') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);
      const status = url.searchParams.get('status');

      let query = `
        SELECT b.*, st.name as stylist_name
        FROM bookings b
        LEFT JOIN stylists st ON b.stylist_id = st.id
        WHERE 1=1
      `;
      const binds = [];
      if (status && status !== 'ALL') {
        query += ' AND b.status = ?';
        binds.push(status);
      }
      query += ' ORDER BY b.id DESC';

      const { results } = await db.prepare(query).bind(...binds).all();
      return jsonResponse({ success: true, data: results }, corsHeaders);
    }

    // 9. PATCH /api/admin/bookings/:id
    if (pathname.startsWith('/api/admin/bookings/') && request.method === 'PATCH') {
      if (!db) return jsonResponse({ success: false, error: 'Database binding DB not found' }, corsHeaders, 500);
      const id = parseInt(pathname.replace('/api/admin/bookings/', ''), 10);
      const body = await request.json();
      await db.prepare('UPDATE bookings SET status = ? WHERE id = ?').bind(body.status, id).run();
      return jsonResponse({ success: true, id, status: body.status }, corsHeaders);
    }

    return jsonResponse({ success: false, error: 'Endpoint not found' }, corsHeaders, 404);
  } catch (err) {
    return jsonResponse({ success: false, error: err.message }, corsHeaders, 500);
  }
}

function jsonResponse(data, headers, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers
  });
}
