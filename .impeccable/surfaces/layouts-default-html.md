---
version: 1
slug: "layouts-default-html"
primary_target: "_layouts/default.html"
related_targets: ["_layouts/home.html","_layouts/volume.html","_layouts/article.html","assets/css/site.css"]
---

# Surface brief: whole site (home, volume, chapter, 404)

Scope: every page of the Jekyll site. Mode: Read (the home page is the contents of a short book, not a landing page).
Audience and job: curious beginners and students, phone and desktop equally; read one idea in a minute, then think about its question.
Constraints: keep all chapter content, URLs and front matter; one distinct colour per volume (`_data/volumes.yml`); plain Jekyll on GitHub Pages. Avoid: academic stiffness, childish/gamified, the old flat-saturated-blocks look, busy decoration.
Memorable moment: the question card, dealt in the volume's colour at the end of each chapter, is the biggest type on the page.

## Direction contract

THESIS: Every chapter is a card you draw. The explanation is the card's face; the question is a second card, dealt in its volume's stock. Refuses the course/docs default (sidebar, white column, tinted callout).

OWN-WORLD: Cool grey table (#e3e6e8). Cards are rounded card stock with a soft two-layer shadow and playing-card corner indices (volume.chapter, e.g. 4.2) top-left and rotated bottom-right. Ten deep stocks, one per volume, each with its own ink. Bricolage Grotesque for titles, questions and indices; Atkinson Hyperlegible for reading text.

STORY: Reader sees one idea on one card, reads it in a minute, meets the question in the volume's colour, then draws the next card or returns to the deck.

FIRST VIEWPORT: Chapter: slim header (deck-box wordmark, All volumes); volume chip; white reading card (index, title, column at ~65ch). Home: headline and intro left, a dealt question card right with "Draw another card".

FORM: Question Deck, my top-ranked grounded candidate (1 of 7), chosen by the user over the assigned Field Guide. seed:62b5bc0b417e16a2

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
