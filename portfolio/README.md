# Christopher Añete – Portfolio

A static portfolio site (HTML, CSS, vanilla JavaScript). No build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Structure

```
index.html                  Home page (sidebar, projects, about)
pages/
  education.html
  projects/
    register-form.html
    grade-evaluator.html
    slamnote.html
assets/
  css/styles.css            All styling (sectioned and commented)
  js/main.js                Footer year, greeting, back-to-top, image lightbox
  images/
    profile.webp, background.gif
    projects/               Screenshots, named after their project
_redirects                  Netlify: old URLs -> new locations
```

## Adding a project

1. Copy `pages/projects/slamnote.html` and edit the text.
2. Put screenshots in `assets/images/projects/`.
3. Add a card to the grid in `index.html`, and update the Previous/Next links.

All paths are relative to the file they appear in (`../../assets/...` from
`pages/projects/`), so the site works from any folder or host.
