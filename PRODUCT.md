# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally: curious adults with no background in philosophy, and high-school or early-university students who use it as a plain-English companion to a course. People read on phones in spare moments and on desktops while studying.

## Product Purpose
Philosophy 101 explains the big ideas of philosophy in short, plain-English chapters. The explanation is the setup. The point is the question at the end of each chapter. Success means a reader stops and thinks about that question for themselves, not that they finish the course or memorize a term.

## Positioning
Each idea gets one short page, one everyday example, and one question that turns the idea back on the reader. It is not an encyclopedia and not a full course; it is a provocation per page.

## Operating Context
Static Jekyll site on GitHub Pages (`main`, root). Content lives as Markdown chapters in `Vol-XX-*` folders with `volume_id`, `order`, and `permalink` front matter. Volume metadata is in `_data/volumes.yml`; chapter questions are in `_data/questions.yml`. Each chapter ends with a `### Reflection` heading followed by an italic question.

## Capabilities and Constraints
- Fifteen volumes, 1147 chapters, each readable in about a minute.
- Home page, one page per volume, one page per chapter, 404 page.
- A random "question to think about" on the home page (`assets/js/ask.js`); the user did not mark it as required, so it may change.
- Stack stays plain Jekyll on GitHub Pages with no build step beyond what Pages runs.

## Brand Commitments
- Name: Philosophy 101.
- Each volume keeps its own color, defined in `_data/volumes.yml` (values may be retuned, but one distinct color per volume stays).
- Voice: plain, friendly, direct, sometimes cheeky ("The weird stuff."). No jargon without explanation.

## Evidence on Hand
The 1147 chapters and their questions are the only content. There are no testimonials, reader numbers, or endorsements; do not invent any.

## Product Principles
1. The question is the payoff: every surface should lead the reader toward a question they answer for themselves.
2. Short beats complete: one idea per page, no padding.
3. Plain words first: a beginner must never feel locked out.
4. Equal footing on phone and desktop.
