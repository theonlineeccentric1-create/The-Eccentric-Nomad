# THE ECCENTRIC SERIES: MASTER STORY & SITE ARCHITECTURE

Six websites. One story. Source of truth for narrative continuity across all builds.

Compiled from: the `The-Eccentric-Nomad` repo (Shopify theme, "The Meridian Files", Chapter 01, membership tiers, visual system) plus the Legacy story bible and the six-site brief.

---

## 1. WHAT THE REPO ALREADY LOCKS IN

These are canon. Everything else bends around them.

**Story brand:** The story is published under the name *The Meridian Files* inside the `theeccentricnomad` storefront. Meridian = Aster's destroyed homeworld, and the name of the breach-light that opens doors.

**Roles as written:**
- **Aster Veyl**: breach warden. Guardian of the line between memory and passage. Carries the Ashton Choir song, which he did not earn and cannot fully control. It answers to song, memory, and blood.
- **Siera Quill**: navigator, cartographer, keeper of unofficial routes.

**Hard canon lines** (reuse verbatim, they are good):
- "A map that moves. A door that remembers. A route that was waiting for you."
- "Every route is a choice."
- "The breach remembers."
- "The map had never lied. It had only drawn the truth in a language the Border Territories had forgotten how to read."

**"The Map That Lied"** (currently the repo's Chapter 01, but it is a later chapter in the sequence, see 2.3): Ruined observatory, quiet for three hundred years. A map in Siera's pocket that is not the one she brought. Routes that fold back on themselves. In the corner, in a hand pressed into the paper: *The breach remembers.* Aster is in the eastern wing where the breach is thinnest, holding a door open by hand. The portal opens exactly where the false map said it would. Planned follow-ons: **02 The Signal**, **03 The Exit**.

**Visual system (keep, extend):** base `#0c1118`, text `#edf1f7`, muted `#a9b8d0`, warm accent `#d2a773` / `#e8b96b`, Meridian accent `#4ebcff`. Serif display (Georgia / Cormorant Garamond). Darkened text panels, never text shadow. Honour `prefers-reduced-motion`.

**Commerce bridge:** `/collections/carry-the-unknown`: the story-to-object loop already exists in the theme.

**Membership tiers (already built):** Eccentric Traveller (free), Eccentric Wanderer ($9.99), Student Collaborator ($15.99, 18-), Wise Collaborator ($15.99, 19+), Apprentice Creator ($24.99, 18-), Wizard Creator ($29.99, 19+). Entitlements enforced server-side, not by front-end links.

**Cafe = community hub** with rooms, worlds, moderation, creator submissions, payouts. Entitlements synced from Shopify webhooks.

---

## 2. CONTINUITY DECISIONS (LOCKED)

Confirmed by Raz. Treat as canon.

**2.1 Spelling: Siera.** The repo uses *Seria* throughout and needs one find-and-replace pass. Raz is handling the corrections to the two Online Eccentric sites (1 and 2) himself.

**2.2 Aster is male.** Chapter 01 of the repo writes Aster as female ("She didn't turn when Seria entered"). Two pronouns to fix. Legacy and the brief both have Aster as a man and the father of the unborn daughter.

**2.3 The meeting is Chapter 2 of Site 3.** Not Chapter 1. So Site 3 opens on Aster alone, already working as a breach warden, and Siera arrives in Chapter 2. The repo's existing "The Map That Lied" is therefore a later payoff chapter, not the opener: it belongs at Ch 4 or beyond, where the two prequels collide at the observatory.

**2.4 Aster's childhood sits before Meridia falls.** Site 1 runs from Aster age 7 to 14 on Meridia and ends the day the world falls. Meridian years count double (7 Meridian is 14 Earth), so a Meridian childhood is long by design. That gives the prequel a natural ending and hands Site 3 its opening wound.

## 3. THE SPINE: WHY SIX SITES ARE ONE STORY

The six sites are not six books. They are **six routes into the same erased year.**

Both leads have "missing years." That is not two coincidences. It is one event, seen from opposite sides. The Choir's law is the mechanic:

> **A song is paid for in memory. The breach remembers what the singer cannot.**

Aster lost his missing years because he sang something a child should not have been able to sing. Siera lost hers because she drew a route to somewhere that isn't, and the route collected the debt. **They lost the same twelve months.** That is why they recognise each other on sight, and why neither can say from where.

And the year did not disappear. It went somewhere. It is still running, in one room, with one keeper, and that room is **The Eccentric Cafe**.

That single idea does all the structural work:
- It justifies two prequels instead of one (two halves of one event).
- It makes the reader's second read of Site 1 different, because Site 2 shows the other side of the same day.
- It explains why the Cafe is the hub *and* the finale: the Cafe is not a shop that tells a story. **The Cafe is the location of the missing year.** Every character has already been there. The reader has been walking the Cafe's memory the whole time.
- It gives the last site its climax without inventing a new villain: the question was never "who is Nauticus." It is "who was in the room, and what did they keep."

**The reveal ladder.** Each site answers one question and plants the next. Nothing is answered twice.

| Site | The question it answers | What it plants |
|---|---|---|
| 1. theonlineeccentric1 | What did Aster lose? A year, and a song he stole. | A girl's voice on the far side of the breach. |
| 2. theonlineeccentric2 | What did Siera lose? The same year. A boy she heard through a door. | She drew the map that made the door. |
| 3. theeccentricnomad | Why do they recognise each other? Same erased year. | Someone else was in the room. |
| 4. theeccentricnomads | What have they actually been doing all this time? Retracing the year, route by route. | Every route leads to one address. |
| 5. theeccentricnomadslegacy | Why can't they stop running? The year is still happening. | Oracle hears a voice from the other side that is not Meridia's dead. |
| 6. theeccentriccafe | Who was in the room? The Cafe. It kept the year so it could be given back. | Nothing. It is the last door. |

---

## 4. THE SIX SITES

For each: timeframe, POV, palette, the door in, the door out, the artifact.

### SITE 1: `theonlineeccentric1.myshopify.com`
**ASTER: THE MISSING YEARS**

- **Timeframe:** Aster age 7 to 14, on Meridia, ending the day the world falls.
- **POV:** Aster, first person, present tense. A boy who cannot hold a note.
- **The engine:** He is the wrong child for the role. The Ashton Choir is a guild of song-bearers who hold the planet's memory in trust, and Aster is a late bloomer in a family of primes. Then, once, in a stairwell, he sings a fragment that is not his and it *works*. The song takes its payment immediately: his mother's face goes first.
- **Palette:** Meridian silver and violet, pale gold Choir-light, no warmth anywhere. Cooler than every other site. This is the only site with no amber in it, and that absence is the point.
- **Door in:** A cold open on a child being told to be quiet.
- **Door out:** The sky opens. He sings to hold it shut. He is holding the door when Site 3 begins.
- **Artifact anchor:** *The First Note*: a single-line engraved pendant; Choir-thread bracelet where each thread is one line of the song; ash-glass from Meridia.
- **Interactive hook:** The reader chooses which memory Aster spends. Every choice visibly removes a word from the page text above it. By the final chapter the reader's own copy of Chapter 1 is full of gaps, and there is a "restore" button that only unlocks in Site 6.

### SITE 2: `theonlineeccentric2.myshopify.com`
**SIERA: THE MISSING YEARS**

- **Timeframe:** Siera age 9 to 16, the Border Territories, the same twelve months.
- **POV:** Siera, third person close. A cartographer's daughter who maps routes nobody sanctioned.
- **The engine:** She is not lost, she is *erasing*. She finds a route to a place that is not on any chart, draws it because she cannot help herself, and the route starts taking her family one at a time. To survive she unmakes her own record: she removes herself from every map she ever drew.
- **Palette:** Ochre dust, ink black, map-paper cream, oxidised brass. Warm in a dry way, not a kind way.
- **Door in:** A map with a hole where a house should be.
- **Door out:** She hears a boy through a door that should not be there, and draws it anyway. The map in Chapter 01 of Site 3 is this map.
- **Artifact anchor:** The cartographer's kit: the unsanctioned map print, brass compass, ink vial, route pin set.
- **Interactive hook:** A real, pannable map the reader annotates. Their annotations persist and appear, subtly altered, as Siera's map in Site 3.

### SITE 3: `theeccentricnomad.myshopify.com`
**THE ECCENTRIC NOMAD: STORYLINE 1 (they meet)**

- **Timeframe:** Present. Both adults. Twelve months after the fall.
- **POV:** Alternating. The site already has the right two-column character structure for this.
- **The engine:** They meet and cannot explain the recognition. Neither trusts it. The site's tension is not "will they team up" (the title promises it) but "what did each of them do that the other will eventually find out."
- **Palette:** The repo's existing system. `#0c1118`, `#4ebcff` breach light, `#e8b96b` amber. This is the palette all later sites inherit.
- **Chapter structure (locked):** Ch 1 "The Line Keeper," Aster alone on a job. Ch 2 "The Light in the Dome," the meeting, at the observatory on Meridia. Because Ch 1 already brings him to the observatory, "The Map That Lied" is no longer about arriving somewhere new: it becomes the later chapter where Siera actually opens the door and the map turns out to have been telling the truth in a language nobody reads. Ch 3 onward is the standoff between her wanting it open and him wanting it shut.
- **Door in:** Chapter 01, "The Line Keeper." Written. Aster closes a breach on Carradon, pays for it in memory, keeps a ledger so the lost year cannot grow. Hask, his route agent, hands him an unsigned contract paid in advance, containing a hand-drawn map of a round building on a dead world, routes that fold back on themselves, no date, and the line *The breach remembers*. The coordinates are the observatory on Meridia. He arrives to find a light in the dome and the door already open. The map arrives before Siera does: she claims it in Chapter 2.
- **POV rule for the site:** Aster narrates first person past tense. Siera narrates third person close, matching Site 2.
- **Chapter 2 written:** Siera has been camped in the dome six weeks, came for the map, and claims it. The maps are identical, his copy paid for by an unnamed party six weeks before the contract existed. Her compass points at doors that are going to open. The eastern wing opens and she reads it before it does, which forces the first collaboration. She is the first person ever to ask what the song cost him. They agree on nothing, only that he will stand at the door when she opens it. He deliberately keeps her name out of his ledger. And the three words in the map's corner are not in her hand, so somebody else was in that dome first.
- **Chapter 3 written, "Two Cups":** the standoff. Siera's method is that the map is not a picture of a route but the route itself, read in order. Aster tells her about the sky opening and admits he cannot find years nine through twelve; she says the same four years back, and neither of them says anything else about it. She opens the door and it is not blue. It is amber, warm, and behind it is not a place but a room: a lamp, a table with a cloth, a chair pushed back, and two cups with steam coming off them. A voice says *You're early. Both of you. Sit down.* Aster closes it and it costs him Ione's voice. Two real cups come through and are still warm. Then, in his ledger, under his own entry, in a hand that is not his: *You are not early.*
- **Chapter 4 written, "The Second Hand":** the ledger answers back. Writing a question in it produces an answer, and every answer costs a line of Aster's own memory, removed without warning. He loses the man in Lowmarch who taught him to tie a knot, and keeps the knot. The keeper will not give facts for free and only trades in prices, so the scene is an interrogation that is also a slow robbery. Two plants: the keeper says *She stopped at the ninth route* about Siera, and Siera refuses to explain, which is the first crack in her. The mechanic is deliberately reusable: the ledger is the series' one interactive channel, and asking is always self-destructive.
- **The Cafe plant (load-bearing):** the Cafe is seen for the first time in Chapter 3 of Site 3, roughly a third of the way through the series, and is never named. Warm amber light is the tell: breach light is always blue. The two cups mean the Cafe already knew how many they were. Everything in Site 6 lands because of this scene.
- **Door out:** "The Map That Lied." The portal opens exactly where the false map said, and the map turns out to have been right all along in a language the Border Territories forgot.
- **Existing work:** reuse the whole `mf-*` section system, the chapter template + metafields, `/collections/carry-the-unknown`, and the Membership tiers section.
- **Artifact anchor:** *Carry the Unknown* (live): breach-warden field gear, the map-that-lied print, a warden's line-keeper's tool.

- **Nomad 1, all twelve chapters drafted, reslotted.** 1 The Signal. 2 The Cartographer (the meeting). 3 The Map That Lied (she opens the door, the Cafe glimpsed, and the ledger answers with a warning). 4 The Exit (he closes the door under the terrace, loses Lowmarch as it was). 5 Two Ways to Read a Room (the nursery on Avel, the working method). 6 What I Owe (the stairwell and the ninth route, both confessions). 7 The Ninth Route (the road ends at the Cafe; a note under a cup). 8 What It Costs (he spends his mother's face to win an argument). 9 The Walk (she walks to the end of the road and comes back). 10 The Private Cost (the Long Enough; he loses his father; she counts nine thousand out loud). 11 A Future Considered (two chairs). 12 Together, by Choice (the tenth route, and the word *Signal*).
- **Reslot rule:** the four approved Meridian beat titles hold slots 01 to 04, in order. Do not insert a chapter between The Map That Lied and The Exit; the warning belongs to the map.
- **Chapter 12 hands off to the Meridian Files arc,** which the hub bible assigns to Nomad 2. The tenth route runs through Meridia and ends on the word Signal, so Nomad 2 opens with a map that can be drawn again and a door that remembers.

### SITE 4: `theeccentricnomads.myshopify.com`
**THE ECCENTRIC NOMADS: the inseparable pair**

- **Timeframe:** Years 1 to 5 of the partnership. Episodic, route by route.
- **POV:** A shared voice. The only site written as "we."
- **The engine:** Five years of jobs, each one a stop on a route neither of them chose. What they think is wandering is a retracing. The reader starts noticing that every destination is a place from Site 1 or Site 2, seen from the outside.
- **Palette:** Ember orange, deep indigo, road dust. Warmer than 3, less settled than 5.
- **Door in:** A job offer that is suspiciously well paid.
- **Door out:** A ledger of every route they have run, laid end to end, resolving into a single address.
- **Artifact anchor:** Paired bands (two halves of one line), the route ledger journal, the nomad patch, field-worn gear.
- **Interactive hook:** The route ledger. The reader's choices assemble their own five-year route map, which is then mailed to them as a print. The print is the product.

### SITE 5: `theeccentricnomadslegacy.myshopify.com`
**THE ECCENTRIC NOMADS: LEGACY: the family**

- **Timeframe:** Present, then forward. Wedding, Sylva, the daughter.
- **POV:** Split four ways: Aster, Siera, Oracle, and the unborn daughter (whose chapters are second person, addressed to the reader).
- **The engine:** The Legacy bible is solid and should be built almost as written: Sylva / Verdant Prime, the Cats Eyes, Ashaickton, Nauticus, the Chorus-not-a-weapon plan, the second voice. Add one thread: Oracle's Choir-sight picks up a voice that is not Meridia's dead, and it is coming from a room with a door that opens onto a cafe.
- **Palette:** Canopy green, rain gold, warm bark. The first site in the series that is genuinely warm.
- **Door in:** The wedding in the rain.
- **Door out:** The daughter is named. Above the canopy, a second set of stars that were not there before. One of them is a door.
- **Artifact anchor:** The collar motif (and the reason it exists), Choir-fragment jewelry (one line of the song per piece), tribe-woven goods, the numbered naming drop released the day Ch 12 publishes.

### SITE 6: `theeccentriccafe.myshopify.com`
**THE ECCENTRIC CAFE: the hub and the finale**

- **Timeframe:** Outside. The Cafe sits in the erased year and has been open the whole time.
- **POV:** Second person. The reader is a customer. This is the only site where the reader is a character, which is why membership lives here.
- **The engine:** All five stories mesh. The Cafe's keeper has been holding the missing year, and holding it was never theft, it was **storage**: the year had to be kept somewhere no one could spend it. Nauticus is not the origin of the threat; he is the last customer who tried to buy the year. The climax is the year being given back, which costs the Cafe its existence and gives Aster and Siera their childhoods in the same instant they have to choose whether to take them.
- **Palette:** Warm amber, brass, black, low light. The only warm room in the series, and the only one with no breach light in it. That is the tell, planted from Site 1.
- **Function:** The hub. One account, six doors. Membership entitlements, rooms, creator tools, moderation, contests all live here. Every other site's header links to the Cafe, and the Cafe's six doors link out.
- **Door in:** The front door. A menu with six items.
- **Door out:** There isn't one. It is the last site.
- **Artifact anchor:** The menu itself: six coffee blends named for the six sites, the brass key, the membership card, the Cafe cup. The most commercially obvious product line in the whole series, and the one that ties the catalogue together.

---


### NOMAD 2 (theeccentricnomads): opened
**Chapter 01, "The Signal," drafted.** They follow the tenth route back to Meridia. The door under the terrace is still shut, so the signal is not coming from behind it: it is coming out of the ground, and it is a Choir portion being held outside a room, which should be impossible. It is reading every name in Lowmarch in alphabetical order, twice a night, and it has been doing it for a year. A list in a fixed order is a route, so the town has been filed rather than mourned. At the end of Chapter 01 it adds one name that was never in Lowmarch: Siera Quill. Which means it is not a recording, and somebody is still adding to it.

## 5. SITE 1 CHAPTER SPINE: ASTER'S MISSING YEARS

Twelve chapters, 800 to 1,200 words each, weekly drop, each ending on a hook. This is the immediate build need; nothing else can start until Site 1 has a spine.

1. **Be Quiet**: Meridia. A Choir town. Aster, 7, is told he is not a singer. Establish the law: a song is paid for in memory.
2. **The Ones Who Hold**: The Ashton Choir as an institution. His family are primes. He is the household's embarrassment.
3. **The Stairwell**: He sings a fragment that is not his, alone, and it works. First payment taken: his mother's face blurs.
4. **What the House Remembers**: The Choir notices something happened and cannot find who did it. Aster learns to hide a thing that lives in his chest.
5. **The Ledger of Names**: Meridian children are being counted, quietly, by someone off-world. First sight of the Requiem Nobility as a rumour.
6. **The Girl in the Wall**: Through the breach-thin wall of the observatory, a voice that is not from Meridia. He answers. Neither knows the other's name.
7. **Fourteen**: Years compress. He is good at it now, and hollow. He has lost his father's name and does not know when.
8. **The Collector's Errand**: The Nobility arrives to inventory Meridia. Aster's family is on the list.
9. **What I Took**: The reveal: the fragment he sang in the stairwell belonged to someone. That person is now missing, and it is his fault.
10. **The Offer**: Someone offers to take the song off him, for a price he does not understand. He says yes. This is the deal that becomes the Cafe.
11. **The Sky Opens**: Meridia falls. He holds the door.
12. **The Long Quiet**: He survives, alone, with a song he did not earn and a year he cannot find. Final line hands directly to Site 3.

---

## 6. COMMERCE ARCHITECTURE

**One catalogue logic, six storefronts.** Each site sells only its own artifacts. The Cafe sells the connective tissue (blends, the key, the card) and hosts the account. Cross-sell is narrative, never a banner: a product page carries one line of story and a link back to its chapter.

**Membership, unified.** Keep the six tiers already built. Map them across sites rather than duplicating them:

- **Traveller (free)**: read all six sites, chapters released to date.
- **Wanderer ($9.99)**: full chapter archives on all six sites, member pricing, early chapter access.
- **Student / Wise Collaborator ($15.99)**: the Cafe's rooms, moderated by age band.
- **Apprentice / Wizard Creator ($24.99 / $29.99)**: creator tools and contests, age banded.

**The rule:** one account works at all six doors, and the Cafe is the only place entitlements are enforced. A membership bought at Site 1 has to be visible at Site 6 or the series feels like six shops.

**Age handling.** The two creator tiers are 18-and-under and the community is mixed-age. Age verification and parental consent have to be real server-side gates before the Cafe opens rooms, not checkboxes.

---

## 7. BUILD ORDER

Do not build in numeric order. Build in dependency order.

1. **Fix the four continuity decisions** (section 2) and one find-and-replace pass in the repo. Cheapest work, highest leverage.
2. **Site 1 story spine + Chapter 1**: nothing downstream can be written without the erased year defined.
3. **Cafe shell, early**: account, six doors, header nav, membership gate. Stand it up before Site 1 launches so the connective tissue exists from day one, even if the Cafe's story content is empty for months. A hub that appears later reads as a bolt-on.
4. **Site 3 completion**: finish the theme already in the repo (new meeting chapter, fix Ch 01, wire the chapter metafields).
5. **Sites 2, 4, 5**: each reuses the `mf-*` section system and the chapter template. Only palette, art, and content change.
6. **Site 6 story content last**: the finale can only be written once the other five exist.

---

## 8. THE INTERACTIVE THREADS THAT TIE IT TOGETHER

One recurring device per site, all of which pay off in the Cafe:

- **Site 1:** memories spent, and text that visibly empties.
- **Site 2:** reader annotations that resurface as Siera's map.
- **Site 3:** the false map that opens the right door.
- **Site 4:** the reader's own assembled route, mailed as a print.
- **Site 5:** the daughter's second-person chapters, addressed to the reader.
- **Site 6:** the reader's accumulated choices from all five sites, finally read back to them.

That is the whole trick: **the reader has been leaving evidence in the story since Site 1, and the Cafe is where it is returned.**
