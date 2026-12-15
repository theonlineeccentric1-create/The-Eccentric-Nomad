# Meridian Files Implementation & QA Checklist

## Phase 1: Shopify Theme Wiring

### Theme Compatibility
- [ ] Confirm theme supports JSON page templates
- [ ] Confirm theme supports Liquid section schemas
- [ ] Verify sections/ directory exists in active theme
- [ ] Sync GitHub repo sections to live Shopify theme

### Template Configuration
- [ ] Assign `page.meridian-files.json` to the homepage or a dedicated Meridian Files page
- [ ] Assign `page.meridian-files-chapter.liquid` to Chapter 01 and future chapter pages
- [ ] Verify section order: hero → intro → characters → chapters → collection bridge → archive → final CTA
- [ ] Remove or reconcile any older `meridian-files-homepage.liquid` implementation

### Theme Editor Setup
- [ ] Add all seven section types to the theme editor
- [ ] Configure image pickers with file size/format guidance
- [ ] Enable text customization for all eyebrows, titles, and CTAs
- [ ] Test theme editor preview for each section

## Phase 2: Content Configuration

### Hero Section
- [ ] Upload hero background image (min 2400px wide)
- [ ] Write/confirm hero title and subtitle
- [ ] Link primary CTA to `/pages/meridian-files-chapter-01` or story entry point
- [ ] Verify secondary CTA links to `/collections/carry-the-unknown`

### Story Intro Section
- [ ] Confirm eyebrow text
- [ ] Confirm intro title and main narrative text
- [ ] Confirm sub-text/lore snippet

### Characters Section
- [ ] Upload Siera Quill portrait (min 1200px wide, 900px tall)
- [ ] Write/confirm Siera bio and role
- [ ] Link Siera card to `/pages/siera-quill` or the confirmed character detail page
- [ ] Upload Aster Veyl portrait (min 1200px wide, 900px tall)
- [ ] Write/confirm Aster bio and role
- [ ] Link Aster card to `/pages/aster-veyl` or character detail page
- [ ] Write meaningful alt text for both character images

### Chapters Section
- [ ] Upload chapter archive backdrop image (min 2200px wide, optional)
- [ ] Confirm Chapter 01 is "The Signal" and its summary
- [ ] Link Chapter 01 card to `/pages/meridian-files-chapter-01`
- [ ] Confirm Chapters 02–04 follow the approved order and have the correct links
- [ ] Mark unpublished chapters as "Coming soon" or set future publish dates

### Collection Bridge Section
- [ ] Verify `/collections/carry-the-unknown` exists in live Shopify
- [ ] Confirm collection title and description
- [ ] Write collection bridge copy (without inventing product details)
- [ ] Verify all products in collection are live and in stock

### Archive Section
- [ ] Create or confirm `/pages/meridian-archive` page
- [ ] Create or confirm `/pages/meridian-journal` page
- [ ] Link both from the archive section CTAs
- [ ] Write archive and journal descriptions

### Final CTA Section
- [ ] Upload final backdrop image (min 2560px wide)
- [ ] Confirm headline and supporting text
- [ ] Link primary CTA to `/pages/meridian-files-chapter-01`
- [ ] Link secondary CTA to `/collections/carry-the-unknown`

## Phase 3: Chapter Page Content

### Chapter 01 Setup
- [ ] Create page with title "The Signal"
- [ ] Assign `page.meridian-files-chapter.liquid` template
- [ ] Upload chapter hero image (min 2400px wide, 1200px tall)
- [ ] Write/confirm chapter body copy (HTML or Markdown)
- [ ] Add chapter number via metafield (e.g., "Chapter 01")
- [ ] Add chapter subtitle via metafield
- [ ] Link to collection via metafield: `chapter_collection_handle: carry-the-unknown`
- [ ] Write chapter-specific collection description
- [ ] Add previous/next chapter links (if applicable)
- [ ] Write meaningful image alt text

### Future Chapters (02–04)
- [ ] Plan content structure
- [ ] Reserve page URLs
- [ ] Link from homepage teasers

## Phase 4: Collection Verification

