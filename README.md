# sonix-network

The IX that likes to go fast

## Generate
To be able to generate you need to have **hugo** installed on your machine.

Make the changes you want to do, then test them with `make run`. When you are
happy with the changes submit a PR. When merged to the `main` branch
GitHub Actions will package and deploy the site.

## Christmas theme

Set `christmasTheme = false` under `[params]` in `config.toml` and deploy the
site again to restore the regular theme. Use `make run` to preview either setting locally.
