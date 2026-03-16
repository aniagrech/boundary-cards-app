# Boundary Cards

A mobile-friendly React + Vite app for storing and browsing calm, sturdy parenting scripts.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Upload this folder to a new GitHub repository.
2. In Vercel, import the GitHub repo.
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`

Vercel usually detects these automatically for Vite projects.

## Notes

- iPhone layout is now single-column by default.
- On larger screens, it switches to a two-panel layout.
- Added local storage so custom cards stay saved on the device/browser.
