const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const { queries } = require('./database.js');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon'
};

// Helper to send JSON responses
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
}

// Helper to parse JSON body
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 1e6) { // 1MB limit
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

// Create HTTP server
const server = http.createServer(async (req, res) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // -------------------------------------------------------------
  // API ROUTES
  // -------------------------------------------------------------
  if (pathname.startsWith('/api/')) {
    try {
      // 1. GET Categories
      if (req.method === 'GET' && pathname === '/api/categories') {
        const categories = queries.getCategories();
        return sendJSON(res, 200, { success: true, data: categories });
      }

      // 2. GET Services
      if (req.method === 'GET' && pathname === '/api/services') {
        const category = parsedUrl.searchParams.get('category');
        const search = parsedUrl.searchParams.get('search');
        const services = queries.getServices(category, search);
        return sendJSON(res, 200, { success: true, data: services });
      }

      // 3. GET Stylists
      if (req.method === 'GET' && pathname === '/api/stylists') {
        const stylists = queries.getStylists();
        return sendJSON(res, 200, { success: true, data: stylists });
      }

      // 4. GET Packages
      if (req.method === 'GET' && pathname === '/api/packages') {
        const packages = queries.getPackages();
        return sendJSON(res, 200, { success: true, data: packages });
      }

      // 5. GET & POST Reviews
      if (req.method === 'GET' && pathname === '/api/reviews') {
        const reviews = queries.getReviews();
        return sendJSON(res, 200, { success: true, data: reviews });
      }

      if (req.method === 'POST' && pathname === '/api/reviews') {
        const body = await parseBody(req);
        if (!body.customer_name || !body.rating || !body.comment) {
          return sendJSON(res, 400, { success: false, error: 'Customer name, rating, and comment are required' });
        }
        const created = queries.addReview(body.customer_name, Number(body.rating), body.comment, body.service_name);
        return sendJSON(res, 201, { success: true, message: 'Review added', data: created });
      }

      // 6. POST Bookings
      if (req.method === 'POST' && pathname === '/api/bookings') {
        const body = await parseBody(req);
        if (!body.service_ids || !Array.isArray(body.service_ids) || !body.service_ids.length) {
          body.service_ids = [1];
        }
        const { customer_name, customer_phone, service_ids, booking_date, time_slot } = body;

        if (!customer_name || !customer_phone || !booking_date || !time_slot) {
          return sendJSON(res, 400, {
            success: false,
            error: 'Please provide customer name, phone, date, and time slot.'
          });
        }

        const booking = queries.createBooking(body);

        // Generate WhatsApp notification link
        const salonPhone = '919443846106';
        const waText = encodeURIComponent(
          `✨ *SJ Naaturals - Essential Unisex Exclusive Salon*\n` +
          `📍 *Branch:* 154, Suguna Complex, Pollachi Main Rd, Sundarapuram, Coimbatore\n` +
          `━━━━━━━━━━━━━━━━━━\n` +
          `• *Booking ID:* ${booking.booking_code}\n` +
          `• *Client Name:* ${booking.customer_name}\n` +
          `• *Date & Time:* ${booking.booking_date} at ${booking.time_slot}\n` +
          `• *Services:* ${booking.services.map(s => s.name).join(', ')}\n` +
          `• *Total Payable:* ₹${booking.total_amount.toLocaleString('en-IN')}\n` +
          `• *Estimated Duration:* ${booking.total_duration_min} mins\n` +
          `━━━━━━━━━━━━━━━━━━\n` +
          `Thank you for booking with SJ Naaturals! Looking forward to welcoming you.`
        );
        const whatsappUrl = `https://wa.me/${salonPhone}?text=${waText}`;

        return sendJSON(res, 201, {
          success: true,
          message: 'Appointment booked successfully!',
          data: {
            ...booking,
            whatsapp_url: whatsappUrl
          }
        });
      }

      // 7. GET Admin Bookings
      if (req.method === 'GET' && pathname === '/api/admin/bookings') {
        const status = parsedUrl.searchParams.get('status');
        const bookings = queries.getAllBookings(status);
        return sendJSON(res, 200, { success: true, data: bookings });
      }

      // 8. PATCH Admin Update Booking Status
      if (req.method === 'PATCH' && pathname.startsWith('/api/admin/bookings/')) {
        const bookingId = parseInt(pathname.replace('/api/admin/bookings/', ''), 10);
        if (isNaN(bookingId)) {
          return sendJSON(res, 400, { success: false, error: 'Invalid booking ID' });
        }
        const body = await parseBody(req);
        if (!body.status) {
          return sendJSON(res, 400, { success: false, error: 'Status is required' });
        }
        const updated = queries.updateBookingStatus(bookingId, body.status);
        return sendJSON(res, 200, { success: true, data: updated });
      }

      // 8b. DELETE Admin Delete Booking
      if (req.method === 'DELETE' && pathname.startsWith('/api/admin/bookings/')) {
        const bookingId = parseInt(pathname.replace('/api/admin/bookings/', ''), 10);
        if (isNaN(bookingId)) {
          return sendJSON(res, 400, { success: false, error: 'Invalid booking ID' });
        }
        queries.deleteBooking(bookingId);
        return sendJSON(res, 200, { success: true, id: bookingId });
      }

      // 8c. POST Admin Reset All Bookings
      if (req.method === 'POST' && pathname === '/api/admin/bookings/reset') {
        queries.resetAllBookings();
        return sendJSON(res, 200, { success: true, message: 'All bookings reset to zero' });
      }

      // 9. GET Admin Stats
      if (req.method === 'GET' && pathname === '/api/admin/stats') {
        const stats = queries.getStats();
        return sendJSON(res, 200, { success: true, data: stats });
      }

      return sendJSON(res, 404, { success: false, error: 'API endpoint not found' });
    } catch (apiErr) {
      console.error('API Error:', apiErr);
      return sendJSON(res, 500, { success: false, error: apiErr.message || 'Server error' });
    }
  }

  // -------------------------------------------------------------
  // STATIC FILE SERVING
  // -------------------------------------------------------------
  let safePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);

  // Security check to avoid directory traversal
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Access Denied');
    return;
  }

  // Check if file exists
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback to index.html for SPA routing
      const indexHtml = path.join(PUBLIC_DIR, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(indexHtml).pipe(res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
      }
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

let currentPort = parseInt(PORT, 10);

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`⚠️ Port ${currentPort} is already in use by another instance. Switching to port ${currentPort + 1}...`);
    currentPort++;
    setTimeout(() => {
      server.listen(currentPort);
    }, 200);
  } else {
    console.error('Server error:', err);
  }
});

server.listen(currentPort, () => {
  console.log(`🌸 SJ Naaturals Salon Server running at http://localhost:${currentPort}`);
  console.log(`📱 REST API and Web Interface is live!`);
});

module.exports = server;
