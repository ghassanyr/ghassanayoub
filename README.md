# ghassanayoub.com

Personal site: Next.js, Tailwind CSS and MDX.

## Edit the content

| What | Where |
|---|---|
| Name, intro, "now" line, bio, timeline, contact links | `content/site.ts` |
| Projects | one `.mdx` file each in `content/projects/`; the file name becomes the URL |
| Your own cover image | put it in `public/`, then add `cover: "/file.jpg"` to the project |

To add a project, copy an existing file and change the `meta` block at the top.
`status` is `live`, `building` or `done`. `featured: true` puts it on the home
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

First time only, to put it on the domain:

```sh
sudo certbot certonly --nginx -d ghassanayoub.com
sudo cp deploy/nginx.conf /etc/nginx/sites-available/ghassanayoub
sudo ln -s /etc/nginx/sites-available/ghassanayoub /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

To publish changes later:

```sh
pnpm build && pm2 reload ghassanayoub
```

The build replaces files under the running site, so expect a few rough seconds
until the reload.

The RSS feed is at `/feed.xml`, for feed readers.
