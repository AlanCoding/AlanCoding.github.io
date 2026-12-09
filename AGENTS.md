# AGENTS.md

This repository is a plain static GitHub Pages website. Public pages are complete HTML; styles are maintained directly in `css/main.css`. No generator, Ruby, templates, or comments service is required.

## Site structure

- `index.html` is the hand-curated homepage, with games, space concepts, and five recent posts.
- The `#profile` introduction on `index.html` contains Alan’s photo, owner-written paragraph, and profile links. There is no separate About page. Preserve the owner’s wording when making unrelated changes.
- `posts/index.html` is the archive. New posts go in `posts/<slug>/index.html`.
- Older posts retain their original dated/category URLs. Do not move them without preserving those URLs.
- `concepts/` holds space-concept pages. `projects/` holds standalone experiments and their assets.
- Project planning starts at `projects/PLANS.md`, then the linked local plan where one exists.

## Content conventions

- Project updates and abandoned-project write-ups belong in posts, even when a demo still exists. “First Breath” is a WIP project that stalled out.
- Preserve the existing voice and hand-curated homepage. Its space concepts are a list linking to breakout pages.
- Medium list summaries are one post per list, written in a neutral voice. Disclose AI authorship immediately below the title, link the source list and all its articles, and preserve revisions of the author’s position.
- Sort Medium summaries by the latest source article date. Display the source cutoff and actual summary-added date separately. Feed and publication metadata use the actual added date.
- Adding a post means updating its page, the archive, homepage recent posts, and RSS together. These are edited static files, not generated views.
- Navigation, metadata, and footers are ordinary HTML. Coordinate edits across relevant pages and retain canonical URLs and social previews.
- Internal notes, prompts, and plans must not become public site pages.

## Validation and publication

- Run `npm test`, `npm run package-site`, and `npm run check-site`.
- Preview with `python3 -m http.server 8000 --directory dist` and inspect the affected layouts on desktop and mobile.
- `scripts/package-site.mjs` copies only public files. Add new public roots/asset types there when necessary. Do not add a content generator to deployment.
- GitHub Pages must use GitHub Actions as its publishing source. `pages.yml` publishes the validated static artifact.
- Do not commit or push without the owner’s instruction.

## Practical notes

- Preserve unrelated untracked work, including `_scratch/`.
- Existing image-authoring helpers use `requirements.txt`; those dependencies are unrelated to the website runtime or deployment.
- Local image-generation scripts usually take 10–30 seconds per image. Prefer resumable generation that skips existing images.
