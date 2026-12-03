# Papri Smart Beauty Parlor

Women-owned beauty parlour in Daulatpur, Khulna — bridal makeup, facial, hair, mehndi & complete beauty care.

## Tech
- Static HTML/CSS (single-page)
- Tailwind CSS ready (via CDN — optional)
- Deployed on Cloudflare Pages (free tier)

## Structure
```
/index.html            # main page (design unchanged)
/assets/*.jpg,*.webp   # optimized images (extracted from inline base64)
```

## Deploy to Cloudflare Pages (free)
1. Push this repo to GitHub.
2. In Cloudflare dashboard → Pages → "Create a project" → connect this GitHub repo.
3. Build settings: leave blank (static HTML), output directory = `/` (root).
4. Add your custom domain (free) and publish.
