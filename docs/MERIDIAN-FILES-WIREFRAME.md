# Meridian Files Homepage Wireframe

The homepage is organized as a narrative storefront: introduce the world, establish Aster and Siera, invite the reader into Chapter One, then connect the story to the verified `carry-the-unknown` collection.

## Experience flow

1. **Hero — The Meridian Files**
   - Full-bleed artwork with a dark text-safe panel.
   - Headline: “A map that moves. A door that remembers.”
   - Primary CTA: Enter the Meridian Files.
   - Secondary CTA: Explore Carry the Unknown.

2. **Story introduction — Every route is a choice**
   - Centered editorial copy.
   - Establishes the story-world before any commerce message.

3. **Character duo — Two travelers. Two truths.**
   - Siera Quill: navigator, cartographer, keeper of unofficial routes.
   - Aster Veyl: breach warden, guardian of the line between memory and passage.

4. **Chapter archive**
   - Preserve the approved order: The Signal → The Cartographer → The Map That Lied → The Exit.
   - Chapter 01 is the entry point; Chapters 02–04 may remain teaser cards until published.
   - Each card has a title, one-sentence synopsis, and keyboard-accessible link.

5. **Carry the Unknown**
   - One calm commerce transition using the collection link.
   - Product claims remain on the collection/product pages and are not invented in the story copy.

6. **Field Notes / Archive**
   - Lore, journal fragments, and future chapters.

7. **Final CTA**
   - Return the reader to the story or the collection.

## Visual system

- Base: `#0c1118`; text: `#edf1f7`; muted text: `#a9b8d0`.
- Warm accent: `#d2a773` / `#e8b96b`.
- Meridian accent: `#4ebcff`.
- Use a darkened panel behind text rather than text shadow alone.
- Keep one commerce bubble or commerce transition per section group.
- Use the first image as the hero only; use distinct artwork for subsequent sections.

## Responsive behavior

- Desktop: two-column character feature and three-column chapter grid.
- Tablet: two-column chapter grid and stacked character panels.
- Mobile: single-column flow, left-aligned text, full-width CTAs.
- Honor `prefers-reduced-motion`; no required hover or parallax interaction.

## Content and accessibility requirements

- Narrative and CTA copy stays in HTML/Liquid, not inside artwork.
- Every configured image requires meaningful alt text.
- Heading hierarchy: one `h1`, then section `h2`s, then card `h3`s.
- Links must be usable by keyboard and have visible focus states.
- The collection URL is `/collections/carry-the-unknown` unless Shopify’s live handle differs.
