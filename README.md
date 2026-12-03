# aritcloud.com

Static site for AR IT & Cloud Solutions, built for GitHub Pages. No build step.

## Files

- `index.html`, `privacy.html`, `404.html`: the pages
- `styles.css`, `script.js`: styling and form logic
- `logo-mark.png`, `favicon.png`, `apple-touch-icon.png`, `og-image.png`: logo in the header, browser icon, phone home-screen icon, and the image shown when the link is shared
- `CNAME`: tells GitHub Pages to serve the site at aritcloud.com
- `.nojekyll`, `robots.txt`, `sitemap.xml`: Pages and search engine files

## Deploy

1. Create a GitHub repository (for example `aritcloud-site`) and upload everything in this folder to the repository root, on the `main` branch.
2. In the repository go to Settings, then Pages. Under Build and deployment choose "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
3. Under Custom domain enter `aritcloud.com` and save. The `CNAME` file already contains it.
4. At your domain registrar, add these DNS records:
   - Four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - One `CNAME` record for `www` pointing to `<your-github-username>.github.io`
   - Check GitHub's current custom domain guide in case these addresses have changed.
5. Wait for DNS to update (minutes to a few hours). Then tick "Enforce HTTPS" in Settings, Pages.

## Contact form

Until you set up a form service, the form opens the visitor's email app with the message filled in and addressed to hello@aritcloud.com.

To receive submissions directly: create a free form at formspree.io (or a similar service), copy its endpoint URL, and paste it into `FORM_ENDPOINT` at the top of `script.js`.

## Before you publish

- Read `privacy.html` and adjust it to how you actually handle data. It is a starting template, not legal advice.
- Add a phone number, address or social links in `index.html` if you want them shown.
