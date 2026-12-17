const fs = require('node:fs');
const https = require('node:https');
const path = require('node:path');

const { getCloudflareAuth } = require('./cloudflare-config');

const { accountId, email, apiKey } = getCloudflareAuth();
const scriptName = 'sj-naaturals';
const dbId = '12943e1f-d086-4d4e-a1cc-98a12b7461ed';

const bundlePath = path.join(__dirname, 'dist/index.js');
const workerContent = fs.readFileSync(bundlePath, 'utf-8');

const boundary = '---------------------------' + Date.now().toString(16);

const metadata = {
  main_module: 'index.js',
  compatibility_date: '2024-11-01',
  bindings: [
    {
      type: 'd1',
      name: 'DB',
      id: dbId
    },
    {
      type: 'kv_namespace',
      name: 'MEDIA',
      namespace_id: '744ed576605d406aaf616737e0622d5b'
    }
  ]
};

let multipart = '';
multipart += '--' + boundary + '\r\n';
multipart += 'Content-Disposition: form-data; name="metadata"\r\n';
multipart += 'Content-Type: application/json\r\n\r\n';
multipart += JSON.stringify(metadata) + '\r\n';

multipart += '--' + boundary + '\r\n';
multipart += 'Content-Disposition: form-data; name="index.js"; filename="index.js"\r\n';
multipart += 'Content-Type: application/javascript+module\r\n\r\n';
multipart += workerContent + '\r\n';
multipart += '--' + boundary + '--\r\n';

console.log('🚀 Deploying SJ Naaturals Worker to Cloudflare Edge...');

const req = https.request({
  hostname: 'api.cloudflare.com',
  path: `/client/v4/accounts/${accountId}/workers/scripts/${scriptName}`,
  method: 'PUT',
  headers: {
    'X-Auth-Email': email,
    'X-Auth-Key': apiKey,
    'Content-Type': `multipart/form-data; boundary=${boundary}`,
    'Content-Length': Buffer.byteLength(multipart)
  }
}, res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      if (!parsed.success) {
        console.error('❌ Deployment Failed:', JSON.stringify(parsed.errors));
        process.exit(1);
      }

      console.log('✅ Worker Script successfully uploaded and bound to Cloudflare D1!');

      // Enable the workers.dev subdomain route
      console.log('🌐 Activating public subdomain on karthicktarun2.workers.dev...');
      const subReq = https.request({
        hostname: 'api.cloudflare.com',
        path: `/client/v4/accounts/${accountId}/workers/scripts/${scriptName}/subdomain`,
        method: 'POST',
        headers: {
          'X-Auth-Email': email,
          'X-Auth-Key': apiKey,
          'Content-Type': 'application/json'
        }
      }, subRes => {
        let subData = '';
        subRes.on('data', chunk => subData += chunk);
        subRes.on('end', () => {
          console.log('\n🎉 ========================================================');
          console.log('🎉 SJ NAATURALS IS OFFICIALLY LIVE ON CLOUDFLARE EDGE!');
          console.log('👉 URL: https://sj-naaturals.karthicktarun2.workers.dev');
          console.log('🎉 ========================================================\n');
        });
      });
      subReq.write(JSON.stringify({ enabled: true }));
      subReq.end();
    } catch (e) {
      console.error('Error parsing response:', data);
    }
  });
});

req.on('error', err => console.error('Upload network error:', err));
req.write(multipart);
req.end();
