# djinjones.com

Static portfolio site (HTML, CSS, JavaScript). No build step.

## Structure
- `index.html`, `homelab.html`, `projects.html`, `about.html`, `workflow.html`: pages
- `posts/`: journal posts (copy `_template.html` to start a new one)
- `data/lab.js`: homelab status panel and roadmap
- `data/posts.js`: list of journal posts
- `data/projects.js`: project cards
- `js/site.js`: shared header, footer, and the `NAV` list
- `css/styles.css`: all styling (colors and fonts are variables at the top)

## Preview locally
    python3 -m http.server 8000

## Deploy
Push to the `main` branch. In the repo's Settings > Pages, use "Deploy from a branch", `main`, `/ (root)`. The `CNAME` file keeps the custom domain djinjones.com in place, so don't delete it.

## Resume and photo
- Resume: put the PDF at `files/resume.pdf`. Links appear on the home page, About page, and footer. Set `RESUME = ''` in `js/site.js` to hide them all until it's ready.
- Photo: add `images/profile.jpg`, then uncomment the `<img class="portrait">` line in `about.html`.
