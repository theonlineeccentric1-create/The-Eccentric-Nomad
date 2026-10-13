Milestone 1 — README

This folder contains the prototype and notes for implementing the homepage as described in the build plan.

Files:
- homepage-prototype.html — self-contained static prototype you can open in a browser for review.
- build-plan-homepage.md — concrete tasks and acceptance criteria.

How to review the prototype
1. Download or view the file at features/copilot/milestone-1/homepage-prototype.html in the repository.
2. Open it in a browser (file:// or serve with a static server) and resize the viewport to verify responsiveness.
3. Replace the placeholder images and copy with actual site assets when integrating.

Integration notes
- If the site is Jekyll or another Liquid-based static site, convert the prototype into the site's layout:
  - Move hero to an include/partial (e.g., _includes/hero.html).
  - Convert repeated destination cards to a loop over a collection or data file (e.g., _data/destinations.yml).
  - Wire CTAs to your existing contact page or form endpoint.

Next implementation tasks (pick and assign):
- Extract hero into an include and add responsive image sources (person A, 1–2 hours).
- Add a destinations data file and create a looped cards partial (person B, 2–3 hours).
- Create a journal/stories collection and wire story excerpts into the homepage (person A or B, 2–4 hours).
- Replace placeholder contact mailto with a form or contact page link and test submission (person C, 1–2 hours).

After integration: perform responsive QA, image optimization, and accessibility checks.
