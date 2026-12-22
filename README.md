# Kolkata Spa Massage Near ITC Royal Bengal

React + Vite website. Enquiry only: no booking, payment or accounts.

## Run and build
Requires Node 20.19+ (22 recommended).

    npm install
    npm run dev       # local preview at http://localhost:5173
    npm run build     # production files in dist/
    npm run preview

## Editing content (all in src/data/)
| File | What it holds |
|---|---|
| config.js | Name, phone, WhatsApp, email |
| services.js | 6 services and prices |
| professionals.js | 10 profiles and photo paths |
| products.js | Products and prices |
| reviews.js | Genuine reviews only |
| locations.js | Areas and location gallery |
| content.js | Navigation, trust points, FAQ |

The page title, description and no-JavaScript text are in `index.html`; update them there too if the name or phone changes.

## Before going live
- [ ] Confirm service names, descriptions and which price belongs to which service (currently placeholders).
- [ ] Replace sample products and set `sample: false`.
- [ ] Have the owner confirm that the business may use "ITC Royal Bengal" in its name.

## Adding photos
Resize to about 1200px wide and compress (WebP or JPG, under 250 KB each).
- **Profiles:** copy to `public/images/professionals/`, list paths in `professionals.js` (first = main, 3:4 portrait).
- **Products:** copy to `public/images/products/`, set `image` in `products.js` (4:3).
- **Locations:** copy to `public/images/locations/`, set `src` and `caption` in `locations.js` (4:3).

Only use photos you own or have permission to use.

## Deploy on Netlify
1. Push this folder to GitHub, then in Netlify choose **Add new site > Import an existing project**. `netlify.toml` sets the build.
   (Or run `npm run build` and drag `dist/` onto Netlify Drop; first set the domain: `SITE_URL=https://yourdomain.com npm run build`.)
2. Netlify's free tier has usage limits; check them for the expected traffic.

## Connect the existing domain
1. In Netlify: **Domain management > Add a domain** and enter the client's domain.
2. At the domain registrar, add the DNS records Netlify shows (usually a CNAME for `www` to `your-site.netlify.app` and an A/ALIAS record for the root). Leave existing MX (email) records unchanged.
3. Wait for DNS to update; Netlify then issues HTTPS automatically.
4. Set the domain as **primary** and redeploy, so the canonical URL, sitemap and social tags use it.
