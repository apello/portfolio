# Abdirahman Nur — portfolio

A Next.js portfolio, blog, and photo gallery. Experience and project details live in `app/experience/page.js`; blog posts are Markdown in `content/posts`, and photo metadata is in `content/photos`.

## Run locally

```sh
npm install
npm run dev
```

Visit `http://localhost:3000`. Blog and photography are intentionally empty until content is published.

## Company logos

Add a `logo` path to an entry in the `roles` array in `app/experience/page.js`, such as `logo: '/companies/example.png'`, and put the image in `public/companies/`. Roles without a logo use the portrait as a placeholder. The university logo is set in the education section of the same file.

## Project cards

Edit the `projects` array in `app/experience/page.js`. Each entry accepts an optional `image: { src: '/projects/example.png', alt: 'Description of the image' }`, `githubUrl`, and `projectUrl`. Place images in `public/projects/`. Missing images show a placeholder; missing links are omitted. The current Google URLs are placeholders: replace each URL and remove its corresponding `githubPlaceholder` or `projectPlaceholder` flag when the real link is ready. Each item in `details` combines a `lead` and the remaining `text`.

## Deploy and enable publishing

1. Import `apello/portfolio` into Vercel and deploy the `main` branch. Connect the GitHub repository so commits trigger deployments.
2. In GitHub **Settings → Developer settings → OAuth Apps**, create an OAuth app. Set its homepage to the production site URL and its authorization callback URL to `https://YOUR-DOMAIN/api/auth/callback`. Use the final production domain, not a Vercel preview URL.
3. In Vercel project settings, add `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_OWNER` (`apello`), `GITHUB_REPOSITORY` (`apello/portfolio`), `GITHUB_BRANCH` (`main`), `SESSION_SECRET` (generate with `openssl rand -hex 32`), and `SITE_URL` (the production origin, without a trailing slash). Redeploy after setting them. Never commit secrets.
4. Visit `/admin` on that domain and sign in as the configured GitHub owner. GitHub requests `public_repo` access so the app can create commits. Only the configured account can publish. Sign out from the publishing page when finished; access can also be revoked in GitHub settings.

For local publishing, create a separate OAuth app with callback `http://localhost:3000/api/auth/callback`, put its credentials and other settings in `.env.local`, and set `SITE_URL=http://localhost:3000`. The repository and branch must already exist and the signed-in user must have write access. Publishing creates real commits, including when run locally.

Posts support Markdown and GitHub-flavored Markdown. Uploaded JPEG, PNG, or WebP photographs must be no larger than 2 MB. To connect a post and a photograph, enter the other item's URL slug when publishing either one; the link appears in both directions once both exist. New slugs must be unique. For edits, modify the content files directly. Each publication is committed atomically, and the live site updates after Vercel builds the new commit.

The login is restricted to the configured GitHub account; the encrypted, HTTP-only session expires after eight hours. GitHub OAuth access tokens remain in the encrypted server-readable cookie and are never exposed to client JavaScript. GitHub OAuth's `public_repo` scope grants access to public repositories the user can write to, not just this repository; revoke the app if it is no longer needed.

## Design context

`PRODUCT.md`, `DESIGN.md`, and `.impeccable/surfaces/home.md` document the product and design direction. The portrait was provided by the owner.
