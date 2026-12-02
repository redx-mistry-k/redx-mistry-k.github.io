# Updating the portfolio

The homepage and Fun Projects are static HTML. Their article markup is the source of truth for listing content. The same markup works if JavaScript is disabled. The existing CSS provides the layout, and small scripts enhance filters, navigation and screenshots.

## Add or update a Selected Work project

1. Edit [index.html](index.html). Copy an existing personal article in `.flagship-collection`, add a unique stable `id`, and set space-separated `data-category` values. Keep employer contributions in `.professional-collection`.
2. Use `.project-body`, `.project-meta`, `.tags` and `<details>` for the summary, status, technologies and case study. If an appropriate public project link exists, use `.project-link`. Check the named app or repository source before adding claims, and distinguish demonstrated features from plans and historical tests.
3. For a new filter, add a button with the matching `data-filter` token. Existing tokens are `data`, `reporting`, `automation`, `ai`, `desktop`, `web` and `games`. The script calculates results from the articles. Update the initial All Work count and initial status text for readers without JavaScript.
4. For a status or wording update, edit the matching article, then update [PROJECT_INVENTORY.md](PROJECT_INVENTORY.md). Add any publication or test context near the claim it qualifies.

## Add or update a Fun Projects tool

1. In [fun-projects.html](fun-projects.html), copy one `.tool-entry` into the appropriate `.tool-group`. Match its `data-category` to the group's `data-group`. Preserve the two launch links and the notice that they open in a new tab.
2. Update the category label, collection count, Everything button, initial result status and homepage Fun Projects count. At runtime, search and the category filters calculate visible totals and hide empty groups.
3. To add a category, add its section with a unique heading ID, then add the filter button with the matching token. Test an empty combined search and a category reset.

## Add genuine screenshots

1. Store WebPs in `assets/projects/<project>/` or `assets/projects/tools/<tool>/`. Use reversible synthetic fixtures and check the actual image for private paths, names, credentials and client data before adding it. Prefer one helpful view to several near-duplicates.
2. Use a full image for enlargement and a smaller thumbnail for the listing. Copy an existing `.screenshot-link` inside the project's `<article>`. Set `href` to the full file, include `data-screenshot`, and give the `<img>` an accurate width, height and descriptive alt text. Keep `loading="lazy"` and `decoding="async"`.
3. For a main project, put additional `<figure>` elements inside `.project-gallery` under the case study. Add an explicit `data-caption` and visible `<figcaption>`. The dialog groups all screenshot links in one article, including any cover outside the case study. A tool row uses `.tool-preview` for its single linked thumbnail.
4. Check images at a narrow viewport, activate with Enter, switch with arrow keys, dismiss with Escape, and confirm focus returns to the opener. Update [SCREENSHOT_REPORT.md](SCREENSHOT_REPORT.md) with what was captured and how it was verified.

## Preview and publish

Run this command from the repository root and open the homepage and directory in a browser.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

- [Local homepage](http://127.0.0.1:8000/)
- [Local Fun Projects](http://127.0.0.1:8000/fun-projects.html)

The portfolio needs no dependency install or build. Other hosted applications may have their own dependencies. Review the changed files and test the page, search, filters, image URLs and links. The site publishes from `main` via the existing GitHub Pages setup. After approval, stage the reviewed source, images and documentation only, commit, and push to `origin/main`. Check the Pages workflow for that commit and verify the affected live pages. The root CNAME, robots file, sitemap and canonical page URLs still apply because these case studies remain on existing pages.
