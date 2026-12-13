# tedhc.github.io

Personal site of Theodore Cheng, served by GitHub Pages at https://tedhc.github.io.

The page is a scripted research agent laid out like a Messages conversation: visitors ask about my research, and the agent shows each step it takes and every note it read. The answers are written by hand in `assets/js/site.js` (`DOCS` holds what the agent can read, `INTENTS` holds the answers and the keywords that route a question to them).

No build step. Open `index.html` through any static server to preview.

## Files

- `assets/css/tokens.css`, `assets/css/smt.css`, `assets/js/smt.js`: a Smartisan OS 3–style design system, rebuilt from SmartisanTech's open-source resources
- `assets/js/react*.production.min.js`: React 18.3.1
- `assets/js/site.js`, `assets/css/site.css`: this site

## Licenses

- Interface resources derived from SmartisanTech repositories: Apache License 2.0, see `licenses/Apache-2.0-SmartisanTech.txt`. Not affiliated with Smartisan.
- React: MIT, see `licenses/MIT-React.txt`.
