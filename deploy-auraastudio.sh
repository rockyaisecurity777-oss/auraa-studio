#!/usr/bin/env bash
# AURAA STUDIO — One-Click Cloudflare Pages Go-Live Script for auraastudio.in
# Usage: bash deploy-auraastudio.sh
set -euo pipefail

DOMAIN="auraastudio.in"
PROJECT="auraa-studio"

echo "🚀 AURAA STUDIO — One-Click Cloudflare Pages Deploy"
echo "---------------------------------------------------"
echo "1. Checking DNS for $DOMAIN..."
NS=$(dig +short "$DOMAIN" NS | tr '\n' ' ')
if [ -z "$NS" ]; then
  echo "   ⚠️  No nameservers detected yet for $DOMAIN."
  echo "   Buy $DOMAIN and add the 2 Cloudflare nameservers first."
else
  echo "   ✅ Active nameservers: $NS"
fi

echo ""
echo "2. Deploying latest site to Cloudflare Pages ($PROJECT)..."
npx -y wrangler pages deploy . --project-name="$PROJECT" --branch=main

echo ""
echo "✅ Deployed! Final 1-minute step in Cloudflare Dashboard:"
echo "   Workers & Pages → $PROJECT → Custom domains → Set up custom domain:"
echo "   Add: $DOMAIN  and  www.$DOMAIN"
echo "   SSL/TLS mode → Full (strict) + Always Use HTTPS"
echo ""
echo "🌐 Live URL once DNS propagates: https://$DOMAIN"
