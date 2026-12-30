# sonix-network

The IX that likes to go fast

## Generate
To be able to generate you need to have **hugo** installed on your machine.

Make the changes you want to do, then test them with `make run`. When you are
happy with the changes submit a PR. When merged to the `main` branch
GitHub Actions will package and deploy the site.

## Seasonal themes

The site defaults to Christmas. The `seasonalTheme` setting under `[params]`
in `config.toml` replaces `christmasTheme`. Set it to `"christmas"`, `"new-year"`
or `"none"` for the regular site.

Run `make run` to preview the configured theme. To preview New Year without
changing the default, run `HUGO_PARAMS_SEASONALTHEME=new-year make run`.

The small SONIX swirl beside the footer copyright cycles through Christmas,
New Year and standard. The choice stays in the current browser. Selecting the
configured default again clears the override.

## Blog visibility

Set `showBlogLinks = true` under `[params]` in `config.toml` to show the Blog
link in the main menu and footer, topic links in sidebars and the latest
posts on the homepage.
The default is `false`. Preview the links with `HUGO_PARAMS_SHOWBLOGLINKS=true make run`.

This setting only controls navigation. The archive at `/blog/`, individual
articles and topics at `/blog/tags/` remain in the sitemap. RSS feeds
also remain public. Use `draft = true` on articles that are not ready to publish.

## Publishing a blog post

Create `content/blog/my-post/index.md`. The folder name becomes the URL,
e.g. `/blog/my-post/`. Put the original picture beside it as `cover.png`
or `cover.jpg`. A 16:9 photo works well on the homepage and archive.
Start the Markdown file with the following fields and replace the example values.

```toml
+++
title = "My post"
date = 2026-01-15T12:00:00Z
author = "SONIX Team"
tags = ["Network news"]
description = "A short summary for the homepage, blog and link previews."
banner_alt = "Describe the cover image here."
+++
```

Use `Connections` for new members, `Upgrades` for port upgrades, `Network news`
for facilities and technical updates, `Community` for other announcements and
`Year in review` for the annual recap. Hugo builds a filter, a paginated
archive and an RSS feed for each tag. Posts can have multiple tags.
For example, the Connections archive lives at `/blog/tags/connections/`
and its feed at `/blog/tags/connections/index.xml`. Old `/tags/` pages
redirect to the corresponding archives, and old feed URLs still serve RSS.

For a logo, set `logo_background = "#fff"` to match the image background
and show the whole logo. If an announcement has no image, omit `banner_alt`
and set e.g. `asn = "AS64500"` to display the ASN on the card.

Write the article below the closing `+++`. For a LinkedIn backfill, use the
original publication time in UTC and set `source` to the original post URL.
Check for an existing activity ID or article before adding a new page.
Omit `source` for posts first published on SONIX.

Save charts beside `index.md` and embed them with the chart shortcode. Readers
can open the original image by selecting the chart.

```markdown
{{< chart src="traffic.png" alt="Describe the trend and key figures." caption="Monthly peering traffic" >}}
```

Run `make run` and check `/blog/` and the article. Hugo generates the blog
feed at `/blog/index.xml`. With blog links enabled, the homepage lists the
two newest posts.
