# active-memory handoff: Philosophy 101 (Jekyll site)

**Handoff #1** · 2026-12-03 · Lineage: #1 (2026-12-03): redesign, grew content to 1147 chapters in 15 volumes, added templates and favicon, moved the site to philosophy.melvinvarghese.in

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!").
6. Your first reply: at most 5 lines covering the goal, the current state, and the next step (section 11). Mention any files from section 13 that were not attached. Ask the questions in section 12 if there are any. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** Build and grow "Philosophy 101", a plain-English philosophy site (Jekyll on GitHub Pages), and keep it usable for visitors.
- **Done looks like:** The live site at https://philosophy.melvinvarghese.in/ loads with full styling, every chapter validates, and the user can add notes and cards themselves.
- **Why it matters / context:** Each idea gets one short page, one everyday example and one reflection question; readers are curious beginners and students on phone and desktop.

## 2. About the user (as relevant to this work)
- Owns the GitHub repo `melvinvarghese/philosophy-101`; local clone at `C:\Users\Melvin\Documents\GitHub\philosophy-101`.
- Personal site: melvinvarghese.in. Works in IST (India). Windows 10.
- Commits and pushes the work themselves.
- Writes short, informal messages with typos; meaning is usually clear from context.

## 3. Style & communication
- **Language:** English.
- **Tone:** Direct, friendly, plain.
- **Reply length:** Short; lead with the answer.
- **Formatting:** Short headings/bold leads, bullets, tables for data; no emojis in normal replies.
- **Working style:** Act without asking on clear requests; give a recommendation rather than a list of options. When given time windows ("work till 7:30 PM IST", "30 more minutes"), keep working on content until then.
- **Avoid:** Committing or pushing; re-adding README sections; touching the footer.
- **Chapter voice:** Plain-English, about 250–350 words, everyday example first, bold section leads, bullet points, `(See *Exact Title*.)` cross-references, ends with `### Reflection` and an italic question. Global examples with Indian ones included.

## 4. Hard rules (word for word)
1. Never commit or push. The user does it ("i already pushed myself").
2. The user trimmed README.md to title, intro and link: do not re-add sections.
3. Leave `_includes/footer.html` as the user edited it.
4. "even though you add new volumes, it should be subjects that comes under Philosophy"
5. Every chapter: file prefix equals `order`; orders run 1..N with no gaps; each volume's summary/closing chapter stays last; ends with `### Reflection` plus an italic question.
6. Cross-references must use exact existing chapter titles.

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Wrote chapters that duplicated existing topics (embarrassment vs. Shame and Guilt; procrastination vs. Weakness of Will; testimony vs. Testimony: Why Trust Experts?) | Distinct topics; grep titles/slugs before each batch |
| 2 | Guessed cross-reference titles that didn't exist | Exact titles from the repo (grep `^title:`) |
| 3 | Left the site on `baseurl: /philosophy-101` after the custom domain went live, so pages loaded without CSS ("the site collapsed") | `url: https://philosophy.melvinvarghese.in`, `baseurl: ""` |
| 4 | Suggested `philosophy101.` subdomain first | User chose `philosophy.melvinvarghese.in` |

## 6. Decisions
| Decision | Why |
|---|---|
| 15 volumes (10 original + Science, Religion, Language, Technology, Law) | User approved; all within philosophy |
| Design world "The Question Deck" (cards on grey table, one stock colour per volume) | User picked it in the redesign |
| Custom domain `philosophy.melvinvarghese.in` | User's call |
| Favicon = existing header logo (orange card over blue card) | Matches brand; no new mark invented |
| Templates in `_templates/` (Jekyll skips underscore folders) | User asked for templates to add notes and cards |

## 7. Changed / rejected
- `melvinvarghese.github.io/philosophy-101/` → `philosophy.melvinvarghese.in` (custom domain)
- `philosophy101.melvinvarghese.in` → `philosophy.melvinvarghese.in` (shorter, easier to say)
- `baseurl: /philosophy-101` → `baseurl: ""`
- ❌ Volumes on subjects outside philosophy (user rule)

