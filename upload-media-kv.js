const fs = require('node:fs');
const https = require('node:https');
const path = require('node:path');

const { getCloudflareAuth } = require('./cloudflare-config');

const { accountId, email, apiKey } = getCloudflareAuth();
const namespaceId = '744ed576605d406aaf616737e0622d5b';

const mediaDir = path.join(__dirname, 'public/media');
const cliArgs = process.argv.slice(2);
const files = cliArgs.length > 0 ? cliArgs : fs.readdirSync(mediaDir).filter(f => !f.startsWith('.'));

console.log(`📦 Found ${files.length} media files to upload to Cloudflare KV (SJ_MEDIA)...`);

function uploadFile(filename) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(mediaDir, filename);
    const fileBuf = fs.readFileSync(filePath);
    const contentType = filename.endsWith('.mp4') ? 'video/mp4' : (filename.endsWith('.pdf') ? 'application/pdf' : (filename.endsWith('.webp') ? 'image/webp' : 'image/jpeg'));

    console.log(`⬆️ Uploading ${filename} (${(fileBuf.length / 1024 / 1024).toFixed(2)} MB)...`);

    const req = https.request({
      hostname: 'api.cloudflare.com',
      path: `/client/v4/accounts/${accountId}/storage/kv/namespaces/${namespaceId}/values/${encodeURIComponent(filename)}`,
      method: 'PUT',
      headers: {
        'X-Auth-Email': email,
        'X-Auth-Key': apiKey,
        'Content-Type': contentType,
        'Content-Length': fileBuf.length
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.success) {
            console.log(`✅ Uploaded: ${filename}`);
            resolve(filename);
          } else {
            console.error(`❌ Failed ${filename}:`, parsed.errors);
            reject(new Error(JSON.stringify(parsed.errors)));
          }
        } catch (e) {
          console.error(`❌ Failed parsing response for ${filename}:`, data);
          reject(e);
        }
      });
    });

    req.on('error', err => {
      console.error(`❌ Network error for ${filename}:`, err.message);
      reject(err);
    });

    req.write(fileBuf);
    req.end();
  });
}

async function uploadAll() {
  for (const file of files) {
    try {
      await uploadFile(file);
    } catch (e) {
      console.error(`Stopping due to error on ${file}:`, e.message);
      process.exit(1);
    }
  }
  console.log('\n🎉 ALL MEDIA FILES SUCCESSFULLY UPLOADED TO CLOUDFLARE KV!');
}

uploadAll();
