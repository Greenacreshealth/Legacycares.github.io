# L.E.G.A.C.Y. Cares Inc. — website

A simple, fast website for L.E.G.A.C.Y. Cares Inc., ready to host for free on GitHub Pages.
No build step, no plugins: just upload these files.

## What's in this folder

| File / folder | What it is |
|---|---|
| `index.html` | The home page (About, What we do, Get involved, Board, Contact) |
| `privacy.html` | Privacy page |
| `404.html` | "Page not found" page |
| `assets/css/styles.css` | Colors, fonts and layout |
| `assets/js/main.js` | Mobile menu and the year in the footer |
| `assets/img/` | Logo files, favicons and the social sharing image |
| `.nojekyll` | Tells GitHub to serve the files exactly as they are (keep it) |

## Before you publish: fill in the highlighted items

Anything still to confirm shows on the page with a **yellow highlight**, and in the code as
`TO CONFIRM`. Search the files for `TO CONFIRM` to find each one:

1. **Email address**: `index.html` (Contact section, both the link `mailto:...` and the text) and `privacy.html`.
2. **Phone number**: `index.html`, Contact section. Or delete the Phone block if you'd rather not list one.
3. **Donation link**: `index.html`, the two `Donate` buttons in the header and hero (`href="#donate"`, keep or change)
   and the `Donate online` button (`href="#"`, replace with the real link from your donation provider).
   Also name the provider in `privacy.html`.
4. **Tax-deductible wording**: only after the IRS 501(c)(3) determination letter arrives, replace the yellow
   note in the Give section with: *L.E.G.A.C.Y. Cares Inc. is a 501(c)(3) organization. Gifts are tax-deductible
   to the extent allowed by law.* Until then, delete the note.
5. **Scholarship dates**: `index.html`, "Apply for a scholarship".
6. **Privacy "Last updated" date**: `privacy.html`.
7. **Board titles**: only Angela Marshall's title (Treasurer) appears in the Articles. Update the others
   (e.g. Chair, Secretary) once the board elects officers.
8. **Street name**: the Articles say "Wendybagwell parkway". The site uses "Wendy Bagwell Parkway". Confirm the
   spelling with the post office or the Secretary of State filing.

Also confirm the Articles of Incorporation have been **filed and approved** by the Georgia Secretary of State
before the site goes live (the copy we used is marked "Draft for attorney review").

## How to put the site on GitHub Pages (no coding needed)

1. **Create a free GitHub account** at github.com (use an email the organization controls).
2. **Create a repository**: click **+** (top right) → **New repository**.
   - Name it something like `legacy-cares` (or `yourusername.github.io` to get the shortest web address).
   - Choose **Public**. GitHub Pages is free for public repositories.
   - Click **Create repository**.
3. **Upload the files**: on the new repository page click **uploading an existing file**.
   - Unzip this download first. Open the unzipped folder and select **everything inside it**
     (`index.html`, `privacy.html`, `404.html`, `README.md`, `.nojekyll` and the `assets` folder),
     then drag it all onto the GitHub page. Chrome and Edge keep the folders when you drag.
   - `.nojekyll` is a hidden file. On a Mac press **Cmd + Shift + .** in Finder to show it; on Windows turn on
     **View → Hidden items**. If it won't upload, skip it: the site still works.
   - Click **Commit changes**.
   - Check that the repository now shows `index.html` at the top level (not inside another folder).
4. **Turn on GitHub Pages**: go to **Settings** → **Pages** (in the "Code and automation" section).
   Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick the **main** branch and the
   **/ (root)** folder, then click **Save**.
5. **Wait 1–2 minutes** and refresh the Pages settings. The address of the live site appears at the top, e.g.
   `https://yourusername.github.io/legacy-cares/`.
6. **If your address ends in `/legacy-cares/`** (a project site), open `404.html` and change
   `href="/"` to `href="/legacy-cares/"` so the "Go to the home page" button works.

### Making changes later

Open the file on GitHub, click the pencil icon, edit, then **Commit changes**. The site updates in a minute or two.

### Using your own domain (optional, e.g. legacycares.org)

1. Buy the domain from a registrar (Namecheap, Cloudflare, GoDaddy, Google Workspace partners, etc.).
2. In the repository go to **Settings → Pages → Custom domain**, type the domain and click **Save**.
3. Add the DNS records GitHub shows you at your registrar (GitHub's guide: "Managing a custom domain for your
   GitHub Pages site").
4. When it's verified, tick **Enforce HTTPS**.
5. Then edit `index.html` and change `content="assets/img/social-share.png"` to the full address, e.g.
   `content="https://legacycares.org/assets/img/social-share.png"`, so link previews on Facebook and
   text messages show the logo.

## Brand reference

| Color | Hex |
|---|---|
| Hands Brown (text) | `#504736` |
| Ribbon Olive | `#82964E` (band behind white text: `#64773A`) |
| Book Green | `#749B34` (links: `#4A6420`) |
| Heart Gold (Donate buttons only) | `#F4B322` |
| Linen (backgrounds) | `#EEEAE7` |

Font: **Andika** (free, Google Fonts), a typeface designed for new readers.
