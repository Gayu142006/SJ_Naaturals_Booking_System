#!/bin/bash
# SJ Naaturals - Automated Cloudflare Deployment Script

set -e

echo "🌸 Deploying SJ Naaturals to Cloudflare..."

# Export Cloudflare Token if provided
if [ -n "$CLOUDFLARE_API_TOKEN" ]; then
  echo "🔑 Using CLOUDFLARE_API_TOKEN from environment."
fi

echo "📦 Step 1: Checking Wrangler..."
if ! command -v wrangler &> /dev/null; then
  echo "Installing wrangler locally if not present..."
  npm install -D wrangler
fi

echo "🗄️ Step 2: Creating Cloudflare D1 Database (sj-naaturals-db)..."
npx wrangler d1 create sj-naaturals-db || true

echo "🌱 Step 3: Executing Database Schema & Seed Data in Cloudflare D1..."
npx wrangler d1 execute sj-naaturals-db --remote --file=./schema.sql

echo "🚀 Step 4: Deploying Full-Stack Pages & Edge API to Cloudflare..."
npx wrangler pages deploy public --project-name=sj-naaturals

echo "✅ SJ Naaturals is officially LIVE on Cloudflare Edge with global CDN, D1 Database, and REST API!"
