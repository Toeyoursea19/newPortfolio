# Toyosi — Developer Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, and custom CSS. The site introduces my development focus, technical toolkit, current project work, and contact links.

## Live site

After the first successful GitHub Pages deployment, the site will be available at:

**https://toeyoursea19.github.io/newPortfolio/**

## Tech stack
- React
- TypeScript
- Vite
- Custom responsive CSS
- GitHub Actions and GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Deployment

A GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the site whenever changes are pushed to `main`.

One-time GitHub setup:
1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab and confirm the workflow completes successfully.

The Vite base path is configured for the repository name `newPortfolio`. If the repository is renamed, update `base` in `vite.config.ts`.

## Personalize before sharing

- Replace `YOUR_EMAIL@example.com` in `src/App.tsx` with the professional email address you want public.
- Replace `YOUR-LINKEDIN-URL` with your actual LinkedIn profile slug.
- Confirm that every skill listed reflects work you can discuss and demonstrate.
- Keep TOYVEX marked as **in development** until it is ready to launch.
- Add live demos only when they are deployed and working.
- Consider adding a professional headshot and project screenshots when available.

## Project status

This portfolio is a working personal project. The TOYVEX AI Business Assistant is separately identified as an ongoing project, not a completed commercial product.

## License

MIT
