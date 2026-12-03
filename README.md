# Nicholas Vittitow’s portfolio

The site contains the portfolio home page and the KwikKart Design System, Employee Tablet, and Retailer SaaS case studies.

## Run locally in VS Code

Install Git and Node.js 24. Clone the repository and open the folder in VS Code.

```sh
git clone https://github.com/nmvittitow/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open http://localhost:3000. Vite reloads the page as you edit. Run `npm run build` to check the production build.

## Open a pull request

```sh
git switch -c update-portfolio
# Edit the files, then run npm run build.
git add -A
git commit -m "Update portfolio"
git push -u origin update-portfolio
```

Open the repository on GitHub and choose **Compare & pull request**. Use `main` as the base branch.

## Design assets

The first implementation is pending the original Figma images and vectors. They belong in `public/assets/`. Run `node scripts/check-assets.mjs` to list missing files. The Pages deployment checks these assets before publishing. The Figma file contains no separate resume frame.

## GitHub Pages

In **Settings → Pages**, choose **GitHub Actions** under **Source**. The Portfolio workflow builds pull requests and deploys pushes to `main`.
