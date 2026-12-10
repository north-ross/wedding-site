# Wedding invite page
What are you looking for here anyways?

I had to make it public to make the hosting free

# Wedding site (Jekyll, GitHub Pages)

Run locally: `bundle install && bundle exec jekyll serve` then open http://localhost:4000

Deploy: push to GitHub, then Settings > Pages > deploy from branch (main, root).

Where things live
- `_config.yml`: names, date, colorway, hero photo, story text, RSVP form URL, baseurl
- `_data/*.yml`: events, wedding party, travel, registry, FAQ, nav (edit these, not the pages)
- `_layouts/`: page templates. `*.html` in the root are the pages.
- `assets/css/style.css`: all styling; colors and fonts are variables at the top