## 8. Data & facts (exact)
**Chapter counts (total 1147):**
| Volume | Folder | volume_id | Permalink slug | Chapters | Colour |
|---|---|---|---|---|---|
| The Toolbox | Vol-01-The-Toolbox | vol-01-the-toolbox | the-toolbox | 87 | #c2471f |
| Metaphysics | Vol-02-Metaphysics | vol-02-metaphysics | metaphysics | 87 | #2c4aa8 |
| Epistemology | Vol-03-Epistemology | vol-03-epistemology | epistemology | 87 | #0f6f78 |
| The Mind | Vol-04-The-Mind | vol-04-the-mind | the-mind | 88 | #f08fae |
| Ethics | Vol-05-Ethics | vol-05-ethics | ethics | 88 | #2e7a49 |
| Politics | Vol-06-Politics | vol-06-politics | politics | 88 | see `_data/volumes.yml` |
| Aesthetics | Vol-07-Aesthetics | vol-07-aesthetics | aesthetics | 87 | see `_data/volumes.yml` |
| The Ancients | Vol-08-The-Ancients | vol-08-the-ancients | the-ancients | 86 | see `_data/volumes.yml` |
| The Moderns | Vol-09-The-Moderns | vol-09-the-moderns | the-moderns | 84 | see `_data/volumes.yml` |
| The Search for Meaning | Vol-10-Meaning-of-Life | vol-10-meaning-of-life | meaning-of-life | 85 | see `_data/volumes.yml` |
| Philosophy of Science | Vol-11-Philosophy-of-Science | vol-11-science | philosophy-of-science | 56 | #3d8fd1 (dark ink) |
| Philosophy of Religion | Vol-12-Philosophy-of-Religion | vol-12-religion | philosophy-of-religion | 56 | #8a5a2b (white ink) |
| Philosophy of Language | Vol-13-Philosophy-of-Language | vol-13-language | philosophy-of-language | 56 | #b4306f (white ink) |
| Philosophy of Technology | Vol-14-Philosophy-of-Technology | vol-14-technology | philosophy-of-technology | 56 | #e8843f (dark ink) |
| Philosophy of Law | Vol-15-Philosophy-of-Law | vol-15-law | philosophy-of-law | 56 | #6e6a1f (white ink) |

- Table background `#e3e6e8`. Fonts: Bricolage Grotesque (display), Atkinson Hyperlegible (body), self-hosted in `assets/fonts/`.
- Chapter front matter: `layout: article`, `title`, `description`, `volume_id`, `order`, `permalink: /reading/<slug>/<chapter-slug>/`.
- Cards: `_data/questions.yml`, keyed by permalink, fields `title`, `idea`, `question`.
- Last full preview build: 1166 pages, home page reads "1147 short chapters".
- `_config.yml` now: `url: https://philosophy.melvinvarghese.in`, `baseurl: ""`. `CNAME` file contains `philosophy.melvinvarghese.in`.
- DNS: CNAME `philosophy` → `melvinvarghese.github.io`.

## 9. People, terms & names
- **People:** Melvin Varghese: owner and author.
- **Terms & nicknames:** "notes" = chapters; "cards" = idea/question entries in `questions.yml`; "hero card" = random question card on the home page (`assets/js/ask.js`).
- **Names in use:** `PRODUCT.md`, `DESIGN.md` (design system), `.impeccable/` (design-skill context), `_layouts/default.html` (head with favicon links), `assets/icons/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `_templates/new-chapter.md`, `_templates/new-card.yml`, `_templates/README.md`.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| 1147 chapters + cards | final, pushed | `Vol-*`, `_data/questions.yml` | all refs valid |
| `_templates/` | final, pushed | repo | guide for adding notes/cards |
| Favicon | final, pushed | `assets/icons/`, `_layouts/default.html` | |
| Domain fix | done locally, NOT pushed | `_config.yml`, `README.md` | live site unstyled until pushed |
| Helper scripts (finalize, checkrefs, shift, preview build) | lived in a temp scratchpad | may be gone | rebuild if needed |

## 11. Next steps
1. **Next action:** User commits and pushes `_config.yml` and `README.md`; then check https://philosophy.melvinvarghese.in/ loads `/assets/css/site.css` (200) with full styling.
2. Confirm "Enforce HTTPS" is ticked in GitHub Pages settings.
3. Then continue with whatever the user asks (more chapters, design changes).

## 12. Open questions ⚠️
- None.

## 13. Re-attach checklist
- Nothing to attach. The new chat should work in `C:\Users\Melvin\Documents\GitHub\philosophy-101`.

---
<sub>Audit: 13/13 sections · 6 rules · 4 corrections · 30 data points · secrets removed: none found · generated by active-memory</sub>
