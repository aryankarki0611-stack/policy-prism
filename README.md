# Policy Prism

**Independent public-interest research, made clear.**

Policy Prism reads India's public documents, checks the claims made about them, and shares what we find — free for everyone.

## Project Purpose

This is a static, one-page website for Policy Prism, an independent public-interest research initiative. The site presents our four-stage process (Research, Audit, Writing, Marketing), our audit checklist, newsletter signup, support options, founder profiles, and contact information.

The design is a close recreation of [pol-prsm.netlify.app](https://pol-prsm.netlify.app/) with a navy (#1a3053), light-blue (#54b0d5), and orange (#f6a10c) colour scheme.

## Files

| File         | Description                                      |
|--------------|--------------------------------------------------|
| `index.html` | Semantic HTML structure — full one-page layout   |
| `styles.css` | Responsive CSS with grid cards, mobile nav, and hover transitions |
| `script.js`  | Mobile menu toggle, smooth anchor scroll, newsletter message |
| `README.md`  | This file                                        |

## Local Preview

No build step is required. To preview locally:

1. Clone or download the repository.
2. Open `index.html` in any modern browser, or run a simple local server:

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```

3. Visit `http://localhost:8080` in your browser.

## Deployment via GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Choose **main** as the branch and `/ (root)` as the folder.
5. Click **Save**. GitHub Pages will publish the site at `https://aryankarki0611-stack.github.io/policy-prism/`.

## Newsletter

The newsletter signup form is **intentionally not connected** to a mailing service yet. Submitting the form displays the message:

> Newsletter signup is not connected to a mailing service yet.

No data is stored or sent. This is a placeholder for a future integration.

## Contact

- Email: [prgdhama2@gmail.com](mailto:prgdhama2@gmail.com)

## License

© 2026 Policy Prism. All rights reserved.
