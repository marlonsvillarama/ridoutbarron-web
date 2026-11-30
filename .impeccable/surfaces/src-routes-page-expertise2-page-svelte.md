---
version: 1
slug: "src-routes-page-expertise2-page-svelte"
primary_target: "src/routes/(page)/expertise2/+page.svelte"
related_targets: []
---

# Surface brief: /expertise2

Scope: a situation-led redesign of the expertise page, built beside the existing /expertise (which stays). Mode: Persuade.

Audience and job: an anxious visitor mid-situation who does not know legal categories finds the line that sounds like them, understands the next three steps, and reaches the person who handles it. Success is a message pre-filled with that situation, or a call.

Proof and content: real team faces and names; facts drawn only from the existing guides; 24 situations in the client's voice, drafted as new copy pending the firm's approval. No invented outcomes, counts or promises.

Kept: site header, the page hero ("Our Expertise" + description), footer, colour tokens and type. Replaced: everything between hero and footer.

Open decisions: nav placement (URL-only for now); copy approver.

Review log: finish review 1 returned fix; batch applied (situation-ordered list replacing category heads, cream closing band, curly apostrophes, recorded numeral colour, sentence-case guide labels, step-1 lead-in).

## Direction contract

THESIS: The page is the questions clients actually bring, in their own words, each opening into what happens next and who handles it. It refuses the category default of four equal practice-area cards with icons.

OWN-WORLD: The incumbent site: white ground, charcoal #1B1B1B ink, Playfair Display set large for spoken questions, Inter for answers, hairline #eee5d3 rules, gold #BA8D55 only on non-text markers and rules; step numerals, buttons and links in #93613b ink (recorded deviation: gold measures about 2.99:1 on white, under the 3:1 large-text floor, so text-bearing gold moved to the ink token), cream #F8F5EE "who" panel, real round portraits. No icons in tiles, no kickers, no stripes, no stats.

STORY: The visitor reads "Tell us what's going on", scans spoken questions, opens theirs, learns the situation is normal and bounded, sees three numbered steps with step 1 doable this week, sees the face of who will help, and sends a pre-filled message or calls.

FIRST VIEWPORT: Kept hero at its usual height. Directly below: a 260px sticky left rail (filter by area with counts, then "Not on the list?" and the phone) and a main column with the intro line, then questions at ~26px Playfair between hairlines, the first one open: two-line answer and three numbered steps left, cream who-panel right with faces and "Send us a message about this".

FORM: Surface structure "In Your Words", position 3 of 7 on the grounded list (dealt lead); seed:a59ae202163b1b5e. Signature interaction: one-at-a-time disclosure with deep-linkable hash, and the message button carrying the situation into the contact form. Motion: a single eased open/close of the situation panel; instant under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
