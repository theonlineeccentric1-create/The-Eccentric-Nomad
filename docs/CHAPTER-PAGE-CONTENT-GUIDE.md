# Meridian Files Chapter Page — Content Guide

## Approved sequence

The four chapters are one connected Nomad 2 story arc. Keep their titles, numbering, and navigation in this order:

| Chapter | Title | Page handle | Story beat |
| --- | --- | --- | --- |
| 01 | The Signal | `meridian-files-chapter-01` | An impossible map leads Aster and Siera to Meridia's ruined observatory, where a signal stirs the breach. |
| 02 | The Cartographer | `meridian-files-chapter-02` | Siera traces the shifting route while Aster holds the breach so they can investigate. |
| 03 | The Map That Lied | `meridian-files-chapter-03` | The map reveals a hidden passage and a warning that changes what they know about the breach. |
| 04 | The Warning | `meridian-files-chapter-04` | The ledger answers back, and every answer is paid for out of Aster's own memory. |
| 05 | The Exit | `meridian-files-chapter-05` | They use the passage to leave the observatory, carrying the mystery into their continuing journey. |

The four approved beats are now chapters 01 to 04 of a twelve-chapter book. Chapters 05 to 12 continue the same story-year; “To be continued” is a closing beat after Chapter 12.

## Shopify page setup

Create one Shopify page per chapter and assign the `page.meridian-files-chapter` template:

- Set the page title and URL handle from the sequence above.
- Set `chapter_number` to the matching chapter number.
- Write a chapter-specific `chapter_subtitle`.
- Add a unique hero image and meaningful `chapter_hero_alt` text.
- Set `chapter_collection_handle` to `carry-the-unknown`; keep product claims on product pages.
- Set `previous_chapter_link` and `next_chapter_link` to the adjacent chapter pages. Leave the first previous link and the fourth next link blank.
- Add the narrative body to the page content area.

## Chapter 01 opening beat

Use this as a continuity guide for **The Signal**, not required final prose:

```html
<p>At Meridia’s ruined observatory, Aster Veyl hears a pulse from the Silent Meridian. It answers a map fragment Siera Quill has carried across the storm, drawing them both toward a breach that should not exist.</p>

<h2>The Signal</h2>

<p>A pulse of Meridian light sounds through the fractured dome. Aster turns toward the breach as the impossible map begins to answer.</p>
```

Later chapters should carry the route forward: Siera reads the map, the map reveals a hidden passage, and together they find a way out. Seed clues about their shared past without revealing the final identity truth before the Hub-wide convergence.

## Publishing checklist

- [ ] Title, number, and handle match the approved sequence.
- [ ] Previous/next links follow the sequence and do not skip a chapter.
- [ ] Chapter copy continues the prior chapter's events.
- [ ] Hero image has meaningful alt text and is distinct from other chapters.
- [ ] CTA and collection links work by keyboard and on mobile.
- [ ] No draft placeholder text or unapproved identity reveal remains.

## Content standards

- Keep story text separate from commerce copy.
- Use `<h2>` for chapter-internal sections and `<strong>` / `<em>` sparingly.
- Keep Aster's pronouns he/him and the spelling Siera Quill consistent.
- Treat the four chapters as Nomad 2 material; don't move this arc into Nomad 1.
