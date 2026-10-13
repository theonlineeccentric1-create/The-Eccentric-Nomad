# Membership Setup & Entitlement Mapping

This document lists concrete steps to create membership products in Shopify and map them to entitlements in your community backend.

1. Create Shopify products
- Create one product per membership tier.
- Use `type` or `tag` = `membership` to mark these products.
- Add a metafield on each product (namespace `entitlement`, key `tier`) and set a machine-friendly value (e.g., `traveller`, `wizard_creator`).

2. Configure recurring billing
- Use Shopify Subscriptions or a payment app to set up recurring billing for paid tiers.

3. Map product → entitlement
- When webhook triggers on order creation (or subscription activation), inspect the purchased product's metafield `entitlement.tier` or its tag.
- Post to the community backend endpoint `/entitlements/grant` with user email, entitlement id, and expiry if any.

4. Handle refunds / cancellations
- Configure webhooks for order refunds and subscription cancellations.
- When a refund or cancellation is received, call the community backend `/entitlements/revoke` with the same identifiers.

5. Testing
- Create test users and complete purchases in the sandbox environment.
- Verify the community backend receives the entitlement grant and that user access is updated.

Notes:
- Never put API keys or webhook secrets in the repo. Store them in environment variables or secret storage.
