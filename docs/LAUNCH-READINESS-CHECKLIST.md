# Launch Readiness Checklist

## 1. Route and content validation

- [ ] Verify all header links resolve to live Shopify pages, collections, or valid routes.
- [ ] Verify all footer links resolve to live Shopify pages, policies, or carts.
- [ ] Verify homepage CTA links go to valid destination pages.
- [ ] Verify story CTA points to the correct story or catalog destination.
- [ ] Verify membership CTA points to a real product, collection, or membership page.
- [ ] Verify all page handles are created in Shopify and match the theme references.
- [ ] Verify all collection handles are real and published.
- [ ] Confirm no dead links remain in the storefront experience.

## 2. Product and collection readiness

- [ ] Create or confirm the frontpage collection exists and is published.
- [ ] Confirm each featured product has a visible image, price, inventory status, and proper description.
- [ ] Confirm product and collection SEO titles and descriptions are set.
- [ ] Confirm all product images are high-quality and correctly cropped.
- [ ] Confirm pricing, shipping, and tax settings are accurate.
- [ ] Confirm product availability and stock levels are current.
- [ ] Confirm collection page route renders correctly in preview.
- [ ] Remove all placeholder product cards from live storefront logic.

## 3. Membership and access flow

- [ ] Create actual Shopify products for each membership tier.
- [ ] Confirm recurring billing is configured correctly for paid tiers.
- [ ] Confirm age-gating is implemented where required.
- [ ] Confirm moderator and access-control rules are defined.
- [ ] Confirm creator paths and publishing permissions are clearly mapped.
- [ ] Confirm community backend receives entitlement updates from successful Shopify orders.
- [ ] Confirm refunds, cancellation, and billing edge cases are handled.
- [ ] Confirm all membership messaging matches the actual entitled experience.

## 4. Legal and compliance

- [ ] Publish and link a Privacy Policy.
- [ ] Publish and link Terms of Service.
- [ ] Publish and link Shipping Policy.
- [ ] Publish and link Returns or Refund Policy.
- [ ] Publish and link a Help or FAQ page if used in customer support.
- [ ] Confirm age restrictions and audience rules are documented and enforced.
- [ ] Confirm creator moderation and acceptable-use terms are published.
- [ ] Confirm all legal policies are reviewed before launch.

## 5. Analytics and tracking

- [ ] Confirm the analytics provider is approved and configured for the storefront.
- [ ] Confirm tracking IDs are not hardcoded in the theme repo.
- [ ] Test product view, collection view, add-to-cart, and checkout events.
- [ ] Test purchase event and conversion data.
- [ ] Confirm consent or cookie management is in place if required by region.
- [ ] Confirm dataLayer events are firing correctly in preview/testing mode.
- [ ] Confirm privacy compliance for analytics events and user tracking.

## 6. Visual QA and storefront quality

- [ ] Check the homepage on desktop, tablet, and mobile viewports.
- [ ] Check all grids and layouts render correctly at small widths.
- [ ] Check hero image, story image, and card layouts for cropping issues.
- [ ] Test tab navigation and keyboard accessibility across the site.
- [ ] Verify visible focus states on buttons, links, and form fields.
- [ ] Verify heading hierarchy and semantic structure across pages.
- [ ] Verify alt text is present and meaningful for all relevant images.
- [ ] Verify text contrast meets accessible requirements.
- [ ] Check for broken or missing assets in the Shopify preview.

## 7. Checkout and fulfillment flow

- [ ] Add a product to the cart from the storefront.
- [ ] Confirm cart and checkout flows work correctly.
- [ ] Confirm shipping estimate is available and accurate.
- [ ] Confirm payment process works in test/preview environment.
- [ ] Confirm order confirmation flow works.
- [ ] Confirm customer emails are being sent correctly.
- [ ] Confirm refunds and order status behavior are communicated to the customer.

## 8. Security and operations

- [ ] Confirm no secrets, tokens, or API keys are in the repo or theme files.
- [ ] Confirm Shopify credentials and relevant backend credentials are rotated if exposed.
- [ ] Confirm HTTPS is enforced on the storefront.
- [ ] Confirm there are no exposed admin or customer details in URLs or theme assets.
- [ ] Confirm the deployment process is reviewed and documented.
- [ ] Confirm access and role management is restricted to the correct users.

## 9. Pre-launch signoff

- [ ] All route and link checks are complete.
- [ ] Product and collection data are verified.
- [ ] Membership products and entitlements are verified.
- [ ] Legal pages are published and reviewed.
- [ ] Analytics and tracking are tested.
- [ ] Accessibility and mobile checks are complete.
- [ ] Checkout and order flow are tested.
- [ ] Security review is complete.
- [ ] Team approval is obtained.
- [ ] Theme preview is approved for production.

## 10. Launch decision

Launch only when all items above are complete and the storefront is validated in a real Shopify preview environment.

If any item remains unchecked, the storefront should be treated as not yet launch-ready.
