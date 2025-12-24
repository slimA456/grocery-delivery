# Deploy to GitHub Pages

This project can be deployed to GitHub Pages. Follow the steps below.

1. Set the `base` option in `vite.config.js` to your repository path, for example:

```js
// vite.config.js
export default defineConfig({
  base: '/grocery-delivery/',
  // ...
})
```

2. Install the deployment package:

```bash
npm install --save-dev gh-pages
```

3. Add these scripts to `package.json`:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

4. Build and deploy:

```bash
npm run deploy
```

5. (Optional) Enable automatic deployments by using the included GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds and publishes `dist/` to the `gh-pages` branch on push to `main`.

Notes:
- Replace `/grocery-delivery/` with your actual repository name if different.
- If you use client-side routing (React Router), `HashRouter` is recommended on GitHub Pages to avoid 404s on refresh.
