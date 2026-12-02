# B. Boobasiri: Portfolio Website

Plain HTML, CSS and JavaScript. No build step, no installs.

## Folder map
- `index.html` page shell and SEO tags
- `js/data.js` **all your content** (edit only this)
- `js/render.js`, `js/main.js` build the sections and handle menu, lightbox, form
- `css/styles.css` colours and design (change the variables at the top)
- `assets/images/` profile photo, `projects/`, `certificates/`
- `assets/resume/` put your resume here as `Boobasiri_Resume.pdf`

## Run locally
Open `index.html` in a browser, or use VS Code "Live Server".

## Edit content (js/data.js)
- **Links**: fill `linkedin`, `github`, `email`. Empty project links show "Coming soon".
- **Photo**: replace `assets/images/profile.jpg` (square image, face centred).
- **Resume**: add your PDF to `assets/resume/` with the exact name above.
- **Skill level**: change `level` to Beginner / Intermediate / Advanced or `""` to hide the bar. The levels I set are placeholders; please correct them honestly.
- **Projects**: add an image in `assets/images/projects/`, then set `image: "assets/images/projects/name.jpg"`. Copy a project block to add more.
- **Certificates**: add the image to `assets/images/certificates/`, then uncomment and fill the example in `certificates`.
- **Learning cards**: set `status` and `progress` (0 to 100, or `null` to hide the bar).

## Intro video
1. Record a 30 to 60 second video (landscape, good light, quiet room).
2. Export as MP4 (H.264), ideally under 20 MB so the page stays fast. Save it as `assets/video/intro.mp4`.
3. Optional: add a captions file (`.vtt`) and set `captions` in `data.js` for accessibility.
Until the file exists, visitors see "Introduction video coming soon".

## Project images
Each project has an image in `assets/images/projects/` (cropped from your project collage; use higher-resolution originals if you have them). Replace with your own screenshot by changing `image` in `data.js`.

## Contact form (Web3Forms, free)
1. Go to https://web3forms.com, enter your email, and get an Access Key by email.
2. In `js/data.js` set `web3formsKey: "your-key"`.
3. Deploy and send a test message. It arrives in your inbox.

## Before you publish (checklist)
- [ ] Email, LinkedIn, GitHub in `data.js`
- [ ] Resume PDF added
- [ ] Web3Forms key added
- [ ] Project and certificate links/images added
- [ ] Replace `YOUR-SITE.netlify.app` in `index.html`, `robots.txt`, `sitemap.xml` with your real address

## Deploy
**Netlify (easiest)**: https://app.netlify.com/drop, drag the whole folder in. Done. Rename the site under Site settings.
**Vercel**: push the folder to GitHub, then Add New Project at vercel.com, import the repo, leave all settings default, Deploy.
**GitHub Pages**: push to a repo, Settings > Pages > Deploy from branch `main` / root. Site appears at `https://username.github.io/repo`.

**Custom domain**: buy a domain, then in the host's Domains page add it and copy the DNS records it shows into your domain registrar. HTTPS is automatic.
