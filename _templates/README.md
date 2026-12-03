# Adding your own notes

This folder is not published. Jekyll skips folders that start with `_` unless they are set up as part of the site.

## 1. Write the chapter

1. Copy `new-chapter.md` into the volume folder, for example `Vol-05-Ethics/`.
2. Rename it `NN-your-chapter-slug.md`, where `NN` is its position in the volume.
3. Fill in the header:

| Field | What to put |
|---|---|
| `title` | The chapter title, in quotes. |
| `description` | One or two sentences, in quotes. |
| `volume_id` | The volume's id from the table below. |
| `order` | The same number as the file name. |
| `permalink` | `/reading/<volume slug>/<your-chapter-slug>/` |

4. Keep `layout: article`. That is what gives the page the site's design.
5. End with `### Reflection` and an italic question.

**Where it goes in the volume:** each volume ends with a summary chapter. To put your chapter before it, give your chapter the summary's number, then add one to the summary's file name and its `order`.

## 2. Make its card (optional)

Cards are the idea-and-question boxes on the home page, volume pages and search. A chapter without a card still works; it just shows no card.

1. Open `_data/questions.yml`.
2. Paste the block from `new-card.yml` at the end.
3. Change the first line to your chapter's permalink, exactly.
4. Fill in `title`, `idea` (one-sentence main point) and `question` (usually your Reflection question).

## 3. Publish

Commit and push to `main`. GitHub Pages rebuilds the site in a minute or two.

## Volume ids and slugs

| Folder | `volume_id` | Permalink slug |
|---|---|---|
| Vol-01-The-Toolbox | vol-01-the-toolbox | the-toolbox |
| Vol-02-Metaphysics | vol-02-metaphysics | metaphysics |
| Vol-03-Epistemology | vol-03-epistemology | epistemology |
| Vol-04-The-Mind | vol-04-the-mind | the-mind |
| Vol-05-Ethics | vol-05-ethics | ethics |
| Vol-06-Politics | vol-06-politics | politics |
| Vol-07-Aesthetics | vol-07-aesthetics | aesthetics |
| Vol-08-The-Ancients | vol-08-the-ancients | the-ancients |
| Vol-09-The-Moderns | vol-09-the-moderns | the-moderns |
| Vol-10-Meaning-of-Life | vol-10-meaning-of-life | meaning-of-life |
| Vol-11-Philosophy-of-Science | vol-11-science | philosophy-of-science |
| Vol-12-Philosophy-of-Religion | vol-12-religion | philosophy-of-religion |
| Vol-13-Philosophy-of-Language | vol-13-language | philosophy-of-language |
| Vol-14-Philosophy-of-Technology | vol-14-technology | philosophy-of-technology |
| Vol-15-Philosophy-of-Law | vol-15-law | philosophy-of-law |

## Common mistakes

- **Chapter missing from its volume:** `volume_id` is misspelled.
- **Page not found:** the permalink is missing a slash at the start or end.
- **Card not showing:** the first line in `questions.yml` doesn't match the permalink exactly.
- **Site fails to build after editing `questions.yml`:** usually a colon in unquoted text. Wrap that text in single quotes.
