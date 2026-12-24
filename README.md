# Abir Malina | Portfolio

Static, responsive portfolio for a radar systems engineer, hosted on GitHub Pages.

## Stack

- HTML5, CSS3, vanilla JavaScript (ES modules)
- Google Fonts with system-font fallbacks
- No packages, build step, framework, or paid services

## Local development

ES modules require HTTP (not `file://`). In VS Code use a local static server, or from Git Bash with Python installed:

```bash
python -m http.server 8000
```

Visit http://localhost:8000.

## Update content

- `assets/js/data.js`: all experience, skills, projects, education, biography, and contact links.
- `assets/css/styles.css`: centralized design tokens under `:root`, layouts, components, and responsive styles.
- `index.html`: semantic sections and navigation.
- `assets/resume/Abir_Malina_Resume.pdf`: add the approved PDF here (same filename).

## Publish

1. Create the public GitHub repository `abir75mal.github.io` under account `abir75mal`.
2. Push all files to `main`.
3. GitHub repository Settings > Pages > Build and deployment > Deploy from a branch > `main` > `/ (root)`.
4. Visit https://abir75mal.github.io after deployment.

The `.nojekyll` file prevents Jekyll processing. GitHub Pages still performs its deployment step; no application build is needed.

## Notes

- Project content is limited to information supplied for the resume. Review defense-related details for publication approval.
- Only the autonomous parking project is listed as a distinct project; add approved examples in `data.js` later.
- The PDF is not bundled because no approved PDF was supplied.
- Google Fonts require network access; system font fallbacks work offline.
- All content is public on GitHub Pages. Do not store secrets or confidential documents.
