# The Physics Notebook

My personal notebook of physics questions that bothered me, and the
explanations that finally sat right. Live at <https://j2bedi.github.io>.

It's a [Jekyll](https://jekyllrb.com) site hosted on GitHub Pages.
Each entry is a Markdown file in `_questions/`; Jekyll turns the
collection into the archive page, the cards on the homepage, and one
page per question. Math is rendered with MathJax.

## Working on it locally

I edit in VS Code and push with GitHub Desktop. To preview before
pushing:

```sh
bundle install                          # once, installs Jekyll from the Gemfile
bundle exec jekyll serve --livereload   # then open http://localhost:4000
```

The `Gemfile` / `Gemfile.lock` exist for that local preview: they pin
Jekyll (3.10) and the gems it needs (`webrick` for the local server,
`kramdown-parser-gfm` for GitHub-flavoured Markdown). GitHub Pages
builds the site itself when I push, so the Gemfile is a local
convenience, not something the live site depends on.

`_site/` is generated output from a local build. Don't edit it by
hand — it's rebuilt from source every time. (It's currently tracked
in git from early builds; `git rm -r --cached _site` untracks it
without deleting anything on disk, and `.gitignore` keeps it out
after that.)

## Adding a question

1. Copy `_templates/question.md` into `_questions/` and rename it —
   the filename becomes the URL (`/questions/<name>/`).
2. Fill in the front matter: `title`, `date`, `category`, `status`
   (`open`, `investigating`, `resolved`, or `revisited`), a one-line
   `summary` for the card, and `tags`.
3. Write the entry. The template's sections are prompts, not a cage:
   what bothered me, the mechanism, where it breaks, what to remember.
4. Preview locally, then commit and push. GitHub Pages rebuilds the
   site within a minute or two.

## Presets

The buttons in the header switch the site's presentation without
touching its content:

- **Default** — the original look. It stays forever.
- **Lab notebook** — graph paper, pen-blue ink, red-pencil accents.
- **Dark bench** — lights off, scope glow on.
- **Plain print** — white page, serif, for reading or printing.
- **Card board** — a dark topic board: sidebar navigation, masonry
  cards tinted by status, pill labels.

A preset is just a block of CSS variables in `assets/css/style.css`
keyed off `html[data-preset="..."]`; `assets/js/presets.js` remembers
the visitor's choice and supports shareable links like
`https://j2bedi.github.io/?preset=dark-bench`. Because presets are a
presentation layer over identical content, adding an experimental one
deletes nothing — switching back to Default restores the original
site exactly. To add a preset: add a CSS block, a button in
`_layouts/default.html`, and the name to `PRESETS` in `presets.js`.

## Layout of the repo

| Path | What it is |
|---|---|
| `_questions/` | The entries. One Markdown file each. |
| `_templates/` | Starting point for new entries (not published). |
| `_layouts/` | Page shells: `default.html`, `question.html`. |
| `_includes/` | Reusable pieces, e.g. the question card. |
| `assets/css/style.css` | All styling, including the presets. |
| `assets/js/` | Archive search/filter, preset switching. |
| `index.html`, `questions.html`, `about.md`, `404.html` | The pages. |
| `_config.yml` | Site title, URL, and the questions collection. |
