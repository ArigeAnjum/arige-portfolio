# Arige Anjum — Portfolio

Built with Next.js, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` to test the production version.

## Edit content

All text is in `src/data/profile.ts`. The Summary and research bullet points on the resume page are in `src/app/resume/page.tsx`, and the hero and About paragraphs are in their components.

| To do this | Change |
| --- | --- |
| Add a photo (replaces the code card) | Put it in `public/`, set `photo: "/photo.jpg"` |
| Show GitHub links | Set `github` |
| Add project links | Set `liveUrl` / `repoUrl` on a project |
| Hide phone and WhatsApp | `showPhone: false` |
| Hide the "Open to opportunities" badge | `openToWork: false` |

## Update the downloadable resume

The download button serves `public/Arige_Anjum_Resume.pdf`. It does **not** update by itself.
After editing, open `/resume`, click **Print / Save as PDF** (A4, turn "Headers and footers" off)
and save over that file.

## Deployment and CI/CD

- **CI (GitHub Actions, `.github/workflows/ci.yml`):** installs, builds and type-checks every push and
  pull request to `main`. Results appear in the repository's **Actions** tab.
- **CD (Vercel Git integration):** every push to `main` updates the live site. Other branches get a
  separate preview link. If a Vercel build fails, the previous version stays live.
  Vercel deploys independently of GitHub Actions; it does not wait for the CI result.

### One-time setup

1. Create an **empty** repository at https://github.com/new (no README, .gitignore or license).
2. Connect this folder and push:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. Sign in at https://vercel.com/new with GitHub, import the repository and click **Deploy**.
   The default settings are correct.

### Publishing changes

```bash
git add -A
git commit -m "Describe your change"
git push
```

If you add a custom domain, set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel and redeploy.

## Contact form

By default, the form opens the visitor's email app with the message filled in.
To receive messages directly, get a free access key from https://web3forms.com, add
`NEXT_PUBLIC_WEB3FORMS_KEY=your-key` to `.env.local` and to the Vercel environment variables,
then redeploy. Send yourself a test message afterwards.
