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
