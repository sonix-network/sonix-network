# sonix-network

The IX that likes to go fast

## Generate
To be able to generate you need to have **hugo** installed on your machine.

Make the changes you want to do, then test them with `make run`. When you are
happy with the changes submit a PR. When merged to the `main` branch
GitHub Actions will package and deploy the site.

## Seasonal themes

Set `seasonalTheme` under `[params]` in `config.toml` to `"new-year"`,
`"christmas"` or `"none"` for the regular site. This replaces `christmasTheme`.
Use `make run` to preview the selection locally. Redeploy to update the live site.
