# The Eccentric Nomad

The Eccentric Nomad is a Shopify storefront and community gateway combining rare and nostalgic products with the interactive comic universe of **Aster Veyl** and **Sierra Quill**.

## Current storefront foundation

The theme now includes:

- Interactive comic-story landing section with artwork picker and story CTA
- Six membership-tier presentation cards
- Multi-time-zone digital clock
- Featured products, editorial brand story, testimonials, newsletter, and trust content
- Product structured data and canonical URLs
- Event hooks for analytics through `window.dataLayer`
- Mobile-first styling and accessible image/heading patterns

## Launch readiness next pass

Before production launch, complete the required storefront, product, and policy setup steps in the linked launch checklist:

- `docs/LAUNCH-READINESS-CHECKLIST.md`

The next pass focuses on route validation, real collection/product setup, membership entitlement configuration, legal compliance, and pre-launch QA.

## Membership model

Membership checkout should be represented by Shopify products or a dedicated subscription solution, while entitlements should be enforced by the community backend. The storefront presents these plans and should remain aligned with the real storefront configuration.

| Tier | Price | Audience |
| --- | ---: | --- |
| The Eccentric Traveller | Free | All ages |
| The Eccentric Wanderer | $9.99/month | All ages |
| Student Collaborator | $15.99/month | 18 and under |
| Wise Collaborator | $15.99/month | 19 and up |
| Apprentice Creator | $24.99/month | 18 and under |
| Wizard Creator | $29.99/month | 19 and up |

Before launch, implement age verification, parental/guardian processes where required, moderation, room permissions, refunds, taxes, creator payout rules, and reviewed Creator Policy terms. Do not enable full community participation until these safeguards are active.

## Recommended architecture

Shopify should handle products, checkout, orders, and customer-facing merchandising. A separate authenticated community service should handle:

- Eccentric Cafe membership entitlements
- rooms and worlds
- collaboration permissions
- moderation and reporting
- creator submissions and approvals
- contests, credits, and payouts
- audit logs and policy acceptance

Use a server-side webhook or trusted integration to update community entitlements after successful Shopify events. Never expose Admin API secrets in theme files or `.env` files committed to GitHub.

## Analytics and marketing setup

The theme includes a small `dataLayer` event hook, but it does **not** include hard-coded tracking IDs. Configure the Shopify-approved Meta pixel/app, Google Analytics, consent management, and server-side tracking only after testing events in staging.

Recommended events to wire to the analytics platform:

- product view
- collection view
- add to cart
- checkout started
- purchase
- membership CTA click
- story CTA click
- newsletter signup

## Store launch checklist

- Restore and verify the active Shopify store and billing before deployment
- Add real product data, inventory, shipping, tax, returns, and contact details
- Replace placeholder image and product handles in `templates/index.json` and `sections/membership-tiers.liquid`
- Create the membership products and confirm recurring-payment/subscription requirements
- Configure customer accounts and community entitlement synchronization
- Create and publish privacy, terms, shipping, returns, creator, moderation, and acceptable-use policies
- Add age-appropriate flows and human moderation before opening collaboration features
- Install/configure analytics only after consent and test events in a staging theme
- Test checkout, refunds, emails, mobile layout, keyboard navigation, and page performance
- Preview the theme before publishing

## Security note

Credentials visible in copied email content or local files should be treated as compromised. Rotate Shopify, WordPress, Stripe, Meta, email, hosting, and database credentials; enable MFA; and remove unnecessary local copies. Never include credentials in theme or repo files.
