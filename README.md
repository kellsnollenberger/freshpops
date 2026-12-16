# Fresh Pops Website

Production website for **freshpops.nyc** on GitHub Pages.

## Content editing (no code required)

### Hiring pages

- `careers/index.html` lists open positions and upcoming roles.
- `careers/kitchen-lead/index.md` contains the Kitchen Lead posting.
- `_layouts/job.html` provides the shared job-posting layout.
- Kitchen Lead applications go to `hiring@freshpops.nyc`. Keep upcoming roles marked **Coming soon** until their postings and application details are ready.
- The shared header and footer link to `/careers/` as **Work With Us**.

### Maintain the public calendar

Edit `_data/calendar.yml`. Add a new entry to `events` with a quoted ISO date (`YYYY-MM-DD`), event time, title, type (e.g. special, live, listening), and public-facing note. The calendar starts at the current New York month, with month navigation and an agenda on mobile. Use one entry per event; publish only confirmed public events. The optional `opening: true` flag identifies opening weekend hours for the homepage.

### Add a new update post
Create a new Markdown file in:

- `_updates/`

Filename pattern:

- `YYYY-MM-DD-short-title.md`

Example:

```md
---
title: "Sound check update"
date: 2026-03-05
excerpt: "Quick progress note on room tuning and what’s next."
description: "Fresh Pops update on room tuning progress."
---

Write your update here.

- Keep it honest.
- Mention timeline shifts clearly.
```

Posts auto-appear on:

- Homepage latest update block
- `/updates/` index page

## Local preview

This site is Jekyll-compatible (GitHub Pages native).

1. Use Ruby `3.3.6` (see `.ruby-version`).
2. Install Bundler and gems:

```bash
gem install bundler
bundle install
```

3. Run:

```bash
bundle exec jekyll serve
```

4. Open `http://127.0.0.1:4000`

If you see a Ruby 2.6/ffi error on macOS, your shell is still using system Ruby. Switch to Ruby 3.x with a version manager (for example `rbenv`) before running `bundle install`.

## Deploy (GitHub Pages)

1. Push to `main`.
2. In repo settings, set Pages to:
   - **Source:** `Deploy from branch`
   - **Branch:** `main` / root
3. Keep `CNAME` committed for custom domain.
4. Ensure DNS points to GitHub Pages.

## Structure

- `index.html` homepage
- `updates/index.html` updates index
- `_updates/*.md` update posts
- `_data/opening.yml` opening date config
- `_layouts/` shared templates
- `assets/css/site.css` styling
- `assets/js/site.js` small interaction layer (day swap + email signup form polish)