### Carry the Unknown Collection
- [ ] Verify collection handle is `carry-the-unknown`
- [ ] Confirm all products are published and visible
- [ ] Verify product titles are accurate
- [ ] Verify product images are high-quality and properly cropped
- [ ] Confirm pricing is visible and accurate
- [ ] Confirm availability/inventory status
- [ ] Verify materials, dimensions, and care instructions
- [ ] Confirm fulfillment and shipping info
- [ ] Check collection description and SEO title/description

## Phase 5: Accessibility & Functional QA

### Keyboard Navigation
- [ ] Tab through all interactive elements (buttons, links, form inputs)
- [ ] Verify focus indicators are visible on all elements
- [ ] Confirm focus order is logical (left-to-right, top-to-bottom)
- [ ] Verify no keyboard traps

### Screen Reader Testing
- [ ] Test heading hierarchy (one h1, then h2s, etc.)
- [ ] Verify all images have meaningful alt text
- [ ] Confirm link text is descriptive (not "click here")
- [ ] Test with NVDA, JAWS, or VoiceOver

### Visual QA
- [ ] Desktop (1440px+): verify layout, spacing, and image crops
- [ ] Tablet (900px–1200px): confirm responsive grid changes
- [ ] Mobile (375px–600px): verify single-column flow and touch targets
- [ ] Verify contrast meets WCAG AA (4.5:1 for text, 3:1 for graphics)
- [ ] Test dark mode and light mode (if theme supports)
- [ ] Verify reduced-motion behavior (no auto-play, no required parallax)

### Link & Button Testing
- [ ] All CTAs point to correct pages/collections
- [ ] No broken or dead links
- [ ] External links (if any) open in new tabs with warning
- [ ] Collection link routes to `/collections/carry-the-unknown`
- [ ] Chapter links route to correct chapter pages
- [ ] Character links route to character detail pages

### Image Testing
- [ ] All images load and display correctly
- [ ] No missing or broken image URLs
- [ ] Images are properly compressed (no > 200KB for hero)
- [ ] Alt text is present and meaningful
- [ ] Aspect ratios match design (4:3 for characters, 2:1 for hero, etc.)

## Phase 6: Performance & Storefront Testing

### Performance
- [ ] Run Lighthouse audit (target: 75+ on all metrics)
- [ ] Verify lazy loading on below-fold images
- [ ] Check for unused CSS or JavaScript
- [ ] Confirm no console errors or warnings

### Checkout Flow
- [ ] Add product from collection to cart
- [ ] Proceed to checkout
- [ ] Verify shipping estimate
- [ ] Verify payment processing
- [ ] Confirm order confirmation email

### Policy & Legal Pages
- [ ] Verify Privacy Policy is current and linked from footer
- [ ] Verify Terms of Service are current
- [ ] Verify Shipping Policy is current
- [ ] Verify Returns / Refund Policy is current
- [ ] Verify FAQ or Help page is accessible

### Analytics & Tracking
- [ ] Confirm Google Analytics is firing on all pages
- [ ] Verify Facebook Pixel (if applicable)
- [ ] Test conversion tracking
- [ ] Confirm consent/cookie banner (if required by region)

## Phase 7: Pre-Launch Signoff

### Content Review
- [ ] All narrative copy is accurate and on-brand
- [ ] No placeholder text remains
- [ ] No unverified product claims in story copy
- [ ] All character bios are correct
- [ ] All chapter summaries are accurate

### Security
- [ ] No credentials, API keys, or secrets in code
- [ ] No customer data exposed in URLs or forms
- [ ] HTTPS is enforced on all pages
- [ ] No SQL injection or XSS vulnerabilities

### Launch Decision
- [ ] All checklist items complete
- [ ] Preview looks identical to design
- [ ] All sections render correctly on desktop, tablet, mobile
- [ ] No critical bugs or broken features
- [ ] Team approval obtained
- [ ] Ready to publish

---

## How to Use This Checklist

1. **Print or copy** this checklist into a project management tool (Asana, Monday, GitHub Issues, etc.)
2. **Assign tasks** to team members by section
3. **Mark complete** as each item is verified
4. **Flag blockers** if any item fails—do not proceed past Phase 7 without resolving
5. **Launch only** after all boxes are checked

Estimated effort: 2–4 hours for a full QA pass, depending on team size and existing Shopify setup.
