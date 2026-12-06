# traintrain

Web map of destinations reachable by **direct train** from a station.

## Features

- Search for a departure station
- View direct destinations on a map and in a list
- Filter by train type and operator
- Click a destination for details: train type, travel time, operator

## Run locally

No API key required.

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

> An internet connection is required (Transitous API, OpenStreetMap tiles, Leaflet).

## Deployment

A GitHub Actions workflow deploys the site to GitHub Pages on pushes to `main` or `master` (`.github/workflows/pages.yml`).

## Data & tech

- [Transitous](https://transitous.org) — transit data
- [OpenStreetMap](https://www.openstreetmap.org/) — map tiles
- [Leaflet](https://leafletjs.com/) — map rendering
- Static HTML / CSS / JavaScript app (no build step)
