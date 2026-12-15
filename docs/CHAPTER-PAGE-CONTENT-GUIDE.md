# Meridian Files Chapter Page — Content Creation Guide

## Overview

Each chapter page uses the `page.meridian-files-chapter.liquid` template and displays:
- Chapter hero image
- Chapter title and subtitle
- Chapter body narrative
- Commerce integration (collection link)
- Navigation to previous/next chapters

## Chapter 01: The Map That Lied

### Page Setup

1. **Create a new page in Shopify Admin:**
   - Title: `The Map That Lied`
   - URL Handle: `meridian-files-chapter-01` (auto-generated)
   - Template: Assign `page.meridian-files-chapter`

2. **Add required metafields:**
   - `chapter_number`: "Chapter 01"
   - `chapter_subtitle`: "A route that was never supposed to exist"
   - `chapter_hero_image`: (upload hero artwork, min 2400×1200px)
   - `chapter_hero_alt`: Meaningful alt text describing the image
   - `chapter_collection_handle`: `carry-the-unknown`
   - `chapter_collection_description`: "Travel objects for the journey between maps and memory."
   - `previous_chapter_link`: (leave blank for Chapter 01)
   - `next_chapter_link`: `/pages/meridian-files-chapter-02` (when available)

3. **Write chapter body** in the page content area (see template below).

### Chapter 01 Content Template

```html
<p>The observatory had been quiet for three hundred years.</p>

<p>Not silent—quiet. There is a difference. Silence implies absence. Quiet implies waiting.</p>

<p>Siera Quill stood in the center of the dome and listened to the difference. Around her, the brass instruments hung like frozen gestures: armillary spheres, astrolabes, a great orrery that had once tracked the movement of stars that no longer appeared in the sky.</p>

<h2>The First Route</h2>

<p>The map in her pocket was <em>not</em> the one she had brought with her.</p>

<p>She knew every cartographer's hand in the Border Territories. She could identify a surveyor by the pressure of their compass point alone. This map—this impossible, hand-drawn, dated-in-no-calendar map—had been drawn by someone who had stood in this exact room and learned something that maps are not supposed to teach.</p>

<p>The routes were <strong>wrong</strong>. Not incorrect. Wrong. As if the cartographer had crossed out every line that led anywhere real and drawn new ones in their place—lines that curved at impossible angles, routes that folded back on themselves, destinations that bled into departure points.</p>

<p>And in the corner, in a hand so old it looked pressed into the paper rather than written upon it, three words:</p>

<p><em>The breach remembers.</em></p>

<h2>The Signal</h2>

<p>Aster Veyl was waiting in the eastern wing, where the breach was thinnest.</p>

<p>He didn't turn when Siera entered. She didn't need to. The space between them hummed with the sound of a door that had been held open for a very long time—not struggling, not giving way, but <em>held</em>, as if by a hand that never tired.</p>

<p>"You found it," Aster said.</p>

<p>"I found a map of somewhere that isn't," Siera replied. "Which is different."

<p>"Is it?"</p>

<p>The question hung in the air like the compass rose carved into the dome above them. Neither traveler answered it. Instead, they both watched the breach, and waited for what came next.</p>

<h2>The Exit</h2>

<p>The portal opened exactly where the false map said it would.</p>

<p>And that was when Siera understood: the map had never lied. It had only drawn the truth in a language the Border Territories had forgotten how to read.</p>
```

### Chapter Image Requirements

**Hero Image:**
- Dimensions: 2400px (wide) × 1200px (tall) minimum
- File format: WebP or JPEG, optimized (max 200KB)
- Subject: Aster and Siera at the ruined observatory, glowing breach in background
- Alt text: `Aster Veyl and Siera Quill stand inside a ruined observatory on Meridia as blue energy opens behind them; Aster holds a glowing breach at bay while Siera studies an ancient brass compass over an old map.`

**Color Palette:**
- Cool stone/archive tones
- Warm golden accents (lamp light, compass glow)
- Deep blue/cyan Meridian portal energy
- Match the hero section aesthetic

### Publishing Checklist

- [ ] Page title set to "The Map That Lied"
- [ ] URL handle set to `meridian-files-chapter-01`
- [ ] Template assigned: `page.meridian-files-chapter`
- [ ] All metafields populated with correct values
- [ ] Chapter body content added and proofread
- [ ] Hero image uploaded and alt text assigned
- [ ] Links to previous/next chapters set (or left blank if not yet published)
- [ ] Page marked as "Published"
- [ ] Preview tested on desktop, tablet, mobile
- [ ] All links and CTAs verified

## Future Chapters (02+)

Repeat the same setup for each future chapter, updating:
- Chapter title
- Chapter number
- Content narrative
- Hero image and alt text
- Previous/next chapter links

**Estimated chapters:**
1. Chapter 01: The Map That Lied (published)
2. Chapter 02: The Signal (planned)
3. Chapter 03: The Exit (planned)
4. Additional chapters: TBD

## Notes for Content Team

1. **Maintain narrative continuity** across chapters—each chapter title and summary should hint at the next.
2. **Keep product copy separate** from story copy. The `chapter_collection_description` is the only commerce-facing text on the chapter page.
3. **Use HTML formatting** sparingly: `<strong>` for emphasis, `<em>` for italics, `<h2>` for section breaks within the chapter.
4. **Write for the archive** — treat chapter pages as both current story and permanent reference material.
5. **Link consistently** — homepage → Chapter 01 → Chapter 02 → etc. Build a clear, navigable path.
