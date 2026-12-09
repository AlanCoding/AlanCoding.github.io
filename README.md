# AlanCoding.github.io

[Alan Rominger’s website](https://alancoding.github.io): writing, space concepts, simulations, and games.

The public pages are complete HTML with ordinary CSS and JavaScript. There is no page-generation step, Ruby dependency, or comments service. Open the site through any static HTTP server.

## Local development

From the repository root:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Edit HTML and CSS directly, then refresh the browser. Node 22 is used for checks and deployment packaging; there are no npm dependencies to install.

```sh
npm test
npm run package-site
npm run check-site
python3 -m http.server 8000 --directory dist
```

`package-site` copies an explicit set of public directories and web asset types into `dist/`. It does not render templates, Markdown, or stylesheets. Repository guides, plans, image prompts, Python helpers, the original top-level photo, and `_scratch/` are not published. The homepage profile photo is `assets/profile2.jpg`, resized to 210 × 200 pixels and displayed at 105 pixels wide for sharp high-density rendering. The original `profile2.jpg` is preserved.

## Editing and adding posts

- New posts live at `posts/<slug>/index.html`. Copy the structure of an existing post and edit the complete HTML, including its title, description, canonical URL, and social metadata.
- Add its entry to `posts/index.html`, the five most recent entries on `index.html`, and `feed.xml` in the same change.
- Medium list summaries begin with a visible AI-writing disclosure and link to the original list and every source article. Use a neutral voice and preserve changes of position across the series.
- Sort summaries by the latest source article’s publication date. Show both “Source articles through” and the actual “Summary added” date. RSS `pubDate` and `article:published_time` use the actual summary publication date.
- Older posts remain at their original URLs, including their historical category directories. Historical prose and escaped code examples can mention retired tools; those examples are not executed.
- Concept pages live in `concepts/`, and standalone experiments live in `projects/`.
- `css/main.css` is the maintained stylesheet. Shared navigation and metadata are ordinary HTML in each page; update relevant pages together when changing them.

## Deployment

In GitHub repository **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. This one-time setting is required before the new deployment workflow is used.

`.github/workflows/pages.yml` runs the tests and public-file checks, uploads `dist/`, and deploys it to GitHub Pages after a push to `master` or a manual workflow dispatch. `.github/workflows/ci.yml` runs the same checks for pull requests. The `.nojekyll` marker also disables automatic template processing if the files are served from a branch.

When adding a new public top-level directory or asset type, update `scripts/package-site.mjs`. Keep project plans and authoring tools outside the deployment artifact. Review and commit the entire migration together before publishing.

`requirements.txt` contains the optional OpenAI dependency for existing image-authoring helpers. It is not used to serve, check, or deploy the website.
