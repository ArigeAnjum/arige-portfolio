# Engr. Arige Anjum — Portfolio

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
| Show phone and WhatsApp on the home page | Set `phone` and `showPhone: true` |
| Change the phone number on the resume | `src/app/resume/phone.ts` |
| Hide the "Open to opportunities" badge | `openToWork: false` |

## Update the downloadable resume

The download button serves `public/Arige_Anjum_Resume.pdf`. It does **not** update by itself.
After editing, open `/resume`, click **Print / Save as PDF** (A4, turn "Headers and footers" off)
and save over that file.

## Deployment and CI/CD

Live site: https://arige-portfolio.vercel.app

The pipeline is in `.github/workflows/ci.yml`:

1. Every push and pull request to `main` is installed, built and type-checked.
2. For pushes to `main`, if those checks pass, GitHub Actions deploys to Vercel production.
   If they fail, nothing is deployed and the current site stays live.

### One-time setup: Vercel token

1. Create a token at https://vercel.com/account/settings/tokens. Scope it to **arigeanjum's projects**
   and choose an expiry date.
2. In GitHub, open the repository **Settings → Secrets and variables → Actions → New repository secret**.
   Name it `VERCEL_TOKEN` and paste the token as the value.
3. In the **Actions** tab, open the latest run and choose **Re-run failed jobs**.

Never put the token in a file or chat. When it expires, create a new one and update the secret.

If you later connect the repository under Vercel **Settings → Git**, remove the `deploy` job,
otherwise every push deploys twice.

### Publishing changes

```bash
git add -A
git commit -m "Describe your change"
git push
```

If you add a custom domain, set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel, update the
`url` in the workflow, and push.

## Contact form

By default, the form opens the visitor's email app with the message filled in.
To receive messages directly, get a free access key from https://web3forms.com, add
`NEXT_PUBLIC_WEB3FORMS_KEY=your-key` to `.env.local` and to the Vercel environment variables,
then redeploy. Send yourself a test message afterwards.
