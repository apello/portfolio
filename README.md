# Abdirahman Nur — portfolio

A Next.js portfolio, blog, and photo gallery. Experience and project details live in `app/experience/page.js`; blog posts are Markdown in `content/posts`, and photo metadata is in `content/photos`.

## Run locally

```sh
npm install
npm run dev
```

Visit `http://localhost:3000`. Writing and photography are empty until content is published.

## Company logos

Add a `logo` path to an entry in the `roles` array in `app/experience/page.js`, such as `logo: '/companies/example.png'`, and put the image in `public/companies/`. Roles without a logo use the portrait as a placeholder. The university logo is set in the education section of the same file.

## Project cards

Edit the `projects` array in `app/experience/page.js`. Each entry accepts an optional `image: { src: '/projects/example.png', alt: 'Description of the image' }`, `githubUrl`, and `projectUrl`. Place images in `public/projects/`. Missing images show a placeholder; missing links are omitted. The current Google URLs are placeholders: replace each URL and remove its corresponding `githubPlaceholder` or `projectPlaceholder` flag when the real link is ready. Each item in `details` combines a `lead` and the remaining `text`.

## Add a photograph manually

Put the image in `public/photos/` (create the folder if needed). Then create a JSON file in `content/photos/`, such as `content/photos/example-photo.json`:

```json
{
  "title": "Example title",
  "image": "/photos/example.jpg",
  "alt": "A description of what the photograph shows",
  "caption": "An optional caption",
  "date": "2026-01-01",
  "relatedPost": ["first-post-slug", "another-post-slug"],
  "relatedPhoto": ["another-photo-slug"]
}
```

Replace the example values with your own; `caption`, `date`, `relatedPost`, and `relatedPhoto` may be omitted. Use lowercase letters, numbers, and hyphens for the JSON filename: its name becomes the photo page's URL slug. The `image` path must match the filename in `public/photos/`, including capitalization. The photo will appear at `/photography` locally, and on the deployed site after committing and deploying both files.

Both post frontmatter and photo metadata accept `relatedPost` and `relatedPhoto` as arrays of slugs. For example, a post can include `relatedPost: ["first-post", "another-post"]` and `relatedPhoto: ["first-photo"]`. A single slug string still works. Links appear in both directions once the referenced items exist; missing items and links to the current item are omitted.

The gallery currently loads the original image even in the grid, so resize and compress photos for the web. You can keep a small collection in Git, but a large collection will increase repository size, deployment size, and page load times. Consider dedicated image storage with thumbnail delivery as the collection grows.

## Deploy and enable publishing

1. Import `apello/portfolio` into Vercel and deploy the `main` branch. Connect the GitHub repository so commits trigger deployments.
2. In GitHub **Settings → Developer settings → OAuth Apps**, create an OAuth app. Set its homepage to the production site URL and its authorization callback URL to `https://YOUR-DOMAIN/api/auth/callback`. Use the final production domain, not a Vercel preview URL.
3. In Vercel project settings, add `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_OWNER` (`apello`), `GITHUB_REPOSITORY` (`apello/portfolio`), `GITHUB_BRANCH` (`main`), `SESSION_SECRET` (generate with `openssl rand -hex 32`), and `SITE_URL` (the production origin, without a trailing slash). Redeploy after setting them. Never commit secrets.
4. Visit `/admin` on that domain and sign in as the configured GitHub owner. GitHub requests `public_repo` access so the app can create commits. Only the configured account can publish. Sign out from the publishing page when finished; access can also be revoked in GitHub settings.

For local publishing, create a separate OAuth app with callback `http://localhost:3000/api/auth/callback`, put its credentials and other settings in `.env.local`, and set `SITE_URL=http://localhost:3000`. The repository and branch must already exist and the signed-in user must have write access. Publishing creates real commits, including when run locally.

Posts support Markdown and GitHub-flavored Markdown. Their headings automatically create a table of contents; posts without headings do not show one. Uploaded JPEG, PNG, or WebP photographs must be no larger than 2 MB. To connect writing and photos, enter their URL slugs in the optional related fields, separating multiple slugs with commas. Links appear in both directions once the items exist. New slugs must be unique. For edits, modify the content files directly. Each publication is committed atomically, and the live site updates after Vercel builds the new commit.

The login is restricted to the configured GitHub account; the encrypted, HTTP-only session expires after eight hours. GitHub OAuth access tokens remain in the encrypted server-readable cookie and are never exposed to client JavaScript. GitHub OAuth's `public_repo` scope grants access to public repositories the user can write to, not just this repository; revoke the app if it is no longer needed.

## Design context

`PRODUCT.md`, `DESIGN.md`, and `.impeccable/surfaces/home.md` document the product and design direction. The portrait was provided by the owner.
