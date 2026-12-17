const https = require('node:https');

const { getCloudflareAuth } = require('./cloudflare-config');

const { accountId, email, apiKey } = getCloudflareAuth();
const dbUuid = '12943e1f-d086-4d4e-a1cc-98a12b7461ed';

function query(sql, params = []) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({ sql, params });
    const req = https.request({
      hostname: 'api.cloudflare.com',
      path: `/client/v4/accounts/${accountId}/d1/database/${dbUuid}/query`,
      method: 'POST',
      headers: {
        'X-Auth-Email': email,
        'X-Auth-Key': apiKey,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve({ raw: data });
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

(async () => {
  console.log('🔄 Syncing Cloudflare D1 with latest promotional flyers...');
  await query('ALTER TABLE packages ADD COLUMN image_url TEXT;').catch(() => {});
  await query('ALTER TABLE packages ADD COLUMN category TEXT DEFAULT "general";').catch(() => {});
  await query('DELETE FROM packages');

  const packages = [
    [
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
    ],
    [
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
    ],
    [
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
    ],
    [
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
    ],
    [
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
    ],
    [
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
    ],
    [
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
    ]
  ];

  for (const p of packages) {
    const res = await query(
      'INSERT INTO packages (title, badge, original_price, offer_price, discount_pct, description, includes_json, image_url, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      p
    );
    console.log('✅ Inserted into D1:', p[0], res.success ? 'OK' : JSON.stringify(res.errors));
  }

  const check = await query('SELECT COUNT(*) as count FROM packages');
  console.log('🎉 Total packages in Cloudflare D1:', check.result[0].results[0].count);
})();
