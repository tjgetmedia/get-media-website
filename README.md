# GET Media Productions: Website

A fast, multi-page React site built to show off the work and turn visitors into inquiries.
It uses Vite and React, has no UI framework, and deploys to GitHub Pages automatically on every push.

## Pages

| Page | URL |
|---|---|
| Home | `/#/` |
| Portfolio by category | `/#/portfolio/businesses`, `/#/portfolio/weddings`, `/#/portfolio/films` |
| Project page (one per client) | `/#/work/durasilk`, `/#/work/new-berlin-brewing`, … |
| Services · About · Contact | `/#/services`, `/#/about`, `/#/contact` |

URLs use `#/` so every page works on GitHub Pages with no server setup and survives a refresh.

## Before you cancel Squarespace

Most photos still load from your Squarespace account. Save them into this project first:

```bash
npm install
npm run pull-photos
```

Then commit and push. After that the site no longer depends on Squarespace.

## Edit content (no coding needed)

Everything lives in **`src/data/site.js`**.

| To do this | Change this |
|---|---|
| Change the hero photos | `home.slides` (`pos` is the focal point when cropped) |
| Change the headline or stats | `home.headline`, `home.stats` |
| Add a project | Copy a block in `projects`. `featured: true` puts it on the home page (first six) |
| Add photos | Put files in `public/images/work/` (files in `images/projects/` also need a `name-800.jpg` copy), list their paths in a project's `gallery`. They show on the Photo page too |
| Add a video | `video: { youtube: 'ID' }` or `{ vimeo: 'ID' }`, with an optional `poster` photo |
| Make an original film playable | Fill in its `video` in `films` |
| Add a client logo | Transparent PNG in `public/images/clients/`, then `logo:` in `clients` |
| Team | `team` |

## Make the contact form deliver to your inbox

1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Paste it into `site.formEndpoint`.

Until you do, the form opens the visitor's email app with everything pre-filled to `site.email`.
Optional: set `site.bookingUrl` to a Calendly link to add a "Book a Discovery Call" button.

## Brand font

The brand guide calls for **Horizon** on headers. It isn't on Google Fonts, so add `horizon.woff2` to
`public/fonts/` and it switches on automatically. Until then, the site uses *Unbounded*, a close match.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy to GitHub Pages

1. Create a GitHub repo (e.g. `get-media-site`) and push this folder to the `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` now builds and publishes the site. The first run takes about 1 minute; the URL appears under the Actions tab and in Settings → Pages.

### Use getmediaproductions.com

1. Add a file `public/CNAME` containing only `getmediaproductions.com`.
2. In **Settings → Pages → Custom domain**, enter `getmediaproductions.com` and enable **Enforce HTTPS**.
3. At your domain registrar (moving off Squarespace DNS if it's managed there), point the apex domain to GitHub's A records
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and add a `www` CNAME to `<your-username>.github.io`.

Before you switch DNS, make sure your email (MX records) is copied over so mail keeps working.
