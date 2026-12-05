# Ahmed Rakib — Personal Portfolio

A polished, professional, multi-file static portfolio website for **Sharfuddin Ahmed Rakib (Ahmed Rakib)** — CSE student at University of Global Village, Customer Service Representative at WeTrainEducation & Tech OPC, and technology enthusiast.

Design: near-black editorial style inspired by joshuas.world — giant stacked display type, "Welcome to my world" greeting, scrolling marquee, big editorial sections — with clean spacing, restrained typography and subtle animations only.

## Files

```
ahmed-rakib-portfolio/
├── index.html          # All content: hero, about, experience, education,
│                       # skills, projects, interests, contact, footer
├── css/
│   └── style.css       # All styling (mobile-first, responsive)
├── js/
│   └── main.js         # Mobile nav, scroll reveal, dynamic year, mailto form
├── assets/
│   └── profile.jpg     # High-resolution profile photo (1365 × 2048)
└── README.md
```

## Run locally

Option 1 — just open the file:

```bash
open index.html        # macOS
xdg-open index.html    # Linux
```

Option 2 — a small local server (recommended, so relative paths behave like production):

```bash
cd ahmed-rakib-portfolio
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish for free

### GitHub Pages (recommended)

1. Create a new repository on GitHub, e.g. `ahmedraakib.github.io` (this gives you the address `https://ahmedraakib.github.io`) or any name, e.g. `portfolio`.
2. Upload these files to the repository (or push with git):
   ```bash
   cd ahmed-rakib-portfolio
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/ahmedraakib/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to the repository → **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. Wait a minute or two. Your site is live at:
   - `https://ahmedraakib.github.io` (if the repo is named `ahmedraakib.github.io`), or
   - `https://ahmedraakib.github.io/<repo-name>` (for any other repo name).

To update the site later, edit the files, commit and push again — GitHub Pages redeploys automatically.

### Netlify Drop (no account setup needed)

1. Go to https://app.netlify.com/drop
2. Drag the whole `ahmed-rakib-portfolio` folder onto the page.
3. Netlify gives you a live URL instantly (e.g. `https://ahmed-rakib.netlify.app`). You can rename the site in Site settings.

### Vercel

1. Go to https://vercel.com/new and import the GitHub repository, or drag the folder in.
2. Vercel detects it as a static site — no build settings needed. Deploy.

## Editing

- **Text/content:** edit `index.html`.
- **Colours, fonts, spacing:** edit `css/style.css` (variables at the top of the file).
- **Interactions:** edit `js/main.js`.
- **Photo:** replace `assets/profile.jpg` with a new photo of the same name.

## Notes

- The contact form opens the visitor's email app addressed to s.ahmedraakib@gmail.com (a static site has no server to send mail itself).
- No proficiency percentages are shown for skills, and placeholder projects carry no invented links or repositories.
