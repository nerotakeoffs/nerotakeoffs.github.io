# Nero Takeoffs — Website

Marketing website for Nero Takeoffs: quantity takeoff and construction
estimating services for contractors and subcontractors in the USA and Canada.

Live site: https://nerotakeoffs.com (once the domain is connected)

## What is in this folder

| File / folder | What it is |
|---|---|
| `index.html` | The home page — hero, services, process, tools, projects preview, contact |
| `projects.html` | The Projects page with work samples |
| `css/style.css` | All colors, fonts and layout. Brand orange is `#ff7a1a` |
| `js/main.js` | Scroll animations, mobile menu, footer year |
| `assets/logos/` | Software logos (PlanSwift, Bluebeam, Revit, AutoCAD, Excel) |
| `assets/samples/` | Redacted work-sample images shown on the Projects page |
| `assets/og-image.png` | The banner that appears when the site is shared on social media |
| `sitemap.xml`, `robots.txt` | Tell Google which pages exist |
| `404.html` | Shown for broken links |

## How to change text

Open `index.html` or `projects.html` in any text editor (Notepad works),
find the sentence you want to change, edit it, save — then publish (below).

## How to publish changes

Once the site is connected to GitHub Pages, publishing is three commands
in a terminal opened in this folder:

```
git add -A
git commit -m "Describe what you changed"
git push
```

The live site updates automatically within a minute or two.
Or simply ask Claude Code: "publish my website changes".

## Adding a new work sample

1. Take a screenshot of the takeoff (crop out client names and addresses).
2. Save it in `assets/samples/`.
3. Copy one of the `<article class="card">` blocks in `projects.html`
   and update the image name, title and description.
