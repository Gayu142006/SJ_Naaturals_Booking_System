const fs = require('node:fs');
const path = require('node:path');

/**
 * Loads key=value pairs from a local .env file into process.env if not already set.
 */
function loadDotEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

/**
 * Returns Cloudflare account credentials from environment variables (or .env).
 */
function getCloudflareAuth() {
  loadDotEnv();
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || '20dcffe546db627133b1b2c207071188';
  const email = process.env.CLOUDFLARE_EMAIL;
  const apiKey = process.env.CLOUDFLARE_API_KEY;

  if (!email || !apiKey) {
    throw new Error(
      'Missing CLOUDFLARE_EMAIL or CLOUDFLARE_API_KEY. Set them in your environment or in a local .env file.'
    );
  }

  return { accountId, email, apiKey };
}

module.exports = { getCloudflareAuth };

