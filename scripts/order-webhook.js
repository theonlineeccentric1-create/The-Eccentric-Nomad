// Example: simple Express webhook to receive order notifications from Shopify and forward entitlements to community backend

const express = require('express');
const crypto = require('crypto');
const fetch = require('node-fetch');

const SHOPIFY_WEBHOOK_SECRET = process.env.SHOPIFY_WEBHOOK_SECRET; // set in env
const COMMUNITY_API_URL = process.env.COMMUNITY_API_URL; // your backend
const COMMUNITY_API_KEY = process.env.COMMUNITY_API_KEY; // keep secret

const app = express();
app.use(express.raw({ type: 'application/json' }));

function verifyShopifyWebhook(req) {
  const hmac = req.get('X-Shopify-Hmac-Sha256');
  const generated = crypto.createHmac('sha256', SHOPIFY_WEBHOOK_SECRET).update(req.body).digest('base64');
  return generated === hmac;
}

app.post('/webhooks/orders/create', async (req, res) => {
  try {
    if (!verifyShopifyWebhook(req)) return res.status(401).send('Invalid HMAC');

    const order = JSON.parse(req.body.toString('utf8'));

    // Extract membership line items by product handle or metafield
    const membershipItems = order.line_items.filter(item => {
      const handle = item.sku || (item.product_id && String(item.product_id));
      // Replace this with your membership identifier logic (tags, metafields)
      return item.tags && item.tags.includes('membership');
    });

    // Build payload for community backend
    const payload = {
      order_id: order.id,
      customer_email: order.email,
      items: order.line_items.map(li => ({ title: li.title, sku: li.sku, quantity: li.quantity }))
    };

    // Call community API to grant entitlements
    await fetch(`${COMMUNITY_API_URL}/entitlements/grant`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${COMMUNITY_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    res.status(200).send('OK');
  } catch (err) {
    console.error('webhook error', err);
    res.status(500).send('Error');
  }
});

module.exports = app;
