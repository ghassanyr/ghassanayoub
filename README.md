# ghassanayoub.com

Personal site: Next.js, Tailwind CSS and MDX.

## Edit the content

| What | Where |
|---|---|
| Name, intro, "now" line, bio, timeline, contact links | `content/site.ts` |
| CV | put the PDF in `public/` and set `cv` in `content/site.ts`; a new file name also goes in `next.config.mjs` |
| Certificates | `certificates` in `content/site.ts`; put PDFs and images in `public/certificates/` |
| Projects | one `.mdx` file each in `content/projects/`; the file name becomes the URL |
| Screenshots | put them in `content/projects/<name>/`, import them in the project file, then list them in `shots` (top of the page) or place `<Screenshot>` in the text |
| Your own cover image | put it in `public/`, then add `cover: "/file.jpg"` to the project |

To add a project, copy an existing file and change the `meta` block at the top.
`status` is `live`, `building` or `done`. For a
live project the server checks the first of its `links` every five minutes, and
the badge says "not answering" after two failures in a row. To make a timeline
entry open a project, give it `project: "file-name"`. `featured: true` puts it on the home
page and `order` sorts it.

Add as many projects as you like. The home page shows the first six featured
ones; the Projects page shows them all, three across once there are more than
four.

When the placeholders are gone, set `draft: false` in `content/site.ts`. Until
then search engines are asked to stay away.

## Run it

```sh
pnpm install
pnpm dev                    # http://localhost:3101
pnpm lint && pnpm typecheck
pnpm build && pnpm test     # browser tests against the production build
```

The first test run needs a browser: `pnpm exec playwright install chromium`.

## Deploy

PM2 runs the production build on `127.0.0.1:3100`, and nginx puts it on the domain.

```sh
pnpm install
pnpm build
pm2 start ecosystem.config.js
pm2 save                    # come back after a reboot
```

To publish changes:

```sh
pnpm build && pm2 reload ghassanayoub
```

The build replaces files under the running site, so expect a few rough seconds
until the reload.

## Visit counts

```sh
pnpm visits
```

Shows visitors by day, views per page, where visits came from and PDF downloads,
for about the last two weeks (as long as nginx keeps its logs). Each page view
is a small request to `/hit`, so clicks within the site count too. It sets no
cookie. `deploy/nginx.conf` gives the site its own log; it needs sudo to read.

The RSS feed is at `/feed.xml`, for feed readers.
