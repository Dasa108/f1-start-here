# Lights Out: a beginner's guide to Formula 1

A static site (plain HTML/CSS/JS, no build step) that introduces Formula 1 to newcomers.

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages
1. Push this folder to a GitHub repo.
2. Go to Settings → Pages → Source: "Deploy from a branch" → `main` / root.
3. The site will be live at `https://<user>.github.io/<repo>/`.

## Structure
- `index.html`: the cinematic intro (start lights → story → title) and the chapter menu
- `assets/js/guide.js`: **the order of the guide**. Every chapter and game page, and the home page route, reads from this list. Reorder or add entries here.
- `chapters/*.html`: one file per chapter, built from `<section class="slide">` blocks (the old numbered files just redirect)
- `assets/js/audio.js`: original music and engine sounds, synthesised with the Web Audio API
- `assets/js/intro.js`: the intro timeline (edit the text and timings in `run()`)
- `assets/js/slides.js`: slide navigation, progress bar and quizzes
- `games/`: the interludes (reaction start, pit stop, G-force)
- `assets/js/season.js`: Chapter 5 live data from the free [Jolpica F1 API](https://github.com/jolpica/jolpica-f1)
- `data/*.json`: saved copy of the season data, used if the API is unreachable.
  To refresh it: `curl -s https://api.jolpi.ca/ergast/f1/current/driverStandings.json -o data/drivers.json` (etc.)

## Credits
- Circuit outlines: [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) (MIT License, © Tomislav Bacinger)
- Season data: [Jolpica F1](https://github.com/jolpica/jolpica-f1)

## Music & trademarks
All music and sound effects are generated in code and are original. No copyrighted
F1 music is used. This is an unofficial fan/educational site and is not affiliated with
Formula 1 or the FIA. Team names are used descriptively only.
