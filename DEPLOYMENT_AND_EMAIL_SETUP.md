# Hosting & Email Configuration Guide

## 1. Email Delivery Configuration (`src/app/config/portfolio.config.ts`)
Your portfolio contact form routes real submissions via `ContactService` (`src/app/services/contact.service.ts`) to **`sarvesh.work18@gmail.com`**.

### Option A — FormSubmit Live Email Relay (Default, Zero API Key)
1. Deploy your site to your live URL (Vercel, Netlify, GitHub Pages, or custom domain).
2. Submit one test message through the **Get In Touch** form on the live site.
3. Open **`sarvesh.work18@gmail.com`** and click the **FormSubmit activation link** once.
4. Every future inquiry will arrive directly in your inbox as a formatted email—no backend needed.

### Option B — Switch to Web3Forms or Formspree (Optional)
Edit `src/app/config/portfolio.config.ts`:
- **Web3Forms**: Set `provider: 'web3forms'` and paste your key into `web3formsAccessKey`.
- **Formspree**: Set `provider: 'formspree'` and paste your endpoint URL into `formspreeEndpoint`.

---

## 2. Hosting Checklist (Ready to Deploy)
- **Production Build Output**: `dist/Portfolio/browser` (`npm run build`)
- **Vercel**: Ready via `vercel.json` (SPA rewrites + security headers). Run `vercel --prod` or connect your GitHub repo.
- **Netlify**: Ready via `netlify.toml` (build command `npm run build`, publish `dist/Portfolio/browser`, SPA `200` redirect).
- **GitHub Pages**: Build with `npx ng build --base-href=/<REPO_NAME>/` and deploy `dist/Portfolio/browser`.
- **SEO & Search Console**: Update `public/sitemap.xml` with your final hosted domain URL before submitting to Google Search Console.
