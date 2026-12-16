# World Power Histomap

An interactive chart of relative world power from 2000 B.C. to A.D. 2020, inspired by John B. Sparks’s 1931 *Histomap*. It includes historical event descriptions, navigation to each civilization’s peak, light and dark themes, and a mobile detail panel.

Power values are illustrative estimates, not exact historical measurements. The extension after 1931 is an original addition. Time is stretched after 1700 and again after 1900 to keep recent history readable.

## Share a civilization

Click or tap a civilization’s name above the chart, then copy the URL from your browser’s address bar. For example, selecting **Romans** adds `#rome` to the URL. Anyone who opens the link jumps to Rome’s peak. The link saves the civilization, so scrolling to a different year won’t change where it opens.

## Repository layout

```text
index.html                    Main page, served at the site root
assets/
  css/histomap.css             Layout, typography, themes, and mobile styles
  data/civilizations.js        Names, colors, power estimates, and historical events
  js/histomap.js               Chart rendering and interactions
favicon.ico
favicon.svg
```

## Preview locally

This is a static site with no package installation or build step. From the repository root, run:

```sh
python -m http.server 8000
```

Open <http://localhost:8000/>. Stop the server with Ctrl+C. You can also open `index.html` directly in a browser. Google Fonts requires an internet connection; fallback fonts are provided.

## Edit the historical data

Edit `assets/data/civilizations.js`. Each civilization has named fields:

```js
{
  "id": "example",
  "name": "Example civilization",
  "color": "#9cc3e6",
  "description": "A short historical overview.",
  "power": [[-500, 5], [100, 30], [500, 0]],
  "events": [
    [100, "Event title", "A brief explanation of the event."]
  ]
}
```

- `id` must be unique. Some IDs also have deliberate label positions in the chart code.
- `power` contains `[year, weight]` pairs in increasing year order. Use nonnegative weights. The chart interpolates between them and divides each weight by the total for that year to determine band width; the weights are not percentages.
- A civilization has zero weight outside its first and last power points. Use a zero endpoint when you want its band to taper away.
- `events` contains `[year, title, explanation]` entries.
- Negative years mean B.C.; positive years mean A.D. Keep years within the chart range of -2000 to 2020.
- Array order determines band order across the chart and button order in the legend.

Keep the `const HISTOMAP_DATA = ...;` wrapper. The data script loads before the chart script. Text is currently inserted into HTML/SVG markup, so use trusted content and escape literal `&`, `<`, and `>` as HTML entities.

To change the time range or scale, edit `Y0`, `Y1`, and `SEG` in `assets/js/histomap.js`. Appearance belongs in the CSS file; page copy belongs in the HTML file.

## Render deployment

The site is hosted on Render from this Git repository. No Render service configuration is stored here, so the existing dashboard settings are the source of truth.

Publish the repository root so `index.html`, `assets/`, and the favicons are served together. This project requires no compilation. The main page is now `index.html`. If the Render dashboard has a redirect or rewrite pointing to the former `/histomap2.html`, remove it or update its destination to `/index.html`. To preserve old links, you can add a redirect from `/histomap2.html` to `/`.

See [Render’s static site documentation](https://render.com/docs/static-sites) for repository deployment and dashboard settings. Whether a push triggers deployment depends on the service’s auto-deploy configuration.

## Check changes

With Node.js installed, check JavaScript syntax:

```sh
node --check assets/data/civilizations.js
node --check assets/js/histomap.js
```

Preview at desktop and mobile widths. Check that bands and event descriptions appear, legend buttons jump to the expected peak, the year badge updates, the theme switches, and Back to top works. On mobile, tap a band and check the detail panel below the chart.
