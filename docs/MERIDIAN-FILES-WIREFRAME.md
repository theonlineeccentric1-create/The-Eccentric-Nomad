# Meridian Files - Homepage Wireframe

## Page Structure Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     HEADER / NAVIGATION                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│                    HERO SECTION (Full Width)                 │
│                   Image 6: Aster & Seria Portal              │
│                  Dark overlay + left-aligned text            │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│                  STORY INTRO STRIP (Text Block)              │
│              "Every route is a choice" — Narrative           │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│         CHARACTER DUO FEATURE (2-Column Split)               │
│   [Seria Profile | Image 7]    [Aster Profile | Image 8]    │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│      CHAPTER CARDS (3-Column Grid over Image 9 bg)           │
│   [Ch 01]        [Ch 02]         [Ch 03]                     │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│         COLLECTION TIE-IN (Text + CTA Block)                 │
│              "Carry the Unknown" Collection                  │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│         ARCHIVE / LORE PANEL (Dark Background)               │
│          "Field Notes from the Meridian" Link Panel          │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│          FINAL CTA BANNER (Full Width Image Bg)              │
│            "The route is already moving" — Action            │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                      FOOTER / LINKS                          │
└─────────────────────────────────────────────────────────────┘
```

## Section Breakdown

### 1. Hero Section
- **Height**: 80vh (viewport height)
- **Image**: Image 6 (Aster & Seria at portal)
- **Text alignment**: Lower-left overlay
- **Background**: Dark vignette gradient
- **Text color**: White / gold accent
- **CTAs**: 2 buttons (primary + secondary)

### 2. Story Intro Strip
- **Height**: Auto (content-driven)
- **Background**: Dark (#0c1118)
- **Text**: Center-aligned, max-width 800px
- **Eyebrow**: "Story-world / Meridian Files"
- **Headline**: "Every route is a choice"
- **Body copy**: 2–3 sentences
- **Supporting text**: Optional lore snippet

### 3. Character Duo Feature
- **Layout**: 2-column grid (50/50 split)
- **Left column**: Seria Quill + Image 7
- **Right column**: Aster Veyl + Image 8
- **Each column**:
  - Image (350px height)
  - Label / Title
  - Short bio (2–3 sentences)
  - "Meet [Character]" CTA

### 4. Chapter Cards
- **Layout**: 3-column grid
- **Background**: Image 9 (archive mood) as section bg
- **Cards**: Dark semi-transparent overlay
- **Each card**:
  - Chapter number & title
  - Short summary (1–2 sentences)
  - "Read" CTA button

### 5. Collection Tie-In
- **Layout**: Single column, centered
- **Background**: Dark with subtle texture
- **Title**: "Carry the Unknown"
- **Subtitle**: Travel objects for the road between maps and memory
- **Copy**: 2–3 sentences connecting story to products
- **CTA**: "Shop the Collection" button

### 6. Archive / Lore Panel
- **Layout**: 2-column (image left, text right) OR full-width text
- **Background**: Dark stone/archive texture
- **Title**: "Field Notes from the Meridian"
- **Copy**: Brief description of archive content
- **CTAs**: "Browse the Archive" + "View the Journal"

### 7. Final CTA Banner
- **Height**: 50vh
- **Image**: Image 6 or Image 9
- **Text alignment**: Center or lower-center
- **Headline**: "The route is already moving."
- **Body copy**: 1 sentence
- **CTAs**: 2 buttons (primary + secondary)

### 8. Footer
- **Links**: About, Collections, Archive, Contact
- **Social**: Links to social profiles
- **Legal**: Privacy, Terms, etc.

---

## Color Palette

| Element | Color | Usage |
|---------|-------|-------|
| Background | #0c1118 | Primary dark base |
| Text (primary) | #edf1f7 | Main body text |
| Text (secondary) | #a9b8d0 | Subtext / labels |
| Accent (warm) | #d2a773 / #e8b96b | Chapter labels, CTAs |
| Accent (cool) | #00d9ff / #0099ff | Portal/Meridian highlights |
| Border | rgba(148, 163, 184, 0.2–0.25) | Cards, dividers |

---

## Typography

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| Page Headline | Cormorant Garamond | clamp(3rem, 5vw, 5rem) | 400 | 0.95 |
| Section Title | Cormorant Garamond | clamp(2rem, 3.5vw, 3rem) | 400 | 1.05 |
| Card Title | Cormorant Garamond | clamp(1.6rem, 2.6vw, 2.1rem) | 400 | 1.1 |
| Body Text | System / Serif blend | 1rem–1.05rem | 400 | 1.7–1.8 |
| Eyebrow | System | 0.72rem | 600 | 1.5 |
| Button Text | System | 0.95rem | 600 | 1.4 |

---

## Responsive Breakpoints

| Breakpoint | Layout Changes |
|-----------|-----------------|
| Desktop (1240px+) | Full 2–3 column layouts |
| Tablet (900px–1239px) | Character duo → stacked, chapter cards → 2-col |
| Mobile (< 900px) | All sections → single column, hero text repositioned |

