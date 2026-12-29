# Vaku website

React + Vite + TypeScript + Tailwind v4 marketing and download site, in `website/`, separate from `backend/` and `frontend/`.

## Architecture
| Part | Where |
|---|---|
| Website | Netlify (built from this repo) |
| APK files | GitHub Releases (public) |
| `latest.json`, Terms PDF, Privacy PDF | Netlify static files in `public/` |

The Download section fetches `/releases/latest.json` at runtime. While it holds example values (no valid SHA-256) the site shows “not published yet” instead of a download button; a failed fetch shows an error.

## Run locally
```
cd website
cp .env.example .env
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```
Not yet built or tested by the author (no network was available). Run `npm run build` first and fix any reported error.

## Publish an APK release
1. Build the signed APK. Name it per version, e.g. `vaku-1.0.1.apk`, and compute `sha256sum vaku-1.0.1.apk`.
2. On GitHub: Releases → Draft a new release, tag `v1.0.1`, attach the APK, publish. Old releases stay available.
3. Edit `website/public/releases/latest.json`: `version`, `versionCode`, `releaseDate`, `fileSize`, `releaseNotes`, `sha256`, and
   `apkUrl` = `https://github.com/<owner>/<repo>/releases/download/v1.0.1/vaku-1.0.1.apk`.
4. Commit and push. Netlify redeploys in about a minute and the site shows the new release. No React code changes.

`version`/`versionCode` must match `frontend/app/build.gradle.kts` (currently 1 / "1.0").

**The repository must be public**, or a separate public repo (e.g. `vaku-releases`) must hold the releases. Assets of a private repo need a GitHub login, which breaks “download without login”.

## Legal documents
- Page text: edit `src/content/legal.ts`. Replace every `[CONFIRM: ...]` placeholder and update `legalUpdated` in `src/config/siteConfig.ts`.
- PDFs: put `terms-and-conditions.pdf` and `privacy-policy.pdf` in `public/documents/`, keep `VITE_DOCS_BASE_URL=/documents`, commit and push. Leave the variable empty to hide PDF links.
- The Android app links to `/terms` and `/privacy`; both redirect to the real pages. Set `TERMS_URL` and `PRIVACY_URL` in `LegalConfig.kt` to your Netlify/custom domain, and raise `TERMS_VERSION` when the terms change materially.

## Deploy on Netlify
Import the GitHub repo. `netlify.toml` already sets base `website`, build `npm run build`, publish `dist`, Node 20. Add the `VITE_*` variables under Site configuration → Environment variables. `public/_redirects` provides the SPA fallback and `public/_headers` sets caching (`latest.json` is `no-cache`). Update the domain in `public/robots.txt` and `public/sitemap.xml`.

## Environment variables (all public)
`VITE_SITE_URL`, `VITE_RELEASE_MANIFEST_URL`, `VITE_DOCS_BASE_URL`, `VITE_SUPPORT_EMAIL`, `VITE_FEEDBACK_URL`, `VITE_GITHUB_URL`, `VITE_X_URL`, `VITE_INSTAGRAM_URL`. No tokens or secrets belong in the frontend.

## Future admin dashboard
Never call the GitHub API with a token from the browser. Add a Netlify Function (or other protected backend) that checks an admin login, holds a fine-grained GitHub token (Contents and Releases write, this repo only) as a Netlify secret, creates the release with the uploaded APK, computes the SHA-256 server-side, and finally commits the updated `latest.json` (or stores it in Netlify Blobs and serves it from a function). A React `/admin` route would call that function.
