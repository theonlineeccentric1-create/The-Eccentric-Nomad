# Operational Action Plan — Execute Launch-Blocker Remediation

This document is an execution checklist and an operational playbook to complete the remaining launch blockers that require Shopify admin, product data, and operational verification.

High level:
1. Create and publish the required policy pages in Shopify (Privacy, Terms, Shipping, Returns).
2. Create the real products and collections (upload via CSV or create manually in Admin).
3. Configure membership products (paid and free tiers) in Shopify and enable recurring billing for paid tiers.
4. Deploy entitlement webhook that grants community access after successful payment.
5. Run checkout & preview validation and perform QA signoff.

Who should execute each step:
- Store Owner / Admin: create pages, products, collections, legal text, and billing settings.
- Developer (or integrator): deploy webhook/service, configure server-side entitlement sync, and test webhooks.
- QA: run the checks, complete the QA signoff form.

Detailed steps (in order):

A. Policy pages (Store Admin)
- Create pages in Shopify admin: Privacy Policy, Terms of Service, Shipping Policy, Returns Policy.
- For each, copy the content from docs/POLICIES/*.md in this repo and paste into the Shopify page body (use the rich text / HTML editor as needed).
- Publish each page and confirm it appears at /pages/<handle> (e.g., /pages/privacy-policy).
- Add links to the footer if not already present.

B. Products and collections (Store Admin)
- Use the sample CSV in data/products-example.csv as a template for importing products.
- Create or publish the frontpage collection with handle `frontpage` (or update templates/index.json to match the chosen handle).
- Ensure each product has: title, images, price, SKU, inventory quantity, weight (for shipping), and shipping rules.
- Confirm that published products appear in preview and that the featured-products section shows real items.

C. Membership product setup (Store Admin + Developer)
- Create Shopify products for each membership tier; for paid tiers configure a recurring billing mechanism (Shopify Subscriptions or a payments app).
- Recommended: add a product tag or metafield to each membership product to identify entitlement (e.g., metafield namespace `entitlement`, key `membership_tier`, value `wizard_creator`).
- In the store or checkout flow, add a clear terms/consent checkbox linking to Creator Policy if the purchase grants content publishing privileges.

D. Entitlement sync webhook (Developer)
- Deploy the provided example webhook (scripts/order-webhook.js) to your server or serverless environment.
- Configure a secured webhook endpoint in Shopify admin (Settings → Notifications → Webhooks) for `orders/create` or for the subscription billing event your subscription provider uses.
- The webhook should validate Shopify HMAC and then call your community backend with a minimal payload:
  - customer_email
  - order_id
  - line_items (product handle or metafield indicating membership)
  - event (purchase|refund)
- The community backend should create/update the user account and set membership entitlements based on the product metafield or tag.

E. Preview and QA (QA + Admin)
- Open the Shopify theme preview for the updated theme.
- Walk the homepage, header, footer, and every CTA. Mark the Route & Content validation items from docs/LAUNCH-READINESS-CHECKLIST.md.
- Test adding featured product to cart and proceed through checkout in test mode (or sandbox if available).
- Test membership product purchase flow in test environment and confirm webhook calls to entitlement endpoint.

F. Signoff and Launch
- After all checks pass, record signoff in docs/QA-SIGNOFF.md with reviewer names and timestamps.
- Publish the theme and monitor for errors for the first 24–72 hours.

If you want, I can open GitHub issues for each of these steps and assign them to team members if you provide GitHub usernames. I can also prepare a deployable webhook file and a Postman collection for testing the entitlement flow.
