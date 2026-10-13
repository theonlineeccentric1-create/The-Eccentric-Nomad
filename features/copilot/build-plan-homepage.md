# Homepage Build Plan — Milestone 1

Goal: Implement a conversion-focused, responsive homepage prototype that establishes the visual direction, content hierarchy, and primary CTAs for The Eccentric Nomad.

Scope (this milestone):
- Prototype homepage HTML (static/Liquid-friendly) with hero, featured destinations, story highlights, and a contact CTA.
- Reusable block outlines and component notes for later extraction to partials/includes.
- Acceptance criteria and testing checklist.

Components to build in this milestone:
1. Hero section
   - Large background/cover image or responsive image element
   - Headline (brand proposition)
   - Subhead / short paragraph
   - Primary CTA (Contact / Collaborate)
2. Featured Destinations strip
   - 3–4 destination cards with image, title, short blurb and link
3. Featured Story / Journal highlight
   - One card with excerpt and link to full post
4. Contact call-to-action band
   - Short line and prominent button leading to Contact page or mailto
5. Footer stub
   - Minimal footer with social links and copyright

Implementation tasks (concrete):
- Create a static prototype file (features/copilot/milestone-1/homepage-prototype.html).
- Add developer README describing where to integrate the prototype and how to preview locally.
- Add build-plan file for the homepage with tasks, owners, and estimated times.

Acceptance criteria
- Prototype renders a full-length homepage in a browser without site-specific includes.
- Sections are responsive down to 360px width.
- Primary CTA is visible in the first viewport on mobile and desktop.
- README includes clear integration steps and next-tasks list.

Testing checklist
- Open prototype in browser (open file URL) and inspect at 320/375/768/1024 widths.
- Verify images scale and headings wrap sensibly.
- Click CTA anchors (mailto or #contact) to confirm behavior.

Estimated effort: 3–5 hours for a simple prototype and documentation.

Next steps after prototyping:
- Convert repeated blocks to Liquid includes/partials.
- Replace placeholder images with real assets and optimize responsive image sizes.
- Wire CTA to the actual contact page or form and add analytics hooks.

