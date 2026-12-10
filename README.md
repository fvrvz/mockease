# MockEase

MockEase is a mock API and workspace platform with a Vue frontend, Python backend, and a separate product landing page.

## Brand Assets

Transparent MockEase wordmarks are maintained in [`frontend/public/brands/`](frontend/public/brands/) and [`landing/public/brands/`](landing/public/brands/). Use the regular SVG on light surfaces and the `-dark.svg` variant on dark surfaces.

## Local Development

Install dependencies and run the frontend:

```bash
cd frontend
npm ci
npm run dev
```

Run the frontend checks:

```bash
npm run check:lint
npm run type-check
npm run test:unit -- --run
npm run build
```

The landing page has its own lockfile and can be built with:

```bash
cd landing
npm ci
npm run check
npm run build
```

## CI/CD

Pull requests and pushes to `dev` and `main` run changed-area checks. Frontend, landing, backend, and container checks run independently when their corresponding files change. npm caches use each package's lockfile, and newer commits cancel stale CI runs. Landing changes are typechecked and built before deployment to GitHub Pages from `main`.